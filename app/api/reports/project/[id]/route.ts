import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import React from "react";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    // 1. Auth check
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const supabase = await createServerSupabaseClient();

    // 2. Fetch project
    const { data: project, error: projectError } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (projectError || !project) {
      return NextResponse.json(
        { success: false, error: "Projeto nao encontrado" },
        { status: 404 }
      );
    }

    // 3. Fetch tasks for the project
    const { data: tasks, error: tasksError } = await supabase
      .from("tasks")
      .select("*")
      .eq("project_id", id)
      .order("created_at", { ascending: false });

    if (tasksError) {
      return NextResponse.json(
        { success: false, error: "Erro ao buscar tarefas" },
        { status: 500 }
      );
    }

    const taskList = tasks ?? [];

    // 4. Fetch team members to resolve assignee names
    const assigneeIds = [
      ...new Set(
        taskList
          .map((t) => t.assignee_id)
          .filter((id): id is string => id !== null)
      ),
    ];

    let membersMap: Record<string, string> = {};

    if (assigneeIds.length > 0) {
      const { data: members } = await supabase
        .from("team_members")
        .select("id, name")
        .in("id", assigneeIds);

      if (members) {
        membersMap = Object.fromEntries(
          members.map((m) => [m.id, m.name])
        );
      }
    }

    // 5. Build report data
    const now = new Date();

    const tasksWithNames = taskList.map((task) => ({
      title: task.title,
      status: task.status as string,
      priority: task.priority as string,
      assignee_name: task.assignee_id
        ? membersMap[task.assignee_id] ?? null
        : null,
      due_date: task.due_date as string | null,
    }));

    const stats = {
      total: taskList.length,
      completed: taskList.filter((t) => t.status === "done").length,
      inProgress: taskList.filter((t) => t.status === "in-progress").length,
      overdue: taskList.filter((t) => {
        if (!t.due_date || t.status === "done") return false;
        return new Date(t.due_date) < now;
      }).length,
    };

    // 6. Dynamic import of react-pdf/renderer and the report component
    // This ensures the heavy PDF library is only loaded when needed
    const [{ renderToBuffer }, { ProjectReportDocument }] = await Promise.all([
      import("@react-pdf/renderer"),
      import("@/lib/pdf/project-report"),
    ]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pdfBuffer = await renderToBuffer(
      React.createElement(ProjectReportDocument, {
        project: {
          name: project.name,
          description: project.description,
          status: project.status,
        },
        tasks: tasksWithNames,
        stats,
      }) as any
    );

    // 7. Return PDF response
    const safeName = project.name
      .replace(/[^a-zA-Z0-9_\-\s]/g, "")
      .replace(/\s+/g, "_")
      .substring(0, 50);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="relatorio-${safeName}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[GET /api/reports/project/:id]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao gerar relatorio PDF" },
      { status: 500 }
    );
  }
}
