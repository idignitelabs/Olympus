"use client";

import { useState, type DragEvent } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactCard } from "./ContactCard";
import type { Contact, PipelineStage } from "@/types/database";

interface PipelineBoardProps {
  stages: PipelineStage[];
  contacts: Contact[];
  onContactMove: (contactId: string, stageId: string) => void;
  onContactClick: (contact: Contact) => void;
}

export function PipelineBoard({
  stages,
  contacts,
  onContactMove,
  onContactClick,
}: PipelineBoardProps) {
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  const handleDragStart = (e: DragEvent, contactId: string) => {
    e.dataTransfer.setData("contactId", contactId);
  };

  const handleDragOver = (e: DragEvent, stageId: string) => {
    e.preventDefault();
    setDragOverColumn(stageId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: DragEvent, stageId: string) => {
    e.preventDefault();
    setDragOverColumn(null);
    const contactId = e.dataTransfer.getData("contactId");
    if (contactId) {
      onContactMove(contactId, stageId);
    }
  };

  const getStageContacts = (stageId: string) =>
    contacts.filter((c) => c.stage_id === stageId);

  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${stages.length}, minmax(220px, 1fr))` }}>
      {stages.map((stage) => {
        const stageContacts = getStageContacts(stage.id);
        return (
          <Card
            key={stage.id}
            className={dragOverColumn === stage.id ? "ring-2 ring-primary" : ""}
            onDragOver={(e) => handleDragOver(e, stage.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, stage.id)}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ backgroundColor: stage.color ?? "#6b7280" }}
                />
                {stage.name}
                <Badge variant="secondary" className="ml-auto">
                  {stageContacts.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {stageContacts.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 py-8">
                  <p className="text-xs text-muted-foreground">
                    Arraste contatos aqui
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {stageContacts.map((contact) => (
                    <ContactCard
                      key={contact.id}
                      contact={contact}
                      onDragStart={handleDragStart}
                      onClick={() => onContactClick(contact)}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
