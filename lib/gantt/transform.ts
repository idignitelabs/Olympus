import { addDays, differenceInDays, parseISO, startOfDay } from "date-fns";
import type { Task, TaskDependency, Project, TaskStatus } from "@/types/database";

export interface GanttTask {
  id: string;
  title: string;
  start: Date;
  end: Date;
  progress: number;
  status: TaskStatus;
  priority: string;
  projectId: string | null;
  projectName: string;
  assigneeId: string | null;
  isMilestone: boolean;
  color: string;
}

export interface GanttGroup {
  id: string;
  name: string;
  tasks: GanttTask[];
}

const STATUS_PROGRESS: Record<TaskStatus, number> = {
  done: 100,
  "in-progress": 50,
  todo: 0,
};

const PRIORITY_COLORS: Record<string, string> = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#22c55e",
};

export function transformTasksToGantt(
  tasks: Task[],
  _deps: TaskDependency[],
  projects: Project[]
): GanttTask[] {
  const projectMap = new Map(projects.map((p) => [p.id, p.name]));

  return tasks.map((task) => {
    const start = task.start_date
      ? startOfDay(parseISO(task.start_date))
      : startOfDay(parseISO(task.created_at));

    const end = task.due_date
      ? startOfDay(parseISO(task.due_date))
      : addDays(start, 1);

    // Ensure end >= start
    const adjustedEnd = end >= start ? end : addDays(start, 1);

    return {
      id: task.id,
      title: task.title,
      start,
      end: task.is_milestone ? start : adjustedEnd,
      progress: STATUS_PROGRESS[task.status] ?? 0,
      status: task.status,
      priority: task.priority,
      projectId: task.project_id,
      projectName: task.project_id
        ? projectMap.get(task.project_id) ?? "Sem Projeto"
        : "Sem Projeto",
      assigneeId: task.assignee_id,
      isMilestone: task.is_milestone,
      color: PRIORITY_COLORS[task.priority] ?? "#6b7280",
    };
  });
}

export function groupTasksByProject(tasks: GanttTask[]): GanttGroup[] {
  const groups = new Map<string, GanttGroup>();

  for (const task of tasks) {
    const key = task.projectId ?? "__none__";
    if (!groups.has(key)) {
      groups.set(key, { id: key, name: task.projectName, tasks: [] });
    }
    groups.get(key)!.tasks.push(task);
  }

  return Array.from(groups.values());
}

export function getGanttDateRange(tasks: GanttTask[]): {
  minDate: Date;
  maxDate: Date;
  totalDays: number;
} {
  if (tasks.length === 0) {
    const today = startOfDay(new Date());
    return { minDate: today, maxDate: addDays(today, 30), totalDays: 30 };
  }

  let minDate = tasks[0].start;
  let maxDate = tasks[0].end;

  for (const task of tasks) {
    if (task.start < minDate) minDate = task.start;
    if (task.end > maxDate) maxDate = task.end;
  }

  // Add padding
  minDate = addDays(minDate, -2);
  maxDate = addDays(maxDate, 5);

  const totalDays = differenceInDays(maxDate, minDate) + 1;
  return { minDate, maxDate, totalDays: Math.max(totalDays, 7) };
}

export function ganttUpdateToTaskUpdate(
  startDate: Date,
  endDate: Date
): { start_date: string; due_date: string } {
  return {
    start_date: startDate.toISOString().split("T")[0],
    due_date: endDate.toISOString().split("T")[0],
  };
}
