"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { TeamMember } from "@/types/database";

export interface UseTeamMembersReturn {
  members: TeamMember[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const TeamMembersContext = createContext<UseTeamMembersReturn | null>(null);

export function TeamMembersProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMembers = useCallback(() => {
    setLoading(true);
    setError(null);

    fetch("/api/team")
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setMembers(res.data);
        } else {
          setError(res.error || "Erro ao carregar membros da equipe");
        }
      })
      .catch(() => {
        setError("Erro ao carregar membros da equipe");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers]);

  return (
    <TeamMembersContext.Provider
      value={{ members, loading, error, refetch: fetchMembers }}
    >
      {children}
    </TeamMembersContext.Provider>
  );
}

export function useTeamMembers(): UseTeamMembersReturn {
  const context = useContext(TeamMembersContext);
  if (!context) {
    throw new Error(
      "useTeamMembers deve ser usado dentro de <TeamMembersProvider>"
    );
  }
  return context;
}
