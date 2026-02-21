"use client";

import { useState, useEffect, useMemo, useCallback, type DragEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useTasks } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Plus,
  CheckSquare,
  Clock,
  CheckCircle,
  Loader2,
  Calendar,
  GripVertical,
  Trash2,
  ClipboardList,
  MessageSquare,
  Send,
  Mail,
  Phone,
  LayoutGrid,
  List,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { EmptyState } from "@/components/ui/empty-state";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { AssigneeSelect, AssigneeBadge } from "@/components/team/assignee-select";
import { SubtaskChecklist } from "@/components/tasks/subtask-checklist";
import { TaskFilterBar } from "@/components/tasks/task-filter-bar";
import { TaskListView } from "@/components/tasks/task-list-view";
import { useTeamMembers } from "@/hooks/use-team-members";
import { useBusinessUrl, useBusinessId } from "@/hooks/use-business-fetch";
import type { Task, TaskStatus, TaskPriority, Comment, Project, TeamMember } from "@/types/database";

const COLUMNS: { id: TaskStatus; title: string; icon: React.ElementType; color: string }[] = [
  { id: "todo", title: "A Fazer", icon: CheckSquare, color: "text-blue-500" },
  { id: "in-progress", title: "Em Progresso", icon: Clock, color: "text-yellow-500" },
  { id: "done", title: "Concluido", icon: CheckCircle, color: "text-green-500" },
];

function PriorityDot({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500",
  };
  return <span className={`inline-block h-2 w-2 rounded-full ${colors[priority] ?? "bg-gray-400"}`} />;
}

