"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import {
  ArrowLeft,
  Sparkles,
  Check,
  X,
  Pencil,
  Loader2,
  Lightbulb,
  MessageSquare,
} from "lucide-react";
import type { Meeting } from "@/types/database";
import type {
  AIExtractionResult,
  ExtractedTask,
  ExtractedDecision,
} from "@/types/models";

type TaskState = "pending" | "approved" | "rejected";

interface ReviewableTask extends ExtractedTask {
  state: TaskState;
  edited: boolean;
}

function PriorityBadge({ priority }: { priority: string }) {
  const variants: Record<string, "destructive" | "default" | "secondary"> = {
    high: "destructive",
    medium: "default",
    low: "secondary",
  };
  const labels: Record<string, string> = {
    high: "Alta",
    medium: "Media",
    low: "Baixa",
  };
  return <Badge variant={variants[priority] ?? "secondary"}>{labels[priority] ?? priority}</Badge>;
}

function TypeBadge({ type }: { type: string }) {
  return (
    <Badge variant="outline" className="text-xs">
      {type === "explicit" ? "Explicita" : "Implicita"}
    </Badge>
  );
}

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [extraction, setExtraction] = useState<AIExtractionResult | null>(null);
  const [tasks, setTasks] = useState<ReviewableTask[]>([]);
  const [extracting, setExtracting] = useState(false);
  const [creating, setCreating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Fetch meeting
  useEffect(() => {
    if (!params.id) return;
    fetch(`/api/meetings/${params.id}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setMeeting(res.data);
        else {
          toast.error("Reuniao nao encontrada.");
          router.push("/meetings");
        }
      })
      .catch(() => toast.error("Erro ao carregar reuniao."))
      .finally(() => setLoading(false));
  }, [params.id, router]);

  const handleExtract = async () => {
    if (!params.id) return;
    setExtracting(true);

    try {
      const res = await fetch("/api/extract-tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ meetingId: params.id }),
      });
      const result = await res.json();

      if (!result.success) {
        toast.error(result.error || "Erro na extracao.");
        return;
      }

      setExtraction(result.data);
      setTasks(
        result.data.tasks.map((t: ExtractedTask) => ({
          ...t,
          state: "pending" as TaskState,
          edited: false,
        }))
      );
      toast.success(
        `${result.data.tasks.length} tarefa(s) extraida(s)!`
      );
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setExtracting(false);
    }
  };

  const updateTask = (index: number, updates: Partial<ReviewableTask>) => {
    setTasks((prev) =>
      prev.map((t, i) =>
        i === index ? { ...t, ...updates, edited: true } : t
      )
    );
  };

  const approvedTasks = tasks.filter((t) => t.state === "approved");
  const rejectedTasks = tasks.filter((t) => t.state === "rejected");
  const pendingTasks = tasks.filter((t) => t.state === "pending");

  const handleCreateTasks = async () => {
    if (approvedTasks.length === 0) {
      toast.error("Aprove pelo menos uma tarefa.");
      return;
    }

    setCreating(true);
    try {
      const res = await fetch("/api/tasks/bulk-create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meetingId: params.id,
          tasks: approvedTasks.map((t) => ({
            title: t.title,
            description: t.description,
            priority: t.priority,
            due_date: t.due_date,
          })),
        }),
      });
      const result = await res.json();

      if (!result.success) {
        toast.error(result.error || "Erro ao criar tarefas.");
        return;
      }

      toast.success(`${result.data.length} tarefa(s) criada(s)!`);
      router.push("/tasks");
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!meeting) return null;

  // Not yet extracted
  if (!extraction) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Voltar para detalhes da reuniao"
            onClick={() => router.push(`/meetings/${params.id}`)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Extrair Tarefas</h1>
            <p className="text-muted-foreground">{meeting.title}</p>
          </div>
        </div>

        <Card>
          <CardHeader className="text-center">
            <Sparkles className="mx-auto mb-2 h-12 w-12 text-primary" />
            <CardTitle>Pronto para extrair tarefas</CardTitle>
            <CardDescription>
              A IA vai analisar a transcricao e identificar tarefas, decisoes e
              proximos passos automaticamente.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button
              size="lg"
              onClick={handleExtract}
              disabled={extracting}
              className="gap-2"
            >
              {extracting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analisando transcricao...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Extrair Tarefas com IA
                </>
              )}
            </Button>
          </CardContent>
          {extracting && (
            <p className="pb-6 text-center text-xs text-muted-foreground">
              Isso pode levar 10-30 segundos...
            </p>
          )}
        </Card>
      </div>
    );
  }

  // Show review UI
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Voltar para detalhes da reuniao"
            onClick={() => router.push(`/meetings/${params.id}`)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Revisar Tarefas Extraidas</h1>
            <p className="text-muted-foreground">{meeting.title}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Button
            size="sm"
            variant="outline"
            className="gap-1"
            onClick={() =>
              setTasks((prev) =>
                prev.map((t) => ({ ...t, state: "approved" as TaskState }))
              )
            }
          >
            <Check className="h-3 w-3" />
            Aprovar Todas
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-1"
            onClick={() =>
              setTasks((prev) =>
                prev.map((t) => ({ ...t, state: "rejected" as TaskState }))
              )
            }
          >
            <X className="h-3 w-3" />
            Rejeitar Todas
          </Button>
          <Badge variant="default">{approvedTasks.length} aprovada(s)</Badge>
          <Badge variant="destructive">{rejectedTasks.length} rejeitada(s)</Badge>
          <Badge variant="secondary">{pendingTasks.length} pendente(s)</Badge>
        </div>
      </div>

      {/* Split layout */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: Transcription */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Transcricao</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-2 pr-4 text-sm leading-relaxed">
                {meeting.transcription?.split("\n").map((p, i) => (
                  <p key={i} className="text-muted-foreground">
                    {p || "\u00A0"}
                  </p>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right: Tasks */}
        <div className="space-y-4 lg:col-span-3">
          <ScrollArea className="h-[660px]">
            <div className="space-y-3 pr-4">
              {tasks.map((task, index) => (
                <Card
                  key={index}
                  className={
                    task.state === "approved"
                      ? "border-green-300 bg-green-50"
                      : task.state === "rejected"
                        ? "border-red-200 bg-red-50 opacity-60"
                        : ""
                  }
                >
                  <CardContent className="pt-4">
                    {editingIndex === index ? (
                      /* Edit mode */
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor={`task-title-${index}`} className="text-xs">Titulo</Label>
                          <Input
                            id={`task-title-${index}`}
                            value={task.title}
                            onChange={(e) =>
                              updateTask(index, { title: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <Label htmlFor={`task-desc-${index}`} className="text-xs">Descricao</Label>
                          <Textarea
                            id={`task-desc-${index}`}
                            value={task.description}
                            onChange={(e) =>
                              updateTask(index, {
                                description: e.target.value,
                              })
                            }
                            rows={2}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <Label htmlFor={`task-priority-${index}`} className="text-xs">Prioridade</Label>
                            <Select
                              value={task.priority}
                              onValueChange={(v) =>
                                updateTask(index, {
                                  priority: v as "low" | "medium" | "high",
                                })
                              }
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
                            <Label htmlFor={`task-due-${index}`} className="text-xs">Prazo</Label>
                            <Input
                              id={`task-due-${index}`}
                              type="date"
                              value={task.due_date ?? ""}
                              onChange={(e) =>
                                updateTask(index, {
                                  due_date: e.target.value || null,
                                })
                              }
                            />
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => setEditingIndex(null)}
                        >
                          Salvar
                        </Button>
                      </div>
                    ) : (
                      /* View mode */
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{task.title}</h3>
                              <PriorityBadge priority={task.priority} />
                              <TypeBadge type={task.type} />
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {task.description}
                            </p>
                            {task.source_quote && (
                              <p className="mt-2 border-l-2 border-primary/30 pl-2 text-xs italic text-muted-foreground">
                                &ldquo;{task.source_quote}&rdquo;
                              </p>
                            )}
                            <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
                              {task.assignee && (
                                <span>Responsavel: {task.assignee}</span>
                              )}
                              {task.due_date && (
                                <span>Prazo: {task.due_date}</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-3 flex gap-2">
                          <Button
                            size="sm"
                            variant={
                              task.state === "approved" ? "default" : "outline"
                            }
                            onClick={() =>
                              updateTask(index, {
                                state:
                                  task.state === "approved"
                                    ? "pending"
                                    : "approved",
                              })
                            }
                            className="gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Aprovar
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingIndex(index)}
                            className="gap-1"
                          >
                            <Pencil className="h-3 w-3" />
                            Editar
                          </Button>
                          <Button
                            size="sm"
                            variant={
                              task.state === "rejected"
                                ? "destructive"
                                : "ghost"
                            }
                            onClick={() =>
                              updateTask(index, {
                                state:
                                  task.state === "rejected"
                                    ? "pending"
                                    : "rejected",
                              })
                            }
                            className="gap-1"
                          >
                            <X className="h-3 w-3" />
                            Rejeitar
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Decisions */}
      {extraction.decisions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4" />
              Decisoes Identificadas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {extraction.decisions.map((d: ExtractedDecision, i: number) => (
                <div key={i} className="rounded-lg border p-3">
                  <p className="font-medium">{d.decision}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {d.context}
                  </p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    Impacto: {d.impact}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Next Steps */}
      {extraction.next_steps.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MessageSquare className="h-4 w-4" />
              Proximos Passos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {extraction.next_steps.map((step: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {step}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Footer */}
      <div className="sticky bottom-0 flex items-center justify-between rounded-lg border bg-card p-4 shadow-sm">
        <div className="text-sm text-muted-foreground">
          {approvedTasks.length} de {tasks.length} tarefa(s) aprovada(s)
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/meetings/${params.id}`)}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleCreateTasks}
            disabled={creating || approvedTasks.length === 0}
            className="gap-2"
          >
            {creating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Check className="h-4 w-4" />
            )}
            Criar {approvedTasks.length} Tarefa(s)
          </Button>
        </div>
      </div>
    </div>
  );
}
