"use client";

import { useState, useEffect, useCallback } from "react";
import type { Project } from "@/types/database";
import { useBusinessUrl } from "@/hooks/use-business-fetch";

export interface UseProjectsReturn {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProjects(): UseProjectsReturn {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const buildUrl = useBusinessUrl();

  const fetchProjects = useCallback(() => {
    setLoading(true);
    setError(null);

    fetch(buildUrl("/api/projects"))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setProjects(res.data);
        } else {
          setError(res.error || "Erro ao carregar projetos");
        }
      })
      .catch(() => {
        setError("Erro ao carregar projetos");
      })
      .finally(() => setLoading(false));
  }, [buildUrl]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return { projects, setProjects, loading, error, refetch: fetchProjects };
}
