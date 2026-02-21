"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Calendar,
  Clock,
  FolderOpen,
  Sparkles,
  Loader2,
  Pencil,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Meeting, Project } from "@/types/database";

export default function MeetingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);

  // Edit state
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editProjectId, setEditProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!params.id) return;

    fetch(`/api/meetings/${params.id}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setMeeting(res.data);
        } else {
          toast.error("Reuniao nao encontrada.");
          router.push("/meetings");
        }
      })
      .catch(() => {
        toast.error("Erro ao carregar reuniao.");
      })
      .finally(() => setLoading(false));
  }, [params.id, router]);

  // Fetch projects for the edit dialog
  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((res) => {
        if (res.success) setProjects(res.data);
      })
      .catch(() => {});
  }, []);

  const openEditDialog = () => {
    if (!meeting) return;
    setEditTitle(meeting.title);
    setEditDate(meeting.date ? new Date(meeting.date).toISOString().slice(0, 16) : "");
    setEditProjectId(meeting.project_id);
    setShowEditDialog(true);
  };

  const handleSaveEdit = async () => {
    if (!meeting || !editTitle.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/meetings/${meeting.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle.trim(),
          date: editDate || null,
          project_id: editProjectId,
        }),
      });
      const result = await res.json();
      if (result.success) {
        setMeeting(result.data);
        setShowEditDialog(false);
        toast.success("Reuniao atualizada!");
      } else {
        toast.error(result.error || "Erro ao atualizar.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setSaving(false);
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

  const hasTranscription = !!meeting.transcription;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Voltar para reunioes"
          onClick={() => router.push("/meetings")}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold">{meeting.title}</h1>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Editar reuniao"
              onClick={openEditDialog}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {format(new Date(meeting.date), "dd 'de' MMMM 'de' yyyy, HH:mm", {
                locale: ptBR,
              })}
            </span>
            {meeting.duration && (
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {meeting.duration} min
              </span>
            )}
            {meeting.project_id && (
              <span className="flex items-center gap-1">
                <FolderOpen className="h-4 w-4" />
                Projeto vinculado
              </span>
            )}
            <Badge variant={hasTranscription ? "default" : "secondary"}>
              {hasTranscription ? "Transcrita" : "Sem transcricao"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Audio Player */}
      {meeting.audio_url && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Gravacao</CardTitle>
          </CardHeader>
          <CardContent>
            <audio controls className="w-full" preload="metadata">
              <source src={meeting.audio_url} />
              Seu navegador nao suporta o player de audio.
            </audio>
          </CardContent>
        </Card>
      )}

      {/* AI Summary */}
      {meeting.summary && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Resumo da Reuniao
            </CardTitle>
            <CardDescription>Gerado automaticamente via IA</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-muted/50 p-4">
              {meeting.summary.split("\n").map((paragraph, i) => (
                <p key={i} className="mb-3 text-sm leading-relaxed last:mb-0">
                  {paragraph || "\u00A0"}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Transcription */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Transcricao</CardTitle>
              <CardDescription>
                {hasTranscription
                  ? "Texto gerado automaticamente via Whisper"
                  : "Nenhuma transcricao disponivel"}
              </CardDescription>
            </div>
            {hasTranscription && (
              <Button
                onClick={() => router.push(`/meetings/${meeting.id}/review`)}
                className="gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Extrair Tarefas
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {hasTranscription ? (
            <div className="max-h-[600px] overflow-y-auto rounded-lg bg-muted/50 p-4">
              {meeting.transcription!.split("\n").map((paragraph, i) => (
                <p key={i} className="mb-3 text-sm leading-relaxed last:mb-0">
                  {paragraph || "\u00A0"}
                </p>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <p className="text-sm text-muted-foreground">
                Esta reuniao ainda nao foi transcrita.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Reuniao</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-meeting-title">Titulo *</Label>
              <Input
                id="edit-meeting-title"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="edit-meeting-date">Data e Hora</Label>
              <Input
                id="edit-meeting-date"
                type="datetime-local"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="edit-meeting-project">Projeto</Label>
              <Select
                value={editProjectId || "__none__"}
                onValueChange={(v) => setEditProjectId(v === "__none__" ? null : v)}
                disabled={saving}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecionar projeto" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">Nenhum projeto</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)} disabled={saving}>
              Cancelar
            </Button>
            <Button onClick={handleSaveEdit} disabled={saving || !editTitle.trim()}>
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Salvar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
