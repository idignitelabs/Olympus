"use client";

import type { DragEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { GripVertical } from "lucide-react";
import type { Contact } from "@/types/database";

const ORIGIN_LABELS: Record<string, string> = {
  manual: "Manual",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  indicacao: "Indicacao",
  evento: "Evento",
  site: "Site",
  outro: "Outro",
};

interface ContactCardProps {
  contact: Contact;
  onDragStart: (e: DragEvent, contactId: string) => void;
  onClick: () => void;
}

export function ContactCard({
  contact,
  onDragStart,
  onClick,
}: ContactCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, contact.id)}
      onClick={onClick}
      className="cursor-pointer rounded-lg border bg-card p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing"
    >
      <div className="flex items-start gap-2">
        <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40 hidden md:block" />
        <div className="flex-1 min-w-0">
          <h4 className="truncate text-sm font-medium">{contact.name}</h4>
          {contact.email && (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {contact.email}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1">
            <Badge variant="outline" className="text-xs">
              {ORIGIN_LABELS[contact.origin] ?? contact.origin}
            </Badge>
            {(contact.tags ?? []).slice(0, 2).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
            {(contact.tags ?? []).length > 2 && (
              <Badge variant="secondary" className="text-xs">
                +{contact.tags.length - 2}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
