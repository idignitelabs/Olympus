import { NextResponse } from "next/server";
import { auth, type SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { downloadDriveFile } from "@/lib/api-clients/google-drive";
import { transcribeAudio } from "@/lib/api-clients/openai";
import { extractTasksFromTranscription as extractWithGemini, generateMeetingSummary } from "@/lib/api-clients/gemini";
import { extractTasksFromTranscription as extractWithAnthropic } from "@/lib/api-clients/anthropic";
import { WHISPER_MAX_FILE_SIZE } from "@/lib/constants";
import { extractAudioFromVideo } from "@/lib/ffmpeg";
import { sendWhatsAppMessage } from "@/lib/api-clients/whatsapp";

async function updateMeetingStatus(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
  meetingId: string,
  status: string,
  extra?: Record<string, unknown>
) {
  await supabase
    .from("meetings")
    .update({ processing_status: status, ...extra })
    .eq("id", meetingId);
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: meetingId } = await params;

  try {
    const session = (await auth()) as SessionWithToken | null;
    if (!session?.user || !session.accessToken) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Fetch the meeting
    const { data: meeting, error: meetingError } = await supabase
      .from("meetings")
      .select("*")
      .eq("id", meetingId)
      .single();

    if (meetingError || !meeting) {
      return NextResponse.json(
        { success: false, error: "Reuniao nao encontrada" },
        { status: 404 }
      );
    }

    if (!meeting.google_drive_file_id) {
      return NextResponse.json(
        { success: false, error: "Reuniao nao possui arquivo no Google Drive" },
        { status: 400 }
      );
    }

    if (meeting.processing_status === "completed") {
      return NextResponse.json(
        { success: false, error: "Reuniao ja foi processada" },
        { status: 400 }
      );
    }

    // Step 1: Download file from Drive
    await updateMeetingStatus(supabase, meetingId, "downloading");

    let audioBuffer: Buffer;
    try {
      const videoBuffer = await downloadDriveFile(
        session.accessToken,
        meeting.google_drive_file_id
      );

      // Step 2: Extract audio if file is too large for Whisper
      if (videoBuffer.length > WHISPER_MAX_FILE_SIZE) {
        audioBuffer = await extractAudioFromVideo(videoBuffer);
      } else {
        audioBuffer = videoBuffer;
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro ao baixar arquivo";
      await updateMeetingStatus(supabase, meetingId, "error", {
        processing_error: `Download falhou: ${message}`,
      });
      return NextResponse.json(
        { success: false, error: message },
        { status: 500 }
      );
    }

    // Step 3: Transcribe with Whisper
    await updateMeetingStatus(supabase, meetingId, "transcribing");

    let transcription: string;
    let duration: number;
    try {
      const result = await transcribeAudio(audioBuffer, "meeting-audio.mp3");
      transcription = result.text;
      duration = result.duration;

      // Save transcription
      await supabase
        .from("meetings")
        .update({
          transcription,
          duration: Math.round(duration / 60), // Convert seconds to minutes
        })
        .eq("id", meetingId);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro na transcricao";
      await updateMeetingStatus(supabase, meetingId, "error", {
        processing_error: `Transcricao falhou: ${message}`,
      });
      return NextResponse.json(
        { success: false, error: message },
        { status: 500 }
      );
    }

    // Step 4: Extract tasks with AI + generate summary
    await updateMeetingStatus(supabase, meetingId, "extracting");

    try {
      // Run extraction and summary generation in parallel
      const [extraction, summary] = await Promise.all([
        (async () => {
          try {
            return await extractWithGemini(transcription);
          } catch (geminiError) {
            console.warn("Gemini falhou, usando Anthropic:", geminiError);
            return await extractWithAnthropic(transcription);
          }
        })(),
        generateMeetingSummary(transcription).catch((err) => {
          console.warn("Falha ao gerar resumo:", err);
          return null;
        }),
      ]);

      // Save extraction
      await supabase.from("ai_extractions").insert({
        meeting_id: meetingId,
        raw_output: extraction as unknown as Record<string, unknown>,
        tasks_suggested: extraction.tasks as unknown as Record<
          string,
          unknown
        >[],
      });

      // Mark as ready for review and save summary
      await updateMeetingStatus(supabase, meetingId, "ready_for_review", {
        processed: true,
        ...(summary ? { summary } : {}),
      });

      // Re-fetch the updated meeting
      const { data: updatedMeeting } = await supabase
        .from("meetings")
        .select("*")
        .eq("id", meetingId)
        .single();

      // Send post-meeting summary notification via WhatsApp
      try {
        const taskCount = extraction.tasks.length;
        const decisionCount = extraction.decisions.length;
        const meetingTitle = updatedMeeting?.title || meeting.title;

        const { data: teamMembers } = await supabase
          .from("team_members")
          .select("whatsapp_number")
          .eq("is_active", true)
          .not("whatsapp_number", "is", null);

        const notifMessage = [
          `📋 *Reuniao Processada: ${meetingTitle}*`,
          ``,
          `✅ ${taskCount} tarefa(s) extraida(s)`,
          `💡 ${decisionCount} decisao(oes) identificada(s)`,
          summary ? `\n📝 *Resumo:* ${summary.slice(0, 200)}...` : "",
          ``,
          `Acesse o sistema para revisar e aprovar as tarefas.`,
        ].filter(Boolean).join("\n");

        for (const member of teamMembers ?? []) {
          if (member.whatsapp_number) {
            await sendWhatsAppMessage({ phone: member.whatsapp_number, message: notifMessage });
          }
        }
      } catch (notifError) {
        console.warn("Falha ao enviar notificacao pos-reuniao:", notifError);
      }

      return NextResponse.json({
        success: true,
        meeting: updatedMeeting,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Erro na extracao de tarefas";
      await updateMeetingStatus(supabase, meetingId, "error", {
        processing_error: `Extracao falhou: ${message}`,
      });
      return NextResponse.json(
        { success: false, error: message },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Process meeting error:", error);

    // Try to mark as error
    try {
      const supabase = await createServerSupabaseClient();
      await updateMeetingStatus(supabase, meetingId, "error", {
        processing_error:
          error instanceof Error ? error.message : "Erro inesperado",
      });
    } catch {
      // ignore cleanup errors
    }

    const message =
      error instanceof Error ? error.message : "Erro ao processar reuniao";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
