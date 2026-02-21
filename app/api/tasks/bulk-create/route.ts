import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { bulkCreateTasksSchema } from "@/lib/validations";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";
import type { Task } from "@/types/database";

export async function POST(
  request: NextRequest
): Promise<NextResponse<ApiResponse<Task[]>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = bulkCreateTasksSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const { tasks, meetingId } = parsed.data;
    const businessId = body.business_id || getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // Get meeting project_id if available
    let projectId: string | null = null;
    if (meetingId) {
      const { data: meeting } = await supabase
        .from("meetings")
        .select("project_id")
        .eq("id", meetingId)
        .single();
      projectId = meeting?.project_id ?? null;
    }

    const tasksToInsert = tasks.map((task) => ({
      title: task.title,
      description: task.description || null,
      priority: task.priority || "medium",
      assignee_id: task.assignee_id || null,
      due_date: task.due_date || null,
      project_id: task.project_id ?? projectId,
      meeting_id: meetingId,
      status: "todo" as const,
      approved: true,
      ...(businessId ? { business_id: businessId } : {}),
    }));

    const { data, error } = await supabase
      .from("tasks")
      .insert(tasksToInsert)
      .select();

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data: data ?? [] },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/tasks/bulk-create]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao criar tarefas" },
      { status: 500 }
    );
  }
}
