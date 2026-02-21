import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getBusinessIdFromRequest } from "@/lib/business-utils";
import { format, subWeeks, subDays, startOfWeek, endOfWeek } from "date-fns";

interface ProjectProgress {
  projectId: string;
  name: string;
  total: number;
  completed: number;
  percentage: number;
}

interface CrmFunnelItem {
  stageId: string;
  stageName: string;
  count: number;
  conversionRate: number;
}

interface ProductivityMetrics {
  completed: number;
  avgCompletionDays: number | null;
  onTimeRate: number;
  meetingsCount: number;
  trends: {
    completedDelta: number;
    onTimeRateDelta: number;
  };
}

interface DashboardStats {
  tasksByStatus: { name: string; value: number }[];
  tasksByPriority: { name: string; value: number }[];
  weeklyCompleted: { week: string; count: number }[];
  overdueCount: number;
  contactsByOrigin: { name: string; value: number }[];
  projectProgress: ProjectProgress[];
  crmFunnel: CrmFunnelItem[];
  productivity: ProductivityMetrics;
}

const ORIGIN_LABELS: Record<string, string> = {
  manual: "Manual",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  indicacao: "Indicacao",
  evento: "Evento",
  site: "Site",
  outro: "Outro",
};

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Nao autorizado" },
        { status: 401 }
      );
    }

    const businessId = getBusinessIdFromRequest(request);
    const supabase = await createServerSupabaseClient();

    // Parse period filter from query params
    const { searchParams } = new URL(request.url);
    const startDateParam = searchParams.get("startDate");
    const endDateParam = searchParams.get("endDate");

    const now = new Date();
    const endDate = endDateParam ? new Date(endDateParam) : now;
    const startDate = startDateParam
      ? new Date(startDateParam)
      : subDays(now, 30);

    const startDateStr = startDate.toISOString();
    const endDateStr = endDate.toISOString();

    // Fetch all tasks (with date filter for period-sensitive metrics)
    let tasksQuery = supabase
      .from("tasks")
      .select("id, status, priority, due_date, updated_at, created_at, project_id");
    if (businessId) tasksQuery = tasksQuery.eq("business_id", businessId);
    const { data: allTasksRaw, error: tasksError } = await tasksQuery;

    if (tasksError) {
      return NextResponse.json(
        { success: false, error: tasksError.message },
        { status: 500 }
      );
    }

    // Fetch all contacts
    let contactsQuery = supabase
      .from("contacts")
      .select("origin, stage_id");
    if (businessId) contactsQuery = contactsQuery.eq("business_id", businessId);
    const { data: contacts, error: contactsError } = await contactsQuery;

    if (contactsError) {
      return NextResponse.json(
        { success: false, error: contactsError.message },
        { status: 500 }
      );
    }

    // Fetch projects
    let projectsQuery = supabase
      .from("projects")
      .select("id, name, status")
      .eq("status", "active");
    if (businessId) projectsQuery = projectsQuery.eq("business_id", businessId);
    const { data: projects } = await projectsQuery;

    // Fetch pipeline stages (for CRM funnel)
    let stagesQuery = supabase
      .from("pipeline_stages")
      .select("id, name, position, pipeline_id");
    if (businessId) stagesQuery = stagesQuery.eq("business_id", businessId);
    const { data: pipelineStages } = await stagesQuery.order("position", { ascending: true });

    // Fetch meetings in period
    let meetingsQuery = supabase
      .from("meetings")
      .select("id")
      .gte("date", startDateStr)
      .lte("date", endDateStr);
    if (businessId) meetingsQuery = meetingsQuery.eq("business_id", businessId);
    const { data: meetingsInPeriod } = await meetingsQuery;

    const allTasks = allTasksRaw ?? [];
    const allContacts = contacts ?? [];

    // Tasks filtered to period (by created_at or updated_at)
    const tasksInPeriod = allTasks.filter((t) => {
      const createdAt = new Date(t.created_at);
      return createdAt >= startDate && createdAt <= endDate;
    });

    // --- Tasks by status (all tasks, not filtered) ---
    const todoCount = allTasks.filter((t) => t.status === "todo").length;
    const inProgressCount = allTasks.filter((t) => t.status === "in-progress").length;
    const doneCount = allTasks.filter((t) => t.status === "done").length;

    const tasksByStatus = [
      { name: "A Fazer", value: todoCount },
      { name: "Em Progresso", value: inProgressCount },
      { name: "Concluido", value: doneCount },
    ];

    // --- Tasks by priority (all tasks) ---
    const highCount = allTasks.filter((t) => t.priority === "high").length;
    const mediumCount = allTasks.filter((t) => t.priority === "medium").length;
    const lowCount = allTasks.filter((t) => t.priority === "low").length;

    const tasksByPriority = [
      { name: "Alta", value: highCount },
      { name: "Media", value: mediumCount },
      { name: "Baixa", value: lowCount },
    ];

    // --- Overdue count ---
    const overdueCount = allTasks.filter(
      (t) => t.due_date && new Date(t.due_date) < now && t.status !== "done"
    ).length;

    // --- Weekly completed (last 8 weeks) ---
    const doneTasks = allTasks.filter((t) => t.status === "done");
    const weeklyCompleted: { week: string; count: number }[] = [];

    for (let i = 7; i >= 0; i--) {
      const weekStart = startOfWeek(subWeeks(now, i), { weekStartsOn: 1 });
      const weekEnd = endOfWeek(subWeeks(now, i), { weekStartsOn: 1 });
      const label = format(weekStart, "dd/MM");

      const count = doneTasks.filter((t) => {
        const updatedAt = new Date(t.updated_at);
        return updatedAt >= weekStart && updatedAt <= weekEnd;
      }).length;

      weeklyCompleted.push({ week: label, count });
    }

    // --- Contacts by origin ---
    const originCounts: Record<string, number> = {};
    for (const contact of allContacts) {
      const origin = contact.origin || "outro";
      originCounts[origin] = (originCounts[origin] || 0) + 1;
    }

    const contactsByOrigin = Object.entries(originCounts).map(([key, value]) => ({
      name: ORIGIN_LABELS[key] || key,
      value,
    }));

    // --- Project Progress (Story 3.5) ---
    const projectProgress: ProjectProgress[] = (projects ?? []).map((project) => {
      const projectTasks = allTasks.filter((t) => t.project_id === project.id);
      const total = projectTasks.length;
      const completed = projectTasks.filter((t) => t.status === "done").length;
      return {
        projectId: project.id,
        name: project.name,
        total,
        completed,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
    }).filter((p) => p.total > 0);

    // --- CRM Funnel (Story 3.5) ---
    const stages = pipelineStages ?? [];
    let previousCount = 0;
    const crmFunnel: CrmFunnelItem[] = stages.map((stage, index) => {
      const count = allContacts.filter((c) => c.stage_id === stage.id).length;
      const conversionRate =
        index === 0
          ? 100
          : previousCount > 0
            ? Math.round((count / previousCount) * 100)
            : 0;
      previousCount = count > 0 ? count : previousCount;
      return {
        stageId: stage.id,
        stageName: stage.name,
        count,
        conversionRate,
      };
    });

    // --- Productivity Metrics (Story 3.5) ---
    const completedInPeriod = allTasks.filter((t) => {
      if (t.status !== "done") return false;
      const updatedAt = new Date(t.updated_at);
      return updatedAt >= startDate && updatedAt <= endDate;
    });

    // Avg completion days (created_at to updated_at for done tasks)
    let avgCompletionDays: number | null = null;
    if (completedInPeriod.length > 0) {
      const totalDays = completedInPeriod.reduce((sum, t) => {
        const created = new Date(t.created_at).getTime();
        const completed = new Date(t.updated_at).getTime();
        return sum + (completed - created) / (1000 * 60 * 60 * 24);
      }, 0);
      avgCompletionDays = Math.round((totalDays / completedInPeriod.length) * 10) / 10;
    }

    // On-time rate
    const tasksWithDueDate = completedInPeriod.filter((t) => t.due_date);
    const onTimeTasks = tasksWithDueDate.filter((t) => {
      const dueDate = new Date(t.due_date!);
      const completedAt = new Date(t.updated_at);
      return completedAt <= dueDate;
    });
    const onTimeRate = tasksWithDueDate.length > 0
      ? Math.round((onTimeTasks.length / tasksWithDueDate.length) * 100)
      : 100;

    // Trends: compare with previous period of same length
    const periodMs = endDate.getTime() - startDate.getTime();
    const prevStart = new Date(startDate.getTime() - periodMs);
    const prevEnd = startDate;

    const completedInPrevPeriod = allTasks.filter((t) => {
      if (t.status !== "done") return false;
      const updatedAt = new Date(t.updated_at);
      return updatedAt >= prevStart && updatedAt < prevEnd;
    });

    const prevOnTime = completedInPrevPeriod.filter((t) => {
      if (!t.due_date) return true;
      return new Date(t.updated_at) <= new Date(t.due_date);
    });
    const prevOnTimeRate = completedInPrevPeriod.length > 0
      ? Math.round((prevOnTime.length / completedInPrevPeriod.length) * 100)
      : 100;

    const completedDelta = completedInPrevPeriod.length > 0
      ? Math.round(((completedInPeriod.length - completedInPrevPeriod.length) / completedInPrevPeriod.length) * 100)
      : 0;

    const productivity: ProductivityMetrics = {
      completed: completedInPeriod.length,
      avgCompletionDays,
      onTimeRate,
      meetingsCount: meetingsInPeriod?.length ?? 0,
      trends: {
        completedDelta,
        onTimeRateDelta: onTimeRate - prevOnTimeRate,
      },
    };

    const data: DashboardStats = {
      tasksByStatus,
      tasksByPriority,
      weeklyCompleted,
      overdueCount,
      contactsByOrigin,
      projectProgress,
      crmFunnel,
      productivity,
    };

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[GET /api/dashboard/stats]", error);
    return NextResponse.json(
      { success: false, error: "Erro ao buscar estatisticas do dashboard" },
      { status: 500 }
    );
  }
}
