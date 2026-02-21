"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search, X } from "lucide-react";
import type { ContactOrigin, PipelineStage } from "@/types/database";

const ORIGIN_OPTIONS: { value: ContactOrigin; label: string }[] = [
  { value: "manual", label: "Manual" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "instagram", label: "Instagram" },
  { value: "indicacao", label: "Indicacao" },
  { value: "evento", label: "Evento" },
  { value: "site", label: "Site" },
  { value: "outro", label: "Outro" },
];

interface ContactFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  origin: string;
  onOriginChange: (value: string) => void;
  stage: string;
  onStageChange: (value: string) => void;
  stages: PipelineStage[];
  onClear: () => void;
}

export function ContactFilters({
  search,
  onSearchChange,
  origin,
  onOriginChange,
  stage,
  onStageChange,
  stages,
  onClear,
}: ContactFiltersProps) {
  const activeCount =
    (search.trim() ? 1 : 0) +
    (origin !== "all" ? 1 : 0) +
    (stage !== "all" ? 1 : 0);

  return (
    <Card>
      <CardContent className="flex flex-wrap items-center gap-3 py-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou email..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={origin} onValueChange={onOriginChange}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Origem" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas origens</SelectItem>
            {ORIGIN_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={stage} onValueChange={onStageChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Estagio" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos estagios</SelectItem>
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
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            onClick={onClear}
          >
            <X className="h-4 w-4" />
            Limpar filtros
            <Badge variant="secondary" className="ml-1">
              {activeCount}
            </Badge>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
