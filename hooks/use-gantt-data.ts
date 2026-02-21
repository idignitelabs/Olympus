"use client";

import { useState, useEffect, useCallback } from "react";
import type { Task, TaskDependency, Project } from "@/types/database";
import { useBusinessUrl } from "@/hooks/use-business-fetch";

export interface GanttData {
  tasks: Task[];
  dependencies: TaskDependency[];
  projects: Project[];
}

export interface UseGanttDataReturn {
  data: GanttData;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  updateTaskDates: (
    taskId: string,
    startDate: string | null,
    dueDate: string | null
  ) => Promise<boolean>;
  addDependency: (
    predecessorId: string,
    successorId: string,
    type?: string
  ) => Promise<boolean>;
  removeDependency: (depId: string) => Promise<boolean>;
}

const EMPTY_DATA: GanttData = { tasks: [], dependencies: [], projects: [] };

export function useGanttData(projectId?: string): UseGanttDataReturn {
  const [data, setData] = useState<GanttData>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const buildUrl = useBusinessUrl();

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);

    const base = projectId
      ? `/api/gantt/tasks?project_id=${projectId}`
      : "/api/gantt/tasks";

    fetch(buildUrl(base))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setData(res.data);
        } else {
          setError(res.error || "Erro ao carregar dados do Gantt");
        }
      })
      .catch(() => {
        setError("Erro ao carregar dados do Gantt");
      })
      .finally(() => setLoading(false));
  }, [buildUrl, projectId]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateTaskDates = useCallback(
    async (
      taskId: string,
      startDate: string | null,
      dueDate: string | null
    ): Promise<boolean> => {
      // Optimistic update
      setData((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === taskId ? { ...t, start_date: startDate, due_date: dueDate } : t
        ),
      }));

      try {
        const res = await fetch(`/api/gantt/tasks/${taskId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ start_date: startDate, due_date: dueDate }),
        });
        const result = await res.json();
        if (!result.success) {
          fetchData(); // Revert on failure
          return false;
        }
        return true;
      } catch {
        fetchData();
        return false;
      }
    },
    [fetchData]
  );

  const addDependency = useCallback(
    async (
      predecessorId: string,
      successorId: string,
      type: string = "e2s"
    ): Promise<boolean> => {
      try {
        const res = await fetch("/api/task-dependencies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            predecessor_id: predecessorId,
            successor_id: successorId,
            type,
          }),
        });
        const result = await res.json();
        if (result.success) {
          setData((prev) => ({
            ...prev,
            dependencies: [...prev.dependencies, result.data],
          }));
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    []
  );

  const removeDependency = useCallback(
    async (depId: string): Promise<boolean> => {
      // Optimistic
      setData((prev) => ({
        ...prev,
        dependencies: prev.dependencies.filter((d) => d.id !== depId),
      }));

      try {
        const res = await fetch(`/api/task-dependencies/${depId}`, {
          method: "DELETE",
        });
        const result = await res.json();
        if (!result.success) {
          fetchData();
          return false;
        }
        return true;
      } catch {
        fetchData();
        return false;
      }
    },
    [fetchData]
  );

  return { data, loading, error, refetch: fetchData, updateTaskDates, addDependency, removeDependency };
}