function TaskCard({
  task,
  onDragStart,
  onClick,
  onStatusChange,
}: {
  task: Task;
  onDragStart: (e: DragEvent, taskId: string) => void;
  onClick: () => void;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
}) {
  const isOverdue =
    task.due_date && new Date(task.due_date) < new Date() && task.status !== "done";

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onClick={onClick}
      className="cursor-pointer rounded-lg border bg-card p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40 hidden md:block" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <PriorityDot priority={task.priority} />
            <h4 className="truncate text-sm font-medium">{task.title}</h4>
          </div>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {task.description}
            </p>
          )}
          <div className="mt-2 flex items-center gap-2">
            {task.due_date && (
              <Badge
                variant={isOverdue ? "destructive" : "secondary"}
                className="gap-1 text-xs"
              >
                <Calendar className="h-3 w-3" />
                {format(new Date(task.due_date), "dd/MM")}
              </Badge>
            )}
            <AssigneeBadge assigneeId={task.assignee_id} />
          </div>
          {/* Mobile: status select */}
          <div className="mt-2 md:hidden" onClick={(e) => e.stopPropagation()}>
            <Select
              value={task.status}
              onValueChange={(v) => onStatusChange(task.id, v as TaskStatus)}
            >
              <SelectTrigger className="h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todo">A Fazer</SelectItem>
                <SelectItem value="in-progress">Em Progresso</SelectItem>
                <SelectItem value="done">Concluido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TasksPage() {
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const { tasks, setTasks, loading } = useTasks();
  const { members } = useTeamMembers();
  const buildUrl = useBusinessUrl();
  const businessId = useBusinessId();
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [creating, setCreating] = useState(false);

  // Edit dialog
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState<TaskPriority>("medium");
  const [editStatus, setEditStatus] = useState<TaskStatus>("todo");
  const [editDueDate, setEditDueDate] = useState("");
  const [editStartDate, setEditStartDate] = useState("");
  const [editIsMilestone, setEditIsMilestone] = useState(false);
  const [editAssigneeId, setEditAssigneeId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Comments
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [sendingComment, setSendingComment] = useState(false);

  // Notifications
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState(false);
  const [editNotifyWhatsapp, setEditNotifyWhatsapp] = useState(false);
  const [editNotifyEmail, setEditNotifyEmail] = useState(false);

  // Filters
  const [projects, setProjects] = useState<Project[]>([]);
  const [filterProject, setFilterProject] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterSearch, setFilterSearch] = useState("");
  const [filterAssignee, setFilterAssignee] = useState<string>(
    searchParams.get("assignee") || "all"
  );

  // New task form
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPriority, setNewPriority] = useState<TaskPriority>("medium");
  const [newDueDate, setNewDueDate] = useState("");
  const [newStartDate, setNewStartDate] = useState("");
  const [newIsMilestone, setNewIsMilestone] = useState(false);
  const [newAssigneeId, setNewAssigneeId] = useState<string | null>(null);

  // Send notification to assignee
  const sendAssigneeNotification = useCallback(
    async (
      assigneeId: string,
      taskTitle: string,
      taskDescription: string | null,
      taskPriority: TaskPriority,
      taskDueDate: string | null,
      channels: { whatsapp: boolean; email: boolean }
    ) => {
      if (!channels.whatsapp && !channels.email) return;

      const member = members.find((m) => m.id === assigneeId);
      if (!member) return;

      try {
        const res = await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            taskTitle,
            taskDescription,
            taskPriority,
            taskDueDate,
            assigneeName: member.name,
            assigneeEmail: member.email,
            assigneeWhatsapp: member.whatsapp_number,
            assignedByName: session?.user?.name || "Equipe Olympus",
            channels,
          }),
        });
        const result = await res.json();
        if (result.success) {
          toast.info(result.message || "Notificacao enviada!");
        }
      } catch {
        toast.error("Erro ao enviar notificacao.");
      }
    },
    [members, session]
  );

  const fetchProjects = () => {
    fetch(buildUrl("/api/projects"))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setProjects(res.data);
      })
      .catch(() => {});
  };

  const fetchComments = (taskId: string) => {
    setLoadingComments(true);
    fetch(`/api/tasks/${taskId}/comments`)
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setComments(res.data);
      })
      .catch(() => toast.error("Erro ao carregar comentarios."))
      .finally(() => setLoadingComments(false));
  };

  const handleAddComment = async () => {
    if (!editTask || !newComment.trim()) return;
    setSendingComment(true);
    try {
      const res = await fetch(`/api/tasks/${editTask.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment.trim() }),
      });
      const result = await res.json();
      if (result.success) {
        setComments((prev) => [...prev, result.data]);
        setNewComment("");
      } else {
        toast.error(result.error || "Erro ao adicionar comentario.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setSendingComment(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Filtered tasks
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filterProject !== "all") count++;
    if (filterPriority !== "all") count++;
    if (filterAssignee !== "all") count++;
    if (filterSearch.trim()) count++;
    return count;
  }, [filterProject, filterPriority, filterAssignee, filterSearch]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filterProject !== "all" && t.project_id !== filterProject) return false;
      if (filterPriority !== "all" && t.priority !== filterPriority) return false;
      if (filterAssignee !== "all") {
        if (filterAssignee === "__none__") {
          if (t.assignee_id) return false;
        } else {
          if (t.assignee_id !== filterAssignee) return false;
        }
      }
      if (
        filterSearch.trim() &&
        !t.title.toLowerCase().includes(filterSearch.toLowerCase())
      )
        return false;
      return true;
    });
  }, [tasks, filterProject, filterPriority, filterAssignee, filterSearch]);

  const clearFilters = () => {
    setFilterProject("all");
    setFilterPriority("all");
    setFilterAssignee("all");
    setFilterSearch("");
  };

  const openEditDialog = (task: Task) => {
    setEditTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditPriority(task.priority);
    setEditStatus(task.status);
    setEditDueDate(task.due_date ? task.due_date.split("T")[0] : "");
    setEditStartDate(task.start_date ? task.start_date.split("T")[0] : "");
    setEditIsMilestone(task.is_milestone ?? false);
    setEditAssigneeId(task.assignee_id);
    setComments([]);
    setNewComment("");
    fetchComments(task.id);
  };

  const handleSaveEdit = async () => {
    if (!editTask || !editTitle.trim()) {
      toast.error("Informe o titulo.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/tasks/${editTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim() || null,
          priority: editPriority,
          status: editStatus,
          due_date: editIsMilestone ? (editStartDate || null) : (editDueDate || null),
          start_date: editStartDate || null,
          is_milestone: editIsMilestone,
          assignee_id: editAssigneeId,
        }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Tarefa atualizada!");
        setTasks((prev) =>
          prev.map((t) => (t.id === editTask.id ? { ...t, ...result.data } : t))
        );

        // Send notification if assignee changed and channels selected
        const assigneeChanged = editAssigneeId !== editTask.assignee_id;
        if (editAssigneeId && assigneeChanged && (editNotifyWhatsapp || editNotifyEmail)) {
          sendAssigneeNotification(
            editAssigneeId,
            editTitle.trim(),
            editDescription.trim() || null,
            editPriority,
            editDueDate || null,
            { whatsapp: editNotifyWhatsapp, email: editNotifyEmail }
          );
        }

        setEditTask(null);
        setEditNotifyWhatsapp(false);
        setEditNotifyEmail(false);
      } else {
        toast.error(result.error || "Erro ao salvar.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async () => {
    if (!editTask) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/tasks/${editTask.id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Tarefa removida.");
        setTasks((prev) => prev.filter((t) => t.id !== editTask.id));
        setEditTask(null);
      } else {
        toast.error(result.error || "Erro ao remover.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === newStatus) return;

    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );

    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const result = await res.json();
      if (!result.success) {
        setTasks((prev) =>
          prev.map((t) => (t.id === taskId ? { ...t, status: task.status } : t))
        );
        toast.error("Erro ao mover tarefa.");
      }
    } catch {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: task.status } : t))
      );
      toast.error("Erro de conexao.");
    }
  };

  const handleDragStart = (e: DragEvent, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const handleDragOver = (e: DragEvent, columnId: string) => {
    e.preventDefault();
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = async (e: DragEvent, newStatus: TaskStatus) => {
    e.preventDefault();
    setDragOverColumn(null);
    const taskId = e.dataTransfer.getData("taskId");
    await handleStatusChange(taskId, newStatus);
  };

  const handleCreateTask = async () => {
    if (!newTitle.trim()) {
      toast.error("Informe o titulo.");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/tasks/bulk-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetingId: null,
          business_id: businessId,
          tasks: [
            {
              title: newTitle.trim(),
              description: newDescription.trim(),
              priority: newPriority,
              due_date: newIsMilestone ? (newStartDate || null) : (newDueDate || null),
              start_date: newStartDate || null,
              is_milestone: newIsMilestone,
              assignee_id: newAssigneeId,
              meeting_id: null,
            },
          ],
        }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Tarefa criada!");
        setTasks((prev) => [...result.data, ...prev]);

        // Send notification if assignee was set and channels selected
        if (newAssigneeId && (notifyWhatsapp || notifyEmail)) {
          sendAssigneeNotification(
            newAssigneeId,
            newTitle.trim(),
            newDescription.trim() || null,
            newPriority,
            newDueDate || null,
            { whatsapp: notifyWhatsapp, email: notifyEmail }
          );
        }

        setShowCreateDialog(false);
        setNewTitle("");
        setNewDescription("");
        setNewPriority("medium");
        setNewDueDate("");
        setNewStartDate("");
        setNewIsMilestone(false);
        setNewAssigneeId(null);
        setNotifyWhatsapp(false);
        setNotifyEmail(false);
      } else {
        toast.error(result.error || "Erro ao criar.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setCreating(false);
    }
  };

  const getColumnTasks = (status: TaskStatus) =>
    filteredTasks.filter((t) => t.status === status);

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
          <h1 className="text-3xl font-bold">Tarefas</h1>
          <p className="text-muted-foreground">
            {tasks.length > 0
              ? `${tasks.length} tarefa(s) no total`
              : "Gerencie e acompanhe suas tarefas"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border bg-muted p-0.5">
            <Button
              variant={viewMode === "kanban" ? "default" : "ghost"}
              size="sm"
              className="h-8 gap-1.5 px-3"
              onClick={() => setViewMode("kanban")}
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="hidden sm:inline">Kanban</span>
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="sm"
              className="h-8 gap-1.5 px-3"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">Lista</span>
            </Button>
          </div>
          <Button className="gap-2" onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4" />
            Nova Tarefa
          </Button>
        </div>
      </div>

      {tasks.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <EmptyState
              icon={ClipboardList}
              title="Nenhuma tarefa encontrada"
              description="Crie sua primeira tarefa ou envie uma reuniao para extrair tarefas automaticamente."
              actionLabel="Nova Tarefa"
              actionIcon={Plus}
              onAction={() => setShowCreateDialog(true)}
            />
          </CardContent>
        </Card>
      ) : null}

      {/* Filter Bar */}
      {tasks.length > 0 && (
        <TaskFilterBar
          filterSearch={filterSearch}
          setFilterSearch={setFilterSearch}
          filterProject={filterProject}
          setFilterProject={setFilterProject}
          filterPriority={filterPriority}
          setFilterPriority={setFilterPriority}
          filterAssignee={filterAssignee}
          setFilterAssignee={setFilterAssignee}
          projects={projects}
          members={members}
          activeFilterCount={activeFilterCount}
          onClearFilters={clearFilters}
        />
      )}

      {/* Kanban Board */}
      {tasks.length > 0 && viewMode === "kanban" && (
        <div className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((column) => {
            const columnTasks = getColumnTasks(column.id);
            const Icon = column.icon;
            return (
              <Card
                key={column.id}
                className={
                  dragOverColumn === column.id ? "ring-2 ring-primary" : ""
                }
                onDragOver={(e) => handleDragOver(e, column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className={`h-4 w-4 ${column.color}`} />
                    {column.title}
                    <Badge variant="secondary" className="ml-auto">
                      {columnTasks.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {columnTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 py-8">
                      <p className="text-xs text-muted-foreground">
                        {activeFilterCount > 0
                          ? "Nenhuma tarefa com esses filtros"
                          : "Arraste tarefas aqui"}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {columnTasks.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onDragStart={handleDragStart}
                          onClick={() => openEditDialog(task)}
                          onStatusChange={handleStatusChange}
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* List View */}
      {tasks.length > 0 && viewMode === "list" && (
        <TaskListView
          tasks={filteredTasks}
          onTaskClick={openEditDialog}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Create Task Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nova Tarefa</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="task-title">Titulo *</Label>
              <Input
                id="task-title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="O que precisa ser feito?"
              />
            </div>
            <div>
              <Label htmlFor="task-description">Descricao</Label>
              <Textarea
                id="task-description"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Detalhes da tarefa..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="task-priority">Prioridade</Label>
                <Select
                  value={newPriority}
                  onValueChange={(v) => setNewPriority(v as TaskPriority)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="low">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="task-start-date">Data Inicio</Label>
                <Input
                  id="task-start-date"
                  type="date"
                  value={newStartDate}
                  onChange={(e) => setNewStartDate(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {!newIsMilestone && (
                <div>
                  <Label htmlFor="task-due-date">Prazo</Label>
                  <Input
                    id="task-due-date"
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                  />
                </div>
              )}
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={newIsMilestone}
                    onCheckedChange={(v) => setNewIsMilestone(v === true)}
                  />
                  <span className="text-sm">Marco (Milestone)</span>
                </label>
              </div>
            </div>
            <div>
              <Label>Responsavel</Label>
              <AssigneeSelect
                value={newAssigneeId}
                onChange={(v) => {
                  setNewAssigneeId(v);
                  if (!v) {
                    setNotifyWhatsapp(false);
                    setNotifyEmail(false);
                  }
                }}
              />
            </div>
            {newAssigneeId && (
              <div className="rounded-lg border bg-muted/50 p-3 space-y-2">
                <Label className="text-xs font-medium text-muted-foreground">
                  Notificar responsavel
                </Label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={notifyWhatsapp}
                      onCheckedChange={(v) => setNotifyWhatsapp(v === true)}
                    />
                    <Phone className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-sm">WhatsApp</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={notifyEmail}
                      onCheckedChange={(v) => setNotifyEmail(v === true)}
                    />
                    <Mail className="h-3.5 w-3.5 text-blue-600" />
                    <span className="text-sm">Email</span>
                  </label>
                </div>
                {notifyWhatsapp && (() => {
                  const member = members.find((m) => m.id === newAssigneeId);
                  return member && !member.whatsapp_number ? (
                    <p className="text-xs text-amber-600 dark:text-amber-400">
                      Este membro nao tem WhatsApp cadastrado. Cadastre em Configuracoes &gt; Equipe.
                    </p>
                  ) : null;
                })()}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateTask} disabled={creating}>
              {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Criar Tarefa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Task Dialog */}
      <Dialog open={!!editTask} onOpenChange={() => setEditTask(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Editar Tarefa</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-title">Titulo *</Label>
              <Input
                id="edit-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="edit-description">Descricao</Label>
              <Textarea
                id="edit-description"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={3}
                disabled={saving}
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <Label htmlFor="edit-priority">Prioridade</Label>
                <Select
                  value={editPriority}
                  onValueChange={(v) => setEditPriority(v as TaskPriority)}
                  disabled={saving}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">Alta</SelectItem>
                    <SelectItem value="medium">Media</SelectItem>
                    <SelectItem value="low">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={editStatus}
                  onValueChange={(v) => setEditStatus(v as TaskStatus)}
                  disabled={saving}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todo">A Fazer</SelectItem>
                    <SelectItem value="in-progress">Em Progresso</SelectItem>
                    <SelectItem value="done">Concluido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-start-date">Data Inicio</Label>
                <Input
                  id="edit-start-date"
                  type="date"
                  value={editStartDate}
                  onChange={(e) => setEditStartDate(e.target.value)}
                  disabled={saving}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {!editIsMilestone && (
                <div>
                  <Label htmlFor="edit-due-date">Prazo</Label>
                  <Input
                    id="edit-due-date"
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    disabled={saving}
                  />
                </div>
              )}
              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <Checkbox
                    checked={editIsMilestone}
                    onCheckedChange={(v) => setEditIsMilestone(v === true)}
                    disabled={saving}
                  />
                  <span className="text-sm">Marco (Milestone)</span>
                </label>
              </div>
            </div>
            <div>
              <Label>Responsavel</Label>
              <AssigneeSelect
                value={editAssigneeId}
                onChange={(v) => {
                  setEditAssigneeId(v);
                  if (!v || v === editTask?.assignee_id) {
                    setEditNotifyWhatsapp(false);
                    setEditNotifyEmail(false);
                  }
                }}
                disabled={saving}
              />
            </div>
            {editAssigneeId && editAssigneeId !== editTask?.assignee_id && (
              <div className="rounded-lg border bg-muted/50 p-3 space-y-2">
                <Label className="text-xs font-medium text-muted-foreground">
                  Notificar novo responsavel
                </Label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={editNotifyWhatsapp}
                      onCheckedChange={(v) => setEditNotifyWhatsapp(v === true)}
                    />
                    <Phone className="h-3.5 w-3.5 text-green-600" />
                    <span className="text-sm">WhatsApp</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={editNotifyEmail}
                      onCheckedChange={(v) => setEditNotifyEmail(v === true)}
                    />
                    <Mail className="h-3.5 w-3.5 text-blue-600" />
                    <span className="text-sm">Email</span>
                  </label>
                </div>
                {editNotifyWhatsapp && (() => {
                  const member = members.find((m) => m.id === editAssigneeId);
                  return member && !member.whatsapp_number ? (
                    <p className="text-xs text-amber-600 dark:text-amber-400">
                      Este membro nao tem WhatsApp cadastrado. Cadastre em Configuracoes &gt; Equipe.
                    </p>
                  ) : null;
                })()}
              </div>
            )}

            {/* Subtasks Checklist */}
            {editTask && (
              <>
                <Separator />
                <SubtaskChecklist taskId={editTask.id} disabled={saving} />
              </>
            )}

            {/* Comments Section */}
            <Separator />
            <div>
              <Label className="flex items-center gap-2 mb-3">
                <MessageSquare className="h-4 w-4" />
                Comentarios
                <Badge variant="secondary">{comments.length}</Badge>
              </Label>

              {loadingComments ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              ) : comments.length === 0 ? (
                <p className="py-3 text-center text-xs text-muted-foreground">
                  Nenhum comentario ainda.
                </p>
              ) : (
                <div className="max-h-[200px] space-y-3 overflow-y-auto rounded-lg border p-3">
                  {comments.map((comment) => (
                    <div key={comment.id} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground">
                          {comment.author_id ? "Voce" : "Sistema"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {format(
                            new Date(comment.created_at),
                            "dd/MM/yyyy HH:mm",
                            { locale: ptBR }
                          )}
                        </span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 flex gap-2">
                <Input
                  placeholder="Adicionar comentario..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  disabled={sendingComment}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleAddComment();
                    }
                  }}
                />
                <Button
                  size="icon"
                  onClick={handleAddComment}
                  disabled={sendingComment || !newComment.trim()}
                >
                  {sendingComment ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
          <DialogFooter className="flex justify-between sm:justify-between">
            <Button
              variant="destructive"
              size="sm"
              className="gap-1"
              onClick={handleDeleteTask}
              disabled={saving || deleting}
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
              Remover
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setEditTask(null)}
                disabled={saving}
              >
                Cancelar
              </Button>
              <Button onClick={handleSaveEdit} disabled={saving || deleting}>
                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Salvar
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
