"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Mail,
  Phone,
  MessageCircle,
  Instagram,
  Users,
  StickyNote,
  Send,
  Loader2,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Interaction, InteractionType } from "@/types/database";

const TYPE_CONFIG: Record<
  InteractionType,
  { label: string; icon: React.ElementType; color: string }
> = {
  email: { label: "Email", icon: Mail, color: "text-blue-500" },
  phone: { label: "Telefone", icon: Phone, color: "text-green-500" },
  whatsapp: { label: "WhatsApp", icon: MessageCircle, color: "text-emerald-500" },
  instagram: { label: "Instagram", icon: Instagram, color: "text-pink-500" },
  meeting: { label: "Reuniao", icon: Users, color: "text-purple-500" },
  note: { label: "Nota", icon: StickyNote, color: "text-yellow-500" },
};

interface InteractionTimelineProps {
  interactions: Interaction[];
  loading: boolean;
  onAdd: (type: InteractionType, content: string) => Promise<void>;
}

export function InteractionTimeline({
  interactions,
  loading,
  onAdd,
}: InteractionTimelineProps) {
  const [type, setType] = useState<InteractionType>("note");
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setSending(true);
    try {
      await onAdd(type, content.trim());
      setContent("");
      setType("note");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4">
      <Label className="flex items-center gap-2">
        <MessageCircle className="h-4 w-4" />
        Interacoes
        <Badge variant="secondary">{interactions.length}</Badge>
      </Label>

      {/* New interaction form */}
      <div className="rounded-lg border bg-muted/50 p-3 space-y-3">
        <div className="flex gap-2">
          <Select
            value={type}
            onValueChange={(v) => setType(v as InteractionType)}
            disabled={sending}
          >
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(TYPE_CONFIG).map(([key, cfg]) => {
                const Icon = cfg.icon;
                return (
                  <SelectItem key={key} value={key}>
                    <div className="flex items-center gap-2">
                      <Icon className={`h-3.5 w-3.5 ${cfg.color}`} />
                      {cfg.label}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          <Button
            size="icon"
            onClick={handleSubmit}
            disabled={sending || !content.trim()}
          >
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Descreva a interacao..."
          rows={2}
          disabled={sending}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
      </div>

      {/* Timeline */}
      {loading ? (
        <div className="flex items-center justify-center py-6">
          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        </div>
      ) : interactions.length === 0 ? (
        <p className="py-4 text-center text-xs text-muted-foreground">
          Nenhuma interacao registrada.
        </p>
      ) : (
        <div className="space-y-3">
          {interactions.map((interaction) => {
            const cfg = TYPE_CONFIG[interaction.type] ?? TYPE_CONFIG.note;
            const Icon = cfg.icon;
            return (
              <div
                key={interaction.id}
                className="flex gap-3 rounded-lg border p-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className={`h-4 w-4 ${cfg.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {cfg.label}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {format(
                        new Date(interaction.created_at),
                        "dd/MM/yyyy HH:mm",
                        { locale: ptBR }
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-sm whitespace-pre-wrap">
                    {interaction.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
