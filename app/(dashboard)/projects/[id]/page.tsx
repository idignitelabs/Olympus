"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  ArrowLeft,
  Pencil,
  Archive,
  Trash2,
  Loader2,
  Mic,
  CheckSquare,
  Calendar,
  FolderOpen,
  GanttChart,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ProjectGanttTab } from "@/components/gantt/project-gantt-tab";
import type { Project, ProjectStatus, Meeting, Task } from "@/types/database";

interface ProjectDetail extends Project {
  task_count: number;
  meeting_count: number;
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit dialog
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editStatus, setEditStatus] = useState<ProjectStatus>("active");
  const [saving, setSaving] = useState(false);

  // Delete
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchProject = () => {
    if (!params.id) return;

    setLoading(true);
    Promise.all([
      fetch(`/api/projects/${params.id}`).then((r) => r.json()),
      fetch("/api/meetings").then((r) => r.json()),
      fetch("/api/tasks").then((r) => r.json()),
    ])
      .then(([projectRes, meetingsRes, tasksRes]) => {
        if (projectRes.success) {
          setProject(projectRes.data);
        } else {
          toast.error("Projeto nao encontrado.");
          router.push("/projects");
          return;
        }
        if (meetingsRes.success) {
          setMeetings(
            meetingsRes.data.filter(
              (m: Meeting) => m.project_id === params.id
            )
          );
        }
        if (tasksRes.success) {
          setTasks(
            tasksRes.data.filter((t: Task) => t.project_id === params.id)
          );
        }
      })
      .catch(() => toast.error("Erro ao carregar dados do projeto."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const openEditDialog = () => {
    if (!project) return;
    setEditName(project.name);
    setEditDescription(project.description || "");
    setEditStatus(project.status);
    setShowEditDialog(true);
  };

  const handleSaveEdit = async () => {
    if (!project || !editName.trim()) {
      toast.error("Informe o nome do projeto.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName.trim(),
          description: editDescription.trim() || null,
          status: editStatus,
        }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Projeto atualizado!");
        setProject((prev) => (prev ? { ...prev, ...result.data } : prev));
        setShowEditDialog(false);
      } else {
        toast.error(result.error || "Erro ao salvar.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setSaving(false);
    }
  };

  const handleArchiveToggle = async () => {
    if (!project) return;
    const newStatus = project.status === "active" ? "archived" : "active";
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success(
          newStatus === "archived"
            ? "Projeto arquivado!"
            : "Projeto reativado!"
        );
        setProject((prev) => (prev ? { ...prev, ...result.data } : prev));
      } else {
        toast.error(result.error || "Erro ao atualizar status.");
      }
    } catch {
      toast.error("Erro de conexao.");
    }
  };

  const handleDelete = async () => {
    if (!project) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Projeto removido.");
        router.push("/projects");
      } else {
        toast.error(result.error || "Erro ao remover projeto.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeleting(false);
    }
  };

  // Task stats
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const totalTasks = tasks.length;
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Voltar para projetos"
          onClick={() => router.push("/projects")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{project.name}</h1>
            <Badge
              variant={project.status === "active" ? "default" : "secondary"}
            >
              {project.status === "active" ? "Ativo" : "Arquivado"}
            </Badge>
          </div>
          {project.description && (
            <p className="mt-2 text-muted-foreground">{project.description}</p>
          )}
          <p className="mt-1 text-xs text-muted-foreground">
            Criado em{" "}
            {format(new Date(project.created_at), "dd 'de' MMMM 'de' yyyy", {
              locale: ptBR,
            })}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1" onClick={openEditDialog}>
            <Pencil className="h-4 w-4" />
            Editar
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1"
            onClick={handleArchiveToggle}
          >
            <Archive className="h-4 w-4" />
            {project.status === "active" ? "Arquivar" : "Reativar"}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            className="gap-1"
            onClick={() => setShowDeleteDialog(true)}
          >
            <Trash2 className="h-4 w-4" />
            Excluir
          </Button>
        </div>
      </div>

      {/* Tabs: Visao Geral / Gantt */}
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview" className="gap-1">
            <CheckSquare className="h-4 w-4" />
            Visao Geral
          </TabsTrigger>
          <TabsTrigger value="gantt" className="gap-1">
            <GanttChart className="h-4 w-4" />
            Gantt
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-4">
          {/* Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckSquare className="h-5 w-5" />
                Progresso das Tarefas
              </CardTitle>
              <CardDescription>
                {totalTasks > 0
                  ? `${doneTasks} de ${totalTasks} tarefa(s) concluida(s)`
                  : "Nenhuma tarefa vinculada"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progresso</span>
                  <span className="font-medium">{progressPercent}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                {totalTasks > 0 && (
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>
                      A Fazer: {tasks.filter((t) => t.status === "todo").length}
                    </span>
                    <span>
                      Em Progresso:{" "}
                      {tasks.filter((t) => t.status === "in-progress").length}
                    </span>
                    <span>Concluido: {doneTasks}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckSquare className="h-5 w-5" />
                Tarefas
                <Badge variant="secondary" className="ml-auto">
                  {tasks.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {tasks.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Nenhuma tarefa vinculada a este projeto.
                </p>
              ) : (
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <PriorityDot priority={task.priority} />
                        <div>
                          <p className="text-sm font-medium">{task.title}</p>
                          {task.due_date && (
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(task.due_date), "dd/MM/yyyy")}
                            </p>
                          )}
                        </div>
                      </div>
                      <Badge
                        variant={
                          task.status === "done"
                            ? "default"
                            : task.status === "in-progress"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {task.status === "todo"
                          ? "A Fazer"
                          : task.status === "in-progress"
                          ? "Em Progresso"
                          : "Concluido"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Meetings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Mic className="h-5 w-5" />
                Reunioes
                <Badge variant="secondary" className="ml-auto">
                  {meetings.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {meetings.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Nenhuma reuniao vinculada a este projeto.
                </p>
              ) : (
                <div className="space-y-2">
                  {meetings.map((meeting) => (
                    <Link
                      key={meeting.id}
                      href={`/meetings/${meeting.id}`}
                      className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                    >
                      <div>
                        <p className="text-sm font-medium">{meeting.title}</p>
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(meeting.date), "dd/MM/yyyy HH:mm", {
                            locale: ptBR,
                          })}
                        </p>
                      </div>
                      <Badge variant={meeting.processed ? "default" : "secondary"}>
                        {meeting.processed ? "Processada" : "Pendente"}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gantt" className="mt-4">
          <ProjectGanttTab projectId={params.id as string} />
        </TabsContent>
      </Tabs>

      {/* Edit Project Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Projeto</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-project-name">Nome *</Label>
              <Input
                id="edit-project-name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Nome do projeto"
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="edit-project-description">Descricao</Label>
              <Textarea
                id="edit-project-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Descreva o objetivo do projeto..."
                rows={3}
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="edit-project-status">Status</Label>
              <Select
                value={editStatus}
                onValueChange={(v) => setEditStatus(v as ProjectStatus)}
                disabled={saving}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="archived">Arquivado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditDialog(false)}
              disabled={saving}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSaveEdit}
              disabled={saving || !editName.trim()}
            >
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusao</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Tem certeza que deseja excluir o projeto{" "}
            <strong>{project.name}</strong>? Esta acao pode remover reunioes e
            tarefas associadas e nao pode ser desfeita.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowDeleteDialog(false)}
              disabled={deleting}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Excluir Projeto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PriorityDot({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500",
  };
  return (
    <span
      className={`inline-block h-2 w-2 rounded-full ${colors[priority] ?? "bg-gray-400"}`}
    />
  );
}
