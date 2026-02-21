"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  ArrowLeft,
  Trash2,
  Loader2,
  Pencil,
  Mail,
  Phone,
  Instagram,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { ContactFormDialog } from "@/components/crm/ContactFormDialog";
import { InteractionTimeline } from "@/components/crm/InteractionTimeline";
import type {
  Contact,
  PipelineStage,
  Interaction,
  InteractionType,
} from "@/types/database";

const ORIGIN_LABELS: Record<string, string> = {
  manual: "Manual",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  indicacao: "Indicacao",
  evento: "Evento",
  site: "Site",
  outro: "Outro",
};

export default function ContactDetailPage() {
  const router = useRouter();
  const params = useParams();
  const contactId = params.id as string;

  const [contact, setContact] = useState<Contact | null>(null);
  const [stages, setStages] = useState<PipelineStage[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingInteractions, setLoadingInteractions] = useState(true);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchContact = useCallback(async () => {
    try {
      const res = await fetch(`/api/contacts/${contactId}`);
      const data = await res.json();
      if (data.success) {
        setContact(data.data);
      } else {
        toast.error("Contato nao encontrado.");
        router.push("/crm");
      }
    } catch {
      toast.error("Erro ao carregar contato.");
    } finally {
      setLoading(false);
    }
  }, [contactId, router]);

  const fetchStages = useCallback(async () => {
    try {
      const res = await fetch("/api/pipelines");
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setStages(data.data[0].pipeline_stages ?? []);
      }
    } catch {
      // silent
    }
  }, []);

  const fetchInteractions = useCallback(async () => {
    setLoadingInteractions(true);
    try {
      const res = await fetch(`/api/interactions?contactId=${contactId}`);
      const data = await res.json();
      if (data.success) {
        setInteractions(data.data);
      }
    } catch {
      toast.error("Erro ao carregar interacoes.");
    } finally {
      setLoadingInteractions(false);
    }
  }, [contactId]);

  useEffect(() => {
    fetchContact();
    fetchStages();
    fetchInteractions();
  }, [fetchContact, fetchStages, fetchInteractions]);

  const handleStageChange = async (stageId: string) => {
    const newStageId = stageId === "__none__" ? null : stageId;
    setContact((prev) => (prev ? { ...prev, stage_id: newStageId } : prev));

    try {
      const res = await fetch(`/api/contacts/${contactId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage_id: newStageId }),
      });
      const result = await res.json();
      if (result.success) {
        setContact(result.data);
      } else {
        toast.error("Erro ao atualizar estagio.");
        fetchContact();
      }
    } catch {
      toast.error("Erro de conexao.");
      fetchContact();
    }
  };

  const handleEditSubmit = async (data: Record<string, unknown>) => {
    const res = await fetch(`/api/contacts/${contactId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (result.success) {
      toast.success("Contato atualizado!");
      setContact(result.data);
    } else {
      toast.error(result.error || "Erro ao atualizar.");
      throw new Error(result.error);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/contacts/${contactId}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Contato removido.");
        router.push("/crm");
      } else {
        toast.error(result.error || "Erro ao remover.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeleting(false);
    }
  };

  const handleAddInteraction = async (
    type: InteractionType,
    content: string
  ) => {
    const res = await fetch("/api/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contact_id: contactId,
        type,
        content,
      }),
    });
    const result = await res.json();
    if (result.success) {
      setInteractions((prev) => [result.data, ...prev]);
      toast.success("Interacao adicionada!");
    } else {
      toast.error(result.error || "Erro ao adicionar interacao.");
      throw new Error(result.error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!contact) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          className="gap-2"
          onClick={() => router.push("/crm")}
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Button>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setShowEditDialog(true)}
          >
            <Pencil className="h-4 w-4" />
            Editar
          </Button>
          <Button
            variant="destructive"
            className="gap-2"
            onClick={() => setShowDeleteDialog(true)}
          >
            <Trash2 className="h-4 w-4" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Contact Info */}
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>{contact.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contact.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{contact.phone}</span>
              </div>
            )}
            {contact.instagram && (
              <div className="flex items-center gap-2 text-sm">
                <Instagram className="h-4 w-4 text-muted-foreground" />
                <span>{contact.instagram}</span>
              </div>
            )}

            <Separator />

            <div>
              <span className="text-xs font-medium text-muted-foreground">
                Origem
              </span>
              <div className="mt-1">
                <Badge variant="outline">
                  {ORIGIN_LABELS[contact.origin] ?? contact.origin}
                </Badge>
              </div>
            </div>

            <div>
              <span className="text-xs font-medium text-muted-foreground">
                Estagio do Pipeline
              </span>
              <div className="mt-1">
                <Select
                  value={contact.stage_id ?? "__none__"}
                  onValueChange={handleStageChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecionar estagio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__none__">Nenhum</SelectItem>
                    {stages.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: s.color ?? "#6b7280",
                            }}
                          />
                          {s.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(contact.tags ?? []).length > 0 && (
              <div>
                <span className="text-xs font-medium text-muted-foreground">
                  Tags
                </span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {contact.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {contact.notes && (
              <div>
                <span className="text-xs font-medium text-muted-foreground">
                  Notas
                </span>
                <p className="mt-1 text-sm whitespace-pre-wrap">
                  {contact.notes}
                </p>
              </div>
            )}

            <Separator />

            <div className="text-xs text-muted-foreground">
              Criado em{" "}
              {format(new Date(contact.created_at), "dd/MM/yyyy HH:mm", {
                locale: ptBR,
              })}
            </div>
          </CardContent>
        </Card>

        {/* Interactions */}
        <Card className="md:col-span-2">
          <CardContent className="pt-6">
            <InteractionTimeline
              interactions={interactions}
              loading={loadingInteractions}
              onAdd={handleAddInteraction}
            />
          </CardContent>
        </Card>
      </div>

      <ContactFormDialog
        open={showEditDialog}
        onOpenChange={setShowEditDialog}
        contact={contact}
        stages={stages}
        onSubmit={handleEditSubmit}
      />

      {/* Delete confirmation */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir Contato</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Tem certeza que deseja excluir <strong>{contact.name}</strong>?
            Esta acao nao pode ser desfeita.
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
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
