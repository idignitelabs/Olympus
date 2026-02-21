"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, GitBranch, Globe } from "lucide-react";
import type { Contact, PipelineStage } from "@/types/database";

const ORIGIN_LABELS: Record<string, string> = {
  manual: "Manual",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  indicacao: "Indicacao",
  evento: "Evento",
  site: "Site",
  outro: "Outro",
};

interface CrmDashboardProps {
  contacts: Contact[];
  stages: PipelineStage[];
}

export function CrmDashboard({ contacts, stages }: CrmDashboardProps) {
  const totalContacts = contacts.length;

  // Contacts per stage
  const perStage = stages.map((s) => ({
    name: s.name,
    color: s.color ?? "#6b7280",
    count: contacts.filter((c) => c.stage_id === s.id).length,
  }));

  // Contacts per origin
  const originCounts: Record<string, number> = {};
  for (const c of contacts) {
    originCounts[c.origin] = (originCounts[c.origin] ?? 0) + 1;
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Contatos</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalContacts}</div>
          <p className="text-xs text-muted-foreground">
            {totalContacts === 0
              ? "Nenhum contato cadastrado"
              : `${totalContacts} contato(s) no CRM`}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Por Estagio</CardTitle>
          <GitBranch className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {perStage.length === 0 ? (
            <p className="text-xs text-muted-foreground">Nenhum estagio</p>
          ) : (
            <div className="space-y-2">
              {perStage.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="text-xs">{s.name}</span>
                  </div>
                  <span className="text-xs font-medium">{s.count}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Por Origem</CardTitle>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {Object.keys(originCounts).length === 0 ? (
            <p className="text-xs text-muted-foreground">Nenhum contato</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(originCounts)
                .sort(([, a], [, b]) => b - a)
                .map(([origin, count]) => (
                  <div key={origin} className="flex items-center justify-between">
                    <span className="text-xs">
                      {ORIGIN_LABELS[origin] ?? origin}
                    </span>
                    <span className="text-xs font-medium">{count}</span>
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
