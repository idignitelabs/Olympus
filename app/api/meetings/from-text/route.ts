import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createMeetingFromTextSchema } from "@/lib/validations";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { WORDS_PER_MINUTE } from "@/lib/constants";
import type { ApiResponse } from "@/types/api";
import type { Meeting } from "@/types/database";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Meeting>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createMeetingFromTextSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const { title, date, projectId, transcription } = parsed.data;
    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // Estimate duration from word count
    const wordCount = transcription.trim().split(/\s+/).length;
    const estimatedMinutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));

    const { data, error } = await supabase
      .from("meetings")
      .insert({
        title: title.trim(),
        date: new Date(date).toISOString(),
        project_id: projectId || null,
        transcription: transcription.trim(),
        duration: estimatedMinutes,
        created_by: session.user.id,
        processed: false,
        ...(businessId ? { business_id: businessId } : {}),
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/meetings/from-text]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao salvar reuniao" },
      { status: 500 }
    );
  }
}
