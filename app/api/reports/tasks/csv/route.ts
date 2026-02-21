import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
    }

    const supabase = await createServerSupabaseClient();
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");
    const status = searchParams.get("status");
    const businessId = getBusinessIdFromRequest(request);

    // Build query
    let query = supabase
      .from("tasks")
      .select("title, status, priority, assignee_id, project_id, created_at, due_date, updated_at")
      .order("created_at", { ascending: false });

    if (businessId) query = query.eq("business_id", businessId);
    if (projectId) query = query.eq("project_id", projectId);
    if (status) query = query.eq("status", status);

    const { data: tasks, error } = await query;

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const allTasks = tasks ?? [];

    // Resolve names
    const assigneeIds = [...new Set(allTasks.filter((t) => t.assignee_id).map((t) => t.assignee_id!))];
    const projectIds = [...new Set(allTasks.filter((t) => t.project_id).map((t) => t.project_id!))];

    let memberMap: Record<string, string> = {};
    if (assigneeIds.length > 0) {
      const { data: members } = await supabase.from("team_members").select("id, name").in("id", assigneeIds);
      memberMap = Object.fromEntries((members ?? []).map((m) => [m.id, m.name]));
    }

    let projectMap: Record<string, string> = {};
    if (projectIds.length > 0) {
      const { data: projects } = await supabase.from("projects").select("id, name").in("id", projectIds);
      projectMap = Object.fromEntries((projects ?? []).map((p) => [p.id, p.name]));
    }

    const statusLabels: Record<string, string> = { todo: "A Fazer", "in-progress": "Em Andamento", done: "Concluida" };
    const priorityLabels: Record<string, string> = { low: "Baixa", medium: "Media", high: "Alta" };

    function formatDate(d: string | null): string {
      if (!d) return "";
      try { return new Date(d).toLocaleDateString("pt-BR"); } catch { return d; }
    }

    // Build CSV
    const BOM = "\uFEFF";
    const header = "Titulo,Status,Prioridade,Responsavel,Projeto,Criada em,Prazo,Concluida em";

    const rows = allTasks.map((t) => {
      const completedAt = t.status === "done" ? formatDate(t.updated_at) : "";
      return [
        `"${(t.title || "").replace(/"/g, '""')}"`,
        statusLabels[t.status] ?? t.status,
        priorityLabels[t.priority] ?? t.priority,
        t.assignee_id ? (memberMap[t.assignee_id] ?? "") : "",
        t.project_id ? (projectMap[t.project_id] ?? "") : "",
        formatDate(t.created_at),
        formatDate(t.due_date),
        completedAt,
      ].join(",");
    });

    const csv = BOM + header + "\n" + rows.join("\n");
    const dateStr = new Date().toISOString().split("T")[0];

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="tarefas-${dateStr}.csv"`,
      },
    });
  } catch (error) {
    console.error("[GET /api/reports/tasks/csv]", error);
    return NextResponse.json({ success: false, error: "Erro ao gerar CSV" }, { status: 500 });
  }
}
