"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckSquare,
  Clock,
  AlertTriangle,
  Mic,
  FolderOpen,
  TrendingUp,
  Plus,
  Upload,
  Loader2,
  Calendar,
  User,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { DASHBOARD_RECENT_ITEMS } from "@/lib/constants";
import { useTeamMembers } from "@/hooks/use-team-members";
import { useBusinessUrl } from "@/hooks/use-business-fetch";
import DashboardCharts from "@/components/dashboard/dashboard-charts";
import { InsightsPanel } from "@/components/dashboard/insights-panel";
import { OlympusDashboard } from "@/components/dashboard/olympus-dashboard";
import { useBusiness } from "@/contexts/business-context";
import type { Task, Meeting, Project } from "@/types/database";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { members } = useTeamMembers();
  const buildUrl = useBusinessUrl();
  const { isOlympusView } = useBusiness();

  // In Olympus mode, render the meta-dashboard
  if (isOlympusView) {
    return <OlympusDashboard />;
  }
  const [tasks, setTasks] = useState<Task[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(buildUrl("/api/tasks")).then((r) => r.json()),
      fetch(buildUrl("/api/meetings")).then((r) => r.json()),
      fetch(buildUrl("/api/projects")).then((r) => r.json()),
    ])
      .then(([tasksRes, meetingsRes, projectsRes]) => {
        if (tasksRes.success) setTasks(tasksRes.data);
        if (meetingsRes.success) setMeetings(meetingsRes.data);
        if (projectsRes.success) setProjects(projectsRes.data);
      })
      .catch(() => toast.error("Erro ao carregar dados do dashboard."))
      .finally(() => setLoading(false));
  }, [buildUrl]);

  const totalTasks = tasks.length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const overdue = tasks.filter(
    (t) =>
      t.due_date &&
      new Date(t.due_date) < new Date() &&
      t.status !== "done"
  ).length;
  const totalMeetings = meetings.length;

  const stats = [
    {
      title: "Total de Tarefas",
      value: totalTasks,
      icon: CheckSquare,
      description:
        totalTasks > 0
          ? `${tasks.filter((t) => t.status === "done").length} concluida(s)`
          : "Nenhuma tarefa criada ainda",
    },
    {
      title: "Em Progresso",
      value: inProgress,
      icon: Clock,
      description:
        inProgress > 0
          ? `${inProgress} tarefa(s) em andamento`
          : "Nenhuma tarefa em andamento",
    },
    {
      title: "Atrasadas",
      value: overdue,
      icon: AlertTriangle,
      description:
        overdue > 0
          ? `${overdue} tarefa(s) com prazo vencido`
          : "Nenhuma tarefa atrasada",
    },
    {
      title: "Reunioes",
      value: totalMeetings,
      icon: Mic,
      description:
        totalMeetings > 0
          ? `${meetings.filter((m) => m.transcription).length} transcrita(s)`
          : "Nenhuma reuniao registrada",
    },
  ];

  const activeProjects = projects.filter((p) => p.status === "active");
  const priorityTasks = tasks
    .filter((t) => t.status !== "done")
    .sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    })
    .slice(0, DASHBOARD_RECENT_ITEMS);

  const recentMeetings = meetings.slice(0, DASHBOARD_RECENT_ITEMS);

  // Find the current user's team member by email match
  const currentMember = useMemo(() => {
    if (!session?.user?.email) return null;
    return members.find((m) => m.email === session.user?.email) ?? null;
  }, [session?.user?.email, members]);

  // My tasks: assigned to current user, not done, sorted by due_date
  const myTasks = useMemo(() => {
    if (!currentMember) return [];
    return tasks
      .filter((t) => t.assignee_id === currentMember.id && t.status !== "done")
      .sort((a, b) => {
        if (!a.due_date && !b.due_date) return 0;
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
      })
      .slice(0, DASHBOARD_RECENT_ITEMS);
  }, [tasks, currentMember]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Visao geral do seu sistema de gestao
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => router.push("/meetings/new")}
          >
            <Upload className="h-4 w-4" />
            Nova Reuniao
          </Button>
          <Button
            className="gap-2"
            onClick={() => router.push("/tasks")}
          >
            <Plus className="h-4 w-4" />
            Nova Tarefa
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Reunioes Recentes
            </CardTitle>
            <CardDescription>
              Ultimas reunioes registradas
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentMeetings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Nenhuma reuniao registrada.
                </p>
                <Button
                  variant="link"
                  className="mt-1"
                  onClick={() => router.push("/meetings/new")}
                >
                  Enviar primeira gravacao
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentMeetings.map((meeting) => (
                  <div
                    key={meeting.id}
                    className="flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                    onClick={() => router.push(`/meetings/${meeting.id}`)}
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {meeting.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(meeting.date), "dd/MM/yyyy", {
                          locale: ptBR,
                        })}
                      </p>
                    </div>
                    <Badge
                      variant={meeting.transcription ? "default" : "secondary"}
                      className="ml-2 shrink-0"
                    >
                      {meeting.transcription ? "Transcrita" : "Pendente"}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FolderOpen className="h-5 w-5" />
              Projetos Ativos
            </CardTitle>
            <CardDescription>Seus projetos em andamento</CardDescription>
          </CardHeader>
          <CardContent>
            {activeProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Nenhum projeto criado.
                </p>
                <Button
                  variant="link"
                  className="mt-1"
                  onClick={() => router.push("/projects")}
                >
                  Criar primeiro projeto
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {activeProjects.slice(0, DASHBOARD_RECENT_ITEMS).map((project) => (
                  <div
                    key={project.id}
                    className="rounded-lg border p-3"
                  >
                    <p className="text-sm font-medium">{project.name}</p>
                    {project.description && (
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Minhas Tarefas widget */}
      {currentMember && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Minhas Tarefas
                </CardTitle>
                <CardDescription>
                  Tarefas atribuidas a voce
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-xs"
                onClick={() =>
                  router.push(`/tasks?assignee=${currentMember.id}`)
                }
              >
                Ver todas
                <ArrowRight className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {myTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Badge variant="secondary">Nenhuma tarefa</Badge>
                <p className="mt-2 text-sm text-muted-foreground">
                  Voce nao tem tarefas pendentes atribuidas.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {myTasks.map((task) => {
                  const isOverdue =
                    task.due_date &&
                    new Date(task.due_date) < new Date() &&
                    task.status !== "done";
                  const project = projects.find(
                    (p) => p.id === task.project_id
                  );
                  return (
                    <div
                      key={task.id}
                      className="flex items-center justify-between rounded-lg border p-3 cursor-pointer transition-colors hover:bg-muted/50"
                      onClick={() => router.push("/tasks")}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-block h-2 w-2 rounded-full ${
                              task.priority === "high"
                                ? "bg-red-500"
                                : task.priority === "medium"
                                  ? "bg-yellow-500"
                                  : "bg-green-500"
                            }`}
                          />
                          <p className="truncate text-sm font-medium">
                            {task.title}
                          </p>
                        </div>
                        <div className="mt-1 flex items-center gap-2">
                          {task.due_date && (
                            <span
                              className={`flex items-center gap-1 text-xs ${
                                isOverdue
                                  ? "text-destructive"
                                  : "text-muted-foreground"
                              }`}
                            >
                              <Calendar className="h-3 w-3" />
                              {format(new Date(task.due_date), "dd/MM")}
                            </span>
                          )}
                          {project && (
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <FolderOpen className="h-3 w-3" />
                              {project.name}
                            </span>
                          )}
                        </div>
                      </div>
                      <Badge variant="outline" className="ml-2 shrink-0">
                        {task.status === "todo"
                          ? "A Fazer"
                          : "Em Progresso"}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Tarefas Prioritarias</CardTitle>
          <CardDescription>
            Tarefas com maior prioridade e prazos proximos
          </CardDescription>
        </CardHeader>
        <CardContent>
          {priorityTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Badge variant="secondary">Sem tarefas</Badge>
              <p className="mt-2 text-sm text-muted-foreground">
                As tarefas extraidas das reunioes aparecerão aqui.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {priorityTasks.map((task) => {
                const isOverdue =
                  task.due_date &&
                  new Date(task.due_date) < new Date() &&
                  task.status !== "done";
                return (
                  <div
                    key={task.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {task.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <Badge
                          variant={
                            task.priority === "high"
                              ? "destructive"
                              : task.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs"
                        >
                          {task.priority === "high"
                            ? "Alta"
                            : task.priority === "medium"
                              ? "Media"
                              : "Baixa"}
                        </Badge>
                        {task.due_date && (
                          <span
                            className={`flex items-center gap-1 text-xs ${
                              isOverdue
                                ? "text-destructive"
                                : "text-muted-foreground"
                            }`}
                          >
                            <Calendar className="h-3 w-3" />
                            {format(new Date(task.due_date), "dd/MM")}
                          </span>
                        )}
                      </div>
                    </div>
                    <Badge variant="outline" className="ml-2 shrink-0">
                      {task.status === "todo"
                        ? "A Fazer"
                        : task.status === "in-progress"
                          ? "Em Progresso"
                          : "Concluido"}
                    </Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Insights */}
      <InsightsPanel />

      {/* Dashboard Charts */}
      <DashboardCharts />
    </div>
  );
}
