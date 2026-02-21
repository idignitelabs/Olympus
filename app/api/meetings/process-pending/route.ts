import { NextResponse } from "next/server";
import { auth, type SessionWithToken } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { downloadDriveFile } from "@/lib/api-clients/google-drive";
import { transcribeAudio } from "@/lib/api-clients/openai";
import { extractTasksFromTranscription as extractWithGemini } from "@/lib/api-clients/gemini";
import { extractTasksFromTranscription as extractWithAnthropic } from "@/lib/api-clients/anthropic";
import { WHISPER_MAX_FILE_SIZE } from "@/lib/constants";
import { extractAudioFromVideo } from "@/lib/ffmpeg";

/**
 * POST /api/meetings/process-pending
 * Processes all pending meetings sequentially.
 * Designed to be called by Vercel Cron in the future.
 */
export async function POST() {
  try {
    const session = (await auth()) as SessionWithToken | null;
    if (!session?.user || !session.accessToken) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Fetch all pending meetings from Google Drive
    const { data: pendingMeetings, error } = await supabase
      .from("meetings")
      .select("*")
      .eq("processing_status", "pending")
      .eq("recording_source", "google_drive")
      .not("google_drive_file_id", "is", null)
      .order("created_at", { ascending: true })
      .limit(5); // Process max 5 at a time to avoid timeouts

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    if (!pendingMeetings || pendingMeetings.length === 0) {
      return NextResponse.json({
        success: true,
        processed: 0,
        errors: 0,
        message: "Nenhuma reuniao pendente",
      });
    }

    let processed = 0;
    let errors = 0;

    // Process one at a time to avoid rate limits
    for (const meeting of pendingMeetings) {
      try {
        // Download
        await supabase
          .from("meetings")
          .update({ processing_status: "downloading" })
          .eq("id", meeting.id);

        const videoBuffer = await downloadDriveFile(
          session.accessToken,
          meeting.google_drive_file_id!
        );

        // Extract audio if needed
        let audioBuffer: Buffer;
        if (videoBuffer.length > WHISPER_MAX_FILE_SIZE) {
          audioBuffer = await extractAudioFromVideo(videoBuffer);
        } else {
          audioBuffer = videoBuffer;
        }

        // Transcribe
        await supabase
          .from("meetings")
          .update({ processing_status: "transcribing" })
          .eq("id", meeting.id);

        const { text: transcription, duration } = await transcribeAudio(
          audioBuffer,
          "meeting-audio.mp3"
        );

        await supabase
          .from("meetings")
          .update({
            transcription,
            duration: Math.round(duration / 60),
          })
          .eq("id", meeting.id);

        // Extract tasks
        await supabase
          .from("meetings")
          .update({ processing_status: "extracting" })
          .eq("id", meeting.id);

        let extraction;
        try {
          extraction = await extractWithGemini(transcription);
        } catch {
          extraction = await extractWithAnthropic(transcription);
        }

        await supabase.from("ai_extractions").insert({
          meeting_id: meeting.id,
          raw_output: extraction as unknown as Record<string, unknown>,
          tasks_suggested: extraction.tasks as unknown as Record<
            string,
            unknown
          >[],
        });

        // Done
        await supabase
          .from("meetings")
          .update({
            processing_status: "ready_for_review",
            processed: true,
          })
          .eq("id", meeting.id);

        processed++;
      } catch (err) {
        console.error(`Error processing meeting ${meeting.id}:`, err);
        const message =
          err instanceof Error ? err.message : "Erro desconhecido";
        await supabase
          .from("meetings")
          .update({
            processing_status: "error",
            processing_error: message,
          })
          .eq("id", meeting.id);
        errors++;
      }
    }

    return NextResponse.json({
      success: true,
      processed,
      errors,
      total: pendingMeetings.length,
    });
  } catch (error) {
    console.error("Process pending error:", error);
    const message =
      error instanceof Error ? error.message : "Erro ao processar pendentes";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
