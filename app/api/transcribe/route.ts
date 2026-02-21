import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { transcribeAudio } from "@/lib/api-clients/openai";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { MAX_FILE_SIZE, ALLOWED_AUDIO_TYPES } from "@/lib/constants";
import type { ApiResponse, TranscribeResponse } from "@/types/api";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<TranscribeResponse & { meetingId: string }>>> {
  let meetingId: string | null = null;
  let storagePath: string | null = null;

  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const audioFile = formData.get("audio") as File | null;
    const title = formData.get("title") as string | null;
    const date = formData.get("date") as string | null;
    const projectId = formData.get("projectId") as string | null;

    // Validate required fields
    if (!audioFile) {
      return NextResponse.json(
        { success: false, error: "Arquivo de audio obrigatorio" },
        { status: 400 }
      );
    }

    if (!title?.trim()) {
      return NextResponse.json(
        { success: false, error: "Titulo da reuniao obrigatorio" },
        { status: 400 }
      );
    }

    if (!date || isNaN(new Date(date).getTime())) {
      return NextResponse.json(
        { success: false, error: "Data da reuniao invalida ou obrigatoria" },
        { status: 400 }
      );
    }

    // Validate file type
    if (!(ALLOWED_AUDIO_TYPES as readonly string[]).includes(audioFile.type)) {
      return NextResponse.json(
        {
          success: false,
          error: `Formato nao suportado: ${audioFile.type}. Use MP3, M4A, WAV ou WEBM.`,
        },
        { status: 400 }
      );
    }

    // Validate file size
    if (audioFile.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: `Arquivo muito grande (${Math.round(audioFile.size / 1024 / 1024)}MB). Maximo: 100MB.`,
        },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // 1. Create meeting record first
    const { data: meeting, error: meetingError } = await supabase
      .from("meetings")
      .insert({
        title: title.trim(),
        date: new Date(date).toISOString(),
        project_id: projectId || null,
        created_by: session.user.id,
      })
      .select()
      .single();

    if (meetingError || !meeting) {
      return NextResponse.json(
        { success: false, error: "Erro ao criar registro da reuniao" },
        { status: 500 }
      );
    }

    meetingId = meeting.id;

    // 2. Upload audio to Supabase Storage
    const fileExt = audioFile.name.split(".").pop() || "mp3";
    storagePath = `${meetingId}/audio.${fileExt}`;

    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await supabase.storage
      .from("meeting-recordings")
      .upload(storagePath, buffer, {
        contentType: audioFile.type,
        cacheControl: "3600",
      });

    if (uploadError) {
      // Keep meeting record but without audio - user can retry
      return NextResponse.json(
        { success: false, error: `Erro no upload: ${uploadError.message}` },
        { status: 500 }
      );
    }

    // 3. Get public URL for the audio
    const { data: urlData } = supabase.storage
      .from("meeting-recordings")
      .getPublicUrl(storagePath);

    // Update meeting with audio URL
    await supabase
      .from("meetings")
      .update({ audio_url: urlData.publicUrl })
      .eq("id", meetingId);

    // 4. Transcribe with Whisper
    const result = await transcribeAudio(audioFile);

    // 5. Save transcription
    await supabase
      .from("meetings")
      .update({
        transcription: result.text,
        duration: Math.round(result.duration / 60),
        processed: false, // not yet processed by AI
      })
      .eq("id", meetingId);

    return NextResponse.json({
      success: true,
      data: {
        meetingId: meetingId!,
        transcription: result.text,
        duration: result.duration,
      },
    });
  } catch (error) {
    console.error("Transcription error:", error);

    // Rollback on unexpected error
    if (meetingId) {
      try {
        const supabase = await createServerSupabaseClient();
        if (storagePath) {
          await supabase.storage
            .from("meeting-recordings")
            .remove([storagePath]);
        }
        // Mark as error instead of deleting, so user can retry
        await supabase
          .from("meetings")
          .update({ transcription: null, processed: false })
          .eq("id", meetingId);
      } catch {
        // Ignore rollback errors
      }
    }

    const message =
      error instanceof Error ? error.message : "Erro ao transcrever audio";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
