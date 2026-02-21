"use client";

import { useState, useEffect, useCallback } from "react";
import type { Meeting } from "@/types/database";
import { useBusinessUrl } from "@/hooks/use-business-fetch";

export interface UseMeetingsFilters {
  projectId?: string;
}

export interface UseMeetingsReturn {
  meetings: Meeting[];
  setMeetings: React.Dispatch<React.SetStateAction<Meeting[]>>;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMeetings(filters?: UseMeetingsFilters): UseMeetingsReturn {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const buildUrl = useBusinessUrl();

  const fetchMeetings = useCallback(() => {
    setLoading(true);
    setError(null);

    fetch(buildUrl("/api/meetings"))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          let data: Meeting[] = res.data;

          // Apply client-side filters
          if (filters?.projectId) {
            data = data.filter((m) => m.project_id === filters.projectId);
          }

          setMeetings(data);
        } else {
          setError(res.error || "Erro ao carregar reunioes");
        }
      })
      .catch(() => {
        setError("Erro ao carregar reunioes");
      })
      .finally(() => setLoading(false));
  }, [buildUrl, filters?.projectId]);

  useEffect(() => {
    fetchMeetings();
  }, [fetchMeetings]);

  return { meetings, setMeetings, loading, error, refetch: fetchMeetings };
}
