import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createSubtaskSchema, updateSubtaskSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types/api";
import type { Subtask } from "@/types/database";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Subtask[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id: taskId } = await params;
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("subtasks")
      .select("*")
      .eq("task_id", taskId)
      .order("position", { ascending: true });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data ?? [] });
  } catch (error) {
    console.error("[GET /api/tasks/[id]/subtasks]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao listar subtarefas" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Subtask>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id: taskId } = await params;
    const body = await request.json();
    const parsed = createSubtaskSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues.map((i) => i.message).join(", ") },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    // Get max position
    const { data: existing } = await supabase
      .from("subtasks")
      .select("position")
      .eq("task_id", taskId)
      .order("position", { ascending: false })
      .limit(1);

    const nextPosition = existing && existing.length > 0 ? existing[0].position + 1 : 0;

    const { data, error } = await supabase
      .from("subtasks")
      .insert({
        task_id: taskId,
        title: parsed.data.title,
        completed: false,
        position: nextPosition,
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
    console.error("[POST /api/tasks/[id]/subtasks]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar subtarefa" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<ApiResponse<Subtask>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { subtaskId, ...updates } = body;

    if (!subtaskId) {
      return NextResponse.json(
        { success: false, error: "subtaskId obrigatorio" },
        { status: 400 }
      );
    }

    const parsed = updateSubtaskSchema.safeParse(updates);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues.map((i) => i.message).join(", ") },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("subtasks")
      .update(parsed.data)
      .eq("id", subtaskId)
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
    console.error("[PATCH /api/tasks/[id]/subtasks]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao atualizar subtarefa" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
): Promise<NextResponse<ApiResponse<null>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const subtaskId = searchParams.get("subtaskId");

    if (!subtaskId) {
      return NextResponse.json(
        { success: false, error: "subtaskId obrigatorio" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from("subtasks")
      .delete()
      .eq("id", subtaskId);

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    console.error("[DELETE /api/tasks/[id]/subtasks]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao excluir subtarefa" },
      { status: 500 }
    );
  }
}
