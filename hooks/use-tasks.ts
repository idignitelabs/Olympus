"use client";

import { useState, useEffect, useCallback } from "react";
import type { Task, TaskStatus, TaskPriority } from "@/types/database";
import { useBusinessUrl } from "@/hooks/use-business-fetch";

export interface UseTasksFilters {
  projectId?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
}

export interface UseTasksReturn {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useTasks(filters?: UseTasksFilters): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const buildUrl = useBusinessUrl();

  const fetchTasks = useCallback(() => {
    setLoading(true);
    setError(null);

    fetch(buildUrl("/api/tasks"))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          let data: Task[] = res.data;

          // Apply client-side filters
          if (filters?.projectId) {
            data = data.filter((t) => t.project_id === filters.projectId);
          }
          if (filters?.status) {
            data = data.filter((t) => t.status === filters.status);
          }
          if (filters?.priority) {
            data = data.filter((t) => t.priority === filters.priority);
          }

          setTasks(data);
        } else {
          setError(res.error || "Erro ao carregar tarefas");
        }
      })
      .catch(() => {
        setError("Erro ao carregar tarefas");
      })
      .finally(() => setLoading(false));
  }, [buildUrl, filters?.projectId, filters?.status, filters?.priority]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return { tasks, setTasks, loading, error, refetch: fetchTasks };
}
