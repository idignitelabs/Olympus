"use client";

import { useState, useEffect } from "react";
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
import { toast } from "sonner";
import { Plus, FolderOpen, Loader2, Mic, CheckSquare, GanttChart } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useBusinessUrl, useBusinessId } from "@/hooks/use-business-fetch";
import type { Project, Meeting, Task } from "@/types/database";

interface ProjectWithCounts extends Project {
  task_count: number;
  meeting_count: number;
}

export default function ProjectsPage() {
  const buildUrl = useBusinessUrl();
  const businessId = useBusinessId();
  const [projects, setProjects] = useState<ProjectWithCounts[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const fetchProjects = () => {
    setLoading(true);
    Promise.all([
      fetch(buildUrl("/api/projects")).then((r) => r.json()),
      fetch(buildUrl("/api/meetings")).then((r) => r.json()),
      fetch(buildUrl("/api/tasks")).then((r) => r.json()),
    ])
      .then(([projectsRes, meetingsRes, tasksRes]) => {
        if (projectsRes.success) {
          const allMeetings: Meeting[] = meetingsRes.success
            ? meetingsRes.data
            : [];
          const allTasks: Task[] = tasksRes.success ? tasksRes.data : [];

          const enriched: ProjectWithCounts[] = projectsRes.data.map(
            (p: Project) => ({
              ...p,
              task_count: allTasks.filter((t) => t.project_id === p.id).length,
              meeting_count: allMeetings.filter((m) => m.project_id === p.id)
                .length,
            })
          );
          setProjects(enriched);
        }
      })
      .catch(() => toast.error("Erro ao carregar projetos."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async () => {
    if (!newName.trim()) {
      toast.error("Informe o nome do projeto.");
      return;
    }
    setCreating(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName.trim(),
          description: newDescription.trim() || null,
          business_id: businessId,
        }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Projeto criado!");
        setProjects((prev) => [
          { ...result.data, task_count: 0, meeting_count: 0 },
          ...prev,
        ]);
        setShowCreateDialog(false);
        setNewName("");
        setNewDescription("");
      } else {
        toast.error(result.error || "Erro ao criar projeto.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projetos</h1>
          <p className="text-muted-foreground">
            Gerencie seus projetos e equipes
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" asChild>
            <Link href="/projects/gantt">
              <GanttChart className="h-4 w-4" />
              Gantt
            </Link>
          </Button>
          <Button className="gap-2" onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4" />
            Novo Projeto
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5" />
            Seus Projetos
          </CardTitle>
          <CardDescription>
            {projects.length > 0
              ? `${projects.length} projeto(s) cadastrado(s)`
              : "Todos os projetos cadastrados no sistema"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : projects.length === 0 ? (
            <EmptyState
              icon={FolderOpen}
              title="Nenhum projeto encontrado"
              description="Crie seu primeiro projeto para organizar reunioes e tarefas. Projetos ajudam a agrupar reunioes e tarefas relacionadas."
              actionLabel="Novo Projeto"
              actionIcon={Plus}
              onAction={() => setShowCreateDialog(true)}
            />
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-muted/50"
                >
                  <div>
                    <h3 className="font-medium">{project.name}</h3>
                    {project.description && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    )}
                    <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>
                        Criado em{" "}
                        {format(new Date(project.created_at), "dd/MM/yyyy", {
                          locale: ptBR,
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckSquare className="h-3 w-3" />
                        {project.task_count} tarefa(s)
                      </span>
                      <span className="flex items-center gap-1">
                        <Mic className="h-3 w-3" />
                        {project.meeting_count} reuniao(oes)
                      </span>
                    </div>
                  </div>
                  <Badge
                    variant={
                      project.status === "active" ? "default" : "secondary"
                    }
                  >
                    {project.status === "active" ? "Ativo" : "Arquivado"}
                  </Badge>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Project Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Novo Projeto</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="project-name">Nome *</Label>
              <Input
                id="project-name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ex: App Mobile v2"
                disabled={creating}
              />
            </div>
            <div>
              <Label htmlFor="project-description">Descricao</Label>
              <Textarea
                id="project-description"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Descreva o objetivo do projeto..."
                rows={3}
                disabled={creating}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowCreateDialog(false)}
              disabled={creating}
            >
              Cancelar
            </Button>
            <Button onClick={handleCreate} disabled={creating || !newName.trim()}>
              {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Criar Projeto
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
