import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import type { ApiResponse } from "@/types/api";
import type { Task, TaskDependency, Project } from "@/types/database";

interface GanttData {
  tasks: Task[];
  dependencies: TaskDependency[];
  projects: Project[];
}

export async function GET(
  request: NextRequest
): Promise<NextResponse<ApiResponse<GanttData>>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const supabase = await createServerSupabaseClient();
    const businessId = getBusinessIdFromRequest(request);
    const projectId = request.nextUrl.searchParams.get("project_id");

    // Build tasks query - fetch tasks that have start_date or due_date
    let tasksQuery = supabase
      .from("tasks")
      .select("*")
      .or("start_date.not.is.null,due_date.not.is.null")
      .order("start_date", { ascending: true, nullsFirst: false });

    if (businessId) {
      tasksQuery = tasksQuery.eq("business_id", businessId);
    }

    if (projectId) {
      tasksQuery = tasksQuery.eq("project_id", projectId);
    }

    let projectsQuery = projectId
      ? supabase.from("projects").select("*").eq("id", projectId)
      : supabase.from("projects").select("*").eq("status", "active");

    if (businessId && !projectId) {
      projectsQuery = projectsQuery.eq("business_id", businessId);
    }

    const [tasksRes, depsRes, projectsRes] = await Promise.all([
      tasksQuery,
      supabase.from("task_dependencies").select("*"),
      projectsQuery,
    ]);

    if (tasksRes.error) {
      return NextResponse.json(
        { success: false, error: tasksRes.error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        tasks: tasksRes.data ?? [],
        dependencies: depsRes.data ?? [],
        projects: projectsRes.data ?? [],
      },
    });
  } catch (error) {
    console.error("[GET /api/gantt/tasks]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar dados do Gantt" },
      { status: 500 }
    );
  }
}
