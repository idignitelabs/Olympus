"use client";

import { useTeamMembers } from "@/hooks/use-team-members";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface AssigneeSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
}

function MemberInitial({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-medium text-primary">
      {initials}
    </span>
  );
}

export function AssigneeSelect({
  value,
  onChange,
  placeholder = "Selecionar responsavel",
  disabled = false,
}: AssigneeSelectProps) {
  const { members, loading } = useTeamMembers();

  if (loading) {
    return (
      <div className="flex h-10 items-center rounded-md border bg-background px-3">
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        <span className="ml-2 text-sm text-muted-foreground">Carregando...</span>
      </div>
    );
  }

  return (
    <Select
      value={value ?? "__none__"}
      onValueChange={(v) => onChange(v === "__none__" ? null : v)}
      disabled={disabled}
    >
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="__none__">
          <span className="text-muted-foreground">Nao atribuido</span>
        </SelectItem>
        {members.map((member) => (
          <SelectItem key={member.id} value={member.id}>
            <div className="flex items-center gap-2">
              <MemberInitial name={member.name} />
              <div className="flex flex-col">
                <span className="text-sm">{member.name}</span>
                <span className="text-xs text-muted-foreground">{member.email}</span>
              </div>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Small inline display for a team member (used in task cards) */
export function AssigneeBadge({
  assigneeId,
}: {
  assigneeId: string | null;
}) {
  const { members } = useTeamMembers();

  if (!assigneeId) return null;

  const member = members.find((m) => m.id === assigneeId);
  if (!member) return null;

  return (
    <div className="flex items-center gap-1.5">
      <MemberInitial name={member.name} />
      <span className="truncate text-xs text-muted-foreground">
        {member.name.split(" ")[0]}
      </span>
    </div>
  );
}
