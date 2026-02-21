"use client";

import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GanttChartView } from "@/components/gantt/gantt-chart";
import { useGanttData } from "@/hooks/use-gantt-data";
import Link from "next/link";

export default function GanttGlobalPage() {
  const { data, loading, error, updateTaskDates, addDependency, removeDependency } =
    useGanttData();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/projects">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Gantt - Todos os Projetos</h1>
          <p className="text-muted-foreground">
            Visualize o cronograma de todas as tarefas
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="py-12 text-center text-sm text-muted-foreground">
          {error}
        </div>
      ) : (
        <GanttChartView
          tasks={data.tasks}
          dependencies={data.dependencies}
          projects={data.projects}
          onTaskUpdate={async (taskId, startDate, dueDate) => {
            return updateTaskDates(taskId, startDate, dueDate);
          }}
          onDependencyAdd={addDependency}
          onDependencyRemove={removeDependency}
          showGroupToggle={true}
        />
      )}
    </div>
  );
}
