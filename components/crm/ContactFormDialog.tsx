"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Loader2 } from "lucide-react";
import type { Contact, ContactOrigin, PipelineStage } from "@/types/database";

const ORIGIN_OPTIONS: { value: ContactOrigin; label: string }[] = [
  { value: "manual", label: "Manual" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "instagram", label: "Instagram" },
  { value: "indicacao", label: "Indicacao" },
  { value: "evento", label: "Evento" },
  { value: "site", label: "Site" },
  { value: "outro", label: "Outro" },
];

interface ContactFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contact?: Contact | null;
  stages: PipelineStage[];
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
}

export function ContactFormDialog({
  open,
  onOpenChange,
  contact,
  stages,
  onSubmit,
}: ContactFormDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [instagram, setInstagram] = useState("");
  const [origin, setOrigin] = useState<ContactOrigin>("manual");
  const [tags, setTags] = useState("");
  const [notes, setNotes] = useState("");
  const [stageId, setStageId] = useState<string>("__none__");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      if (contact) {
        setName(contact.name);
        setEmail(contact.email ?? "");
        setPhone(contact.phone ?? "");
        setInstagram(contact.instagram ?? "");
        setOrigin(contact.origin);
        setTags((contact.tags ?? []).join(", "));
        setNotes(contact.notes ?? "");
        setStageId(contact.stage_id ?? "__none__");
      } else {
        setName("");
        setEmail("");
        setPhone("");
        setInstagram("");
        setOrigin("manual");
        setTags("");
        setNotes("");
        setStageId(stages[0]?.id ?? "__none__");
      }
    }
  }, [open, contact, stages]);

  const handleSubmit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      const tagList = tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      await onSubmit({
        name: name.trim(),
        email: email.trim() || null,
        phone: phone.trim() || null,
        instagram: instagram.trim() || null,
        origin,
        tags: tagList,
        notes: notes.trim() || null,
        stage_id: stageId === "__none__" ? null : stageId,
      });
      onOpenChange(false);
    } finally {
      setLoading(false);
    }
  };

  const isEdit = !!contact;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar Contato" : "Novo Contato"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="contact-name">Nome *</Label>
            <Input
              id="contact-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do contato"
              disabled={loading}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@exemplo.com"
                disabled={loading}
              />
            </div>
            <div>
              <Label htmlFor="contact-phone">Telefone</Label>
              <Input
                id="contact-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 99999-9999"
                disabled={loading}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="contact-instagram">Instagram</Label>
              <Input
                id="contact-instagram"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="@usuario"
                disabled={loading}
              />
            </div>
            <div>
              <Label htmlFor="contact-origin">Origem</Label>
              <Select
                value={origin}
                onValueChange={(v) => setOrigin(v as ContactOrigin)}
                disabled={loading}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORIGIN_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div>
            <Label htmlFor="contact-stage">Estagio do Pipeline</Label>
            <Select
              value={stageId}
              onValueChange={setStageId}
              disabled={loading}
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
                        style={{ backgroundColor: s.color ?? "#6b7280" }}
                      />
                      {s.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="contact-tags">Tags (separadas por virgula)</Label>
            <Input
              id="contact-tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="lead, premium, parceiro"
              disabled={loading}
            />
          </div>
          <div>
            <Label htmlFor="contact-notes">Notas</Label>
            <Textarea
              id="contact-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observacoes sobre o contato..."
              rows={3}
              disabled={loading}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !name.trim()}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEdit ? "Salvar" : "Criar Contato"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
