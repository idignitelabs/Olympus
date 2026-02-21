"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  CheckSquare,
  Clock,
  Mic,
  FolderOpen,
  ArrowRight,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import { useBusiness } from "@/contexts/business-context";
import type { Task, Meeting, Project } from "@/types/database";

interface BusinessStats {
  businessId: string;
  businessName: string;
  businessColor: string;
  totalTasks: number;
  tasksDone: number;
  tasksInProgress: number;
  tasksOverdue: number;
  totalMeetings: number;
  meetingsTranscribed: number;
  totalProjects: number;
  activeProjects: number;
}

export function OlympusDashboard() {
  const router = useRouter();
  const { businesses, switchBusiness } = useBusiness();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<BusinessStats[]>([]);

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);
      try {
        const results = await Promise.all(
          businesses.map(async (biz) => {
            const [tasksRes, meetingsRes, projectsRes] = await Promise.all([
              fetch(`/api/tasks?business_id=${biz.id}`).then((r) => r.json()),
              fetch(`/api/meetings?business_id=${biz.id}`).then((r) => r.json()),
              fetch(`/api/projects?business_id=${biz.id}`).then((r) => r.json()),
            ]);

            const tasks: Task[] = tasksRes.success ? tasksRes.data : [];
            const meetings: Meeting[] = meetingsRes.success ? meetingsRes.data : [];
            const projects: Project[] = projectsRes.success ? projectsRes.data : [];

            const now = new Date();

            return {
              businessId: biz.id,
              businessName: biz.name,
              businessColor: biz.color,
              totalTasks: tasks.length,
              tasksDone: tasks.filter((t) => t.status === "done").length,
              tasksInProgress: tasks.filter((t) => t.status === "in-progress").length,
              tasksOverdue: tasks.filter(
                (t) => t.due_date && new Date(t.due_date) < now && t.status !== "done"
              ).length,
              totalMeetings: meetings.length,
              meetingsTranscribed: meetings.filter((m) => m.transcription).length,
              totalProjects: projects.length,
              activeProjects: projects.filter((p) => p.status === "active").length,
            } satisfies BusinessStats;
          })
        );
        setStats(results);
      } catch {
        toast.error("Erro ao carregar dados Olympus.");
      } finally {
        setLoading(false);
      }
    }

    if (businesses.length > 0) {
      fetchAll();
    }
  }, [businesses]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Chart data for comparison
  const taskComparisonData = stats.map((s) => ({
    name: s.businessName,
    "A Fazer": s.totalTasks - s.tasksDone - s.tasksInProgress,
    "Em Progresso": s.tasksInProgress,
    "Concluidas": s.tasksDone,
    fill: s.businessColor,
  }));

  const overviewComparisonData = [
    {
      metric: "Tarefas",
      ...Object.fromEntries(stats.map((s) => [s.businessName, s.totalTasks])),
    },
    {
      metric: "Reunioes",
      ...Object.fromEntries(stats.map((s) => [s.businessName, s.totalMeetings])),
    },
    {
      metric: "Projetos",
      ...Object.fromEntries(stats.map((s) => [s.businessName, s.activeProjects])),
    },
    {
      metric: "Atrasadas",
      ...Object.fromEntries(stats.map((s) => [s.businessName, s.tasksOverdue])),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Painel Olympus</h1>
        <p className="text-muted-foreground">
          Visao consolidada de todos os negocios
        </p>
      </div>

      {/* Business KPI Cards side by side */}
      <div className="grid gap-6 md:grid-cols-2">
        {stats.map((s) => (
          <Card key={s.businessId} className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full w-1"
              style={{ backgroundColor: s.businessColor }}
            />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: s.businessColor }}
                  />
                  {s.businessName}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 text-xs"
                  onClick={() => {
                    switchBusiness(s.businessName.toLowerCase());
                    router.push("/dashboard");
                  }}
                >
                  Abrir
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <CheckSquare className="h-3.5 w-3.5" />
                    Tarefas
                  </div>
                  <p className="text-2xl font-bold">{s.totalTasks}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.tasksDone} concluidas
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    Em Progresso
                  </div>
                  <p className="text-2xl font-bold">{s.tasksInProgress}</p>
                  {s.tasksOverdue > 0 && (
                    <p className="flex items-center gap-1 text-xs text-destructive">
                      <AlertTriangle className="h-3 w-3" />
                      {s.tasksOverdue} atrasada(s)
                    </p>
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mic className="h-3.5 w-3.5" />
                    Reunioes
                  </div>
                  <p className="text-2xl font-bold">{s.totalMeetings}</p>
                  <p className="text-xs text-muted-foreground">
                    {s.meetingsTranscribed} transcritas
                  </p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <FolderOpen className="h-3.5 w-3.5" />
                    Projetos
                  </div>
                  <p className="text-2xl font-bold">{s.activeProjects}</p>
                  <p className="text-xs text-muted-foreground">
                    de {s.totalProjects} total
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Comparative Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativo entre Negocios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewComparisonData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="metric" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                {stats.map((s) => (
                  <Bar
                    key={s.businessId}
                    dataKey={s.businessName}
                    fill={s.businessColor}
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Task Status Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Status de Tarefas por Negocio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskComparisonData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis type="category" dataKey="name" className="text-xs" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="A Fazer" stackId="a" fill="#6b7280" radius={[0, 0, 0, 0]} />
                <Bar dataKey="Em Progresso" stackId="a" fill="#eab308" />
                <Bar dataKey="Concluidas" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
