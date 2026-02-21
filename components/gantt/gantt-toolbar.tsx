"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ZoomIn, ZoomOut, Layers } from "lucide-react";
import type { TeamMember } from "@/types/database";

export type ZoomLevel = "day" | "week" | "month";

interface GanttToolbarProps {
  zoom: ZoomLevel;
  onZoomChange: (zoom: ZoomLevel) => void;
  filterStatus: string;
  onFilterStatusChange: (status: string) => void;
  filterAssignee: string;
  onFilterAssigneeChange: (assignee: string) => void;
  groupByProject: boolean;
  onGroupByProjectChange: (v: boolean) => void;
  showGroupToggle: boolean;
  members: TeamMember[];
}

export function GanttToolbar({
  zoom,
  onZoomChange,
  filterStatus,
  onFilterStatusChange,
  filterAssignee,
  onFilterAssigneeChange,
  groupByProject,
  onGroupByProjectChange,
  showGroupToggle,
  members,
}: GanttToolbarProps) {
  const zoomOptions: { value: ZoomLevel; label: string }[] = [
    { value: "day", label: "Dia" },
    { value: "week", label: "Semana" },
    { value: "month", label: "Mes" },
  ];

  const zoomIn = () => {
    if (zoom === "month") onZoomChange("week");
    else if (zoom === "week") onZoomChange("day");
  };

  const zoomOut = () => {
    if (zoom === "day") onZoomChange("week");
    else if (zoom === "week") onZoomChange("month");
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-card p-3">
      {/* Zoom controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={zoomIn}
          disabled={zoom === "day"}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Select value={zoom} onValueChange={(v) => onZoomChange(v as ZoomLevel)}>
          <SelectTrigger className="h-8 w-[100px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {zoomOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={zoomOut}
          disabled={zoom === "month"}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
      </div>

      {/* Status filter */}
      <Select value={filterStatus} onValueChange={onFilterStatusChange}>
        <SelectTrigger className="h-8 w-[140px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos Status</SelectItem>
          <SelectItem value="todo">A Fazer</SelectItem>
          <SelectItem value="in-progress">Em Progresso</SelectItem>
          <SelectItem value="done">Concluido</SelectItem>
        </SelectContent>
      </Select>

      {/* Assignee filter */}
      <Select value={filterAssignee} onValueChange={onFilterAssigneeChange}>
        <SelectTrigger className="h-8 w-[160px]">
          <SelectValue placeholder="Responsavel" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="__none__">Nao atribuido</SelectItem>
          {members.map((m) => (
            <SelectItem key={m.id} value={m.id}>
              {m.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Group by project toggle */}
      {showGroupToggle && (
        <Button
          variant={groupByProject ? "default" : "outline"}
          size="sm"
          className="h-8 gap-1"
          onClick={() => onGroupByProjectChange(!groupByProject)}
        >
          <Layers className="h-4 w-4" />
          Por Projeto
        </Button>
      )}
    </div>
  );
}
