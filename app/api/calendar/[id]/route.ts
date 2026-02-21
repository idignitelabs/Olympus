import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { updateCalendarEventSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { CalendarEvent } from "@/types/database";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<CalendarEvent>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const parsed = updateCalendarEventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    // Remove undefined fields
    const updates = Object.fromEntries(
      Object.entries(parsed.data).filter(([, v]) => v !== undefined)
    );

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { success: false, error: "Nenhum campo para atualizar" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from("calendar_events")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[PATCH /api/calendar/:id]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar evento" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Only allow deleting manual events (not derived from meetings/tasks)
    const supabase = await createServerSupabaseClient();

    // Check if event exists and is a manual event
    const { data: existing, error: fetchError } = await supabase
      .from("calendar_events")
      .select("id, meeting_id, task_id")
      .eq("id", id)
      .single();

    if (fetchError || !existing) {
      return NextResponse.json(
        { success: false, error: "Evento nao encontrado" },
        { status: 404 }
      );
    }

    if (existing.meeting_id || existing.task_id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Nao e possivel excluir eventos derivados de reunioes ou tarefas",
        },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from("calendar_events")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[DELETE /api/calendar/:id]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao excluir evento" },
      { status: 500 }
    );
  }
}
