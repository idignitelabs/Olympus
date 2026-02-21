import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { extractTasksFromTranscription as extractWithGemini } from "@/lib/api-clients/gemini";
import { extractTasksFromTranscription as extractWithAnthropic } from "@/lib/api-clients/anthropic";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ApiResponse } from "@/types/api";
import type { AIExtractionResult } from "@/types/models";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<AIExtractionResult>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { meetingId } = body as { meetingId: string };

    if (!meetingId) {
      return NextResponse.json(
        { success: false, error: "ID da reuniao obrigatorio" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    const { data: meeting, error: meetingError } = await supabase
      .from("meetings")
      .select("transcription")
      .eq("id", meetingId)
      .single();

    if (meetingError || !meeting?.transcription) {
      return NextResponse.json(
        { success: false, error: "Reuniao nao encontrada ou sem transcricao" },
        { status: 404 }
      );
    }

    let extraction;
    try {
      extraction = await extractWithGemini(meeting.transcription);
    } catch (geminiError) {
      console.warn("Gemini falhou, usando Anthropic como fallback:", geminiError);
      extraction = await extractWithAnthropic(meeting.transcription);
    }

    // Save extraction history
    await supabase.from("ai_extractions").insert({
      meeting_id: meetingId,
      raw_output: extraction as unknown as Record<string, unknown>,
      tasks_suggested: extraction.tasks as unknown as Record<string, unknown>[],
    });

    // Mark meeting as processed
    await supabase
      .from("meetings")
      .update({ processed: true })
      .eq("id", meetingId);

    return NextResponse.json({
      success: true,
      data: extraction,
    });
  } catch (error) {
    console.error("Task extraction error:", error);
    const message =
      error instanceof Error ? error.message : "Erro ao extrair tarefas";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
