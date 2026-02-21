"use client";

import { Loader2 } from "lucide-react";
import { GanttChartView } from "./gantt-chart";
import { useGanttData } from "@/hooks/use-gantt-data";

interface ProjectGanttTabProps {
  projectId: string;
}

export function ProjectGanttTab({ projectId }: ProjectGanttTabProps) {
  const { data, loading, error, updateTaskDates, addDependency, removeDependency } =
    useGanttData(projectId);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        {error}
      </div>
    );
  }

  return (
    <GanttChartView
      tasks={data.tasks}
      dependencies={data.dependencies}
      projects={data.projects}
      onTaskUpdate={async (taskId, startDate, dueDate) => {
        return updateTaskDates(taskId, startDate, dueDate);
      }}
      onDependencyAdd={addDependency}
      onDependencyRemove={removeDependency}
      showGroupToggle={false}
    />
  );
}
