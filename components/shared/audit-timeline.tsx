"use client";

import { useState, useEffect } from "react";
import { Clock, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface AuditEvent {
  id: string;
  action: string;
  changes_json: Record<string, unknown> | null;
  user_name: string | null;
  created_at: string;
}

const ACTION_LABELS: Record<string, string> = {
  create: "criou",
  update: "atualizou",
  delete: "excluiu",
  move: "moveu",
  stage_change: "mudou estagio",
};

export function AuditTimeline({
  entityType,
  entityId,
}: {
  entityType: string;
  entityId: string;
}) {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/audit/${entityType}/${entityId}?limit=20`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) setEvents(res.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [entityType, entityId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-4">
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        Nenhum historico de alteracoes.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {events.map((event) => {
        const actionLabel = ACTION_LABELS[event.action] || event.action;
        const userName = event.user_name || "Sistema";
        const time = format(new Date(event.created_at), "dd/MM HH:mm", { locale: ptBR });

        // Build change description
        let changeDesc = "";
        if (event.changes_json) {
          const changes = event.changes_json;
          if (changes.status) changeDesc = `para "${changes.status}"`;
          else if (changes.stage) changeDesc = `para "${changes.stage}"`;
          else if (changes.priority) changeDesc = `prioridade para "${changes.priority}"`;
        }

        return (
          <div key={event.id} className="flex gap-3 text-sm">
            <Clock className="h-4 w-4 shrink-0 mt-0.5 text-muted-foreground" />
            <div>
              <span className="font-medium">{userName}</span>{" "}
              <span className="text-muted-foreground">{actionLabel}</span>
              {changeDesc && <span className="text-muted-foreground"> {changeDesc}</span>}
              <span className="ml-2 text-xs text-muted-foreground">{time}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
