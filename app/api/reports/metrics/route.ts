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
    const businessId = getBusinessIdFromRequest(request);

    const now = new Date();
    const endDate = searchParams.get("endDate") ? new Date(searchParams.get("endDate")!) : now;
    const startDate = searchParams.get("startDate")
      ? new Date(searchParams.get("startDate")!)
      : new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const period = `${startDate.toLocaleDateString("pt-BR")} - ${endDate.toLocaleDateString("pt-BR")}`;

    // Fetch all tasks — filtered by business if provided
    let tasksQuery = supabase.from("tasks").select("*");
    if (businessId) tasksQuery = tasksQuery.eq("business_id", businessId);
    const { data: allTasks } = await tasksQuery;
    const tasks = allTasks ?? [];

    // Fetch projects — filtered by business if provided
    let projectsQuery = supabase.from("projects").select("id, name, status").eq("status", "active");
    if (businessId) projectsQuery = projectsQuery.eq("business_id", businessId);
    const { data: projects } = await projectsQuery;

    // Fetch pipeline stages + contacts — filtered by business if provided
    const { data: stages } = await supabase.from("pipeline_stages").select("id, name").order("position");
    let contactsQuery = supabase.from("contacts").select("id, stage_id");
    if (businessId) contactsQuery = contactsQuery.eq("business_id", businessId);
    const { data: contacts } = await contactsQuery;

    // Fetch meetings in period — filtered by business if provided
    let meetingsQuery = supabase.from("meetings").select("id").gte("date", startDate.toISOString()).lte("date", endDate.toISOString());
    if (businessId) meetingsQuery = meetingsQuery.eq("business_id", businessId);
    const { data: meetings } = await meetingsQuery;

    // Calculate metrics
    const completedInPeriod = tasks.filter((t) => t.status === "done" && new Date(t.updated_at) >= startDate && new Date(t.updated_at) <= endDate);
    const createdInPeriod = tasks.filter((t) => new Date(t.created_at) >= startDate && new Date(t.created_at) <= endDate);
    const overdue = tasks.filter((t) => t.due_date && new Date(t.due_date) < now && t.status !== "done");

    const withDueDate = completedInPeriod.filter((t) => t.due_date);
    const onTime = withDueDate.filter((t) => new Date(t.updated_at) <= new Date(t.due_date));
    const onTimeRate = withDueDate.length > 0 ? Math.round((onTime.length / withDueDate.length) * 100) : 100;

    const tasksByStatus = [
      { name: "A Fazer", count: tasks.filter((t) => t.status === "todo").length },
      { name: "Em Andamento", count: tasks.filter((t) => t.status === "in-progress").length },
      { name: "Concluida", count: tasks.filter((t) => t.status === "done").length },
    ];

    const tasksByPriority = [
      { name: "Alta", count: tasks.filter((t) => t.priority === "high").length },
      { name: "Media", count: tasks.filter((t) => t.priority === "medium").length },
      { name: "Baixa", count: tasks.filter((t) => t.priority === "low").length },
    ];

    const topProjects = (projects ?? [])
      .map((p) => {
        const pTasks = tasks.filter((t) => t.project_id === p.id);
        const total = pTasks.length;
        const completed = pTasks.filter((t) => t.status === "done").length;
        return { name: p.name, percentage: total > 0 ? Math.round((completed / total) * 100) : 0, completed, total };
      })
      .filter((p) => p.total > 0)
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 5);

    const allContacts = contacts ?? [];
    const crmByStage = (stages ?? []).map((s) => ({
      name: s.name,
      count: allContacts.filter((c) => c.stage_id === s.id).length,
    }));

    const metricsData = {
      period,
      tasksCompleted: completedInPeriod.length,
      tasksCreated: createdInPeriod.length,
      tasksOverdue: overdue.length,
      onTimeRate,
      meetingsHeld: meetings?.length ?? 0,
      tasksByStatus,
      tasksByPriority,
      topProjects,
      crmTotal: allContacts.length,
      crmByStage,
    };

    // Generate PDF
    const { renderToBuffer } = await import("@react-pdf/renderer");
    const { MetricsReportDocument } = await import("@/lib/pdf/metrics-report");
    const { createElement } = await import("react");

    const element = createElement(MetricsReportDocument, { data: metricsData });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const buffer = await renderToBuffer(element as any);

    const dateStr = new Date().toISOString().split("T")[0];

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="metricas-${dateStr}.pdf"`,
      },
    });
  } catch (error) {
    console.error("[GET /api/reports/metrics]", error);
    return NextResponse.json({ success: false, error: "Erro ao gerar PDF de metricas" }, { status: 500 });
  }
}
