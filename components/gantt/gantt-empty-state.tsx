"use client";

import { GanttChart } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

export function GanttEmptyState() {
  return (
    <EmptyState
      icon={GanttChart}
      title="Nenhuma tarefa com datas"
      description="Adicione datas de inicio e fim nas tarefas para visualizar o cronograma Gantt."
    />
  );
}
