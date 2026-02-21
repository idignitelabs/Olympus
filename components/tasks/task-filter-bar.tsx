"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X, FolderOpen, User } from "lucide-react";
import type { Project, TeamMember } from "@/types/database";

interface TaskFilterBarProps {
  filterSearch: string;
  setFilterSearch: (v: string) => void;
  filterProject: string;
  setFilterProject: (v: string) => void;
  filterPriority: string;
  setFilterPriority: (v: string) => void;
  filterAssignee: string;
  setFilterAssignee: (v: string) => void;
  projects: Project[];
  members: TeamMember[];
  activeFilterCount: number;
  onClearFilters: () => void;
}

export function TaskFilterBar({
  filterSearch,
  setFilterSearch,
  filterProject,
  setFilterProject,
  filterPriority,
  setFilterPriority,
  filterAssignee,
  setFilterAssignee,
  projects,
  members,
  activeFilterCount,
  onClearFilters,
}: TaskFilterBarProps) {
  return (
    <Card>
      <CardContent className="flex flex-wrap items-center gap-3 py-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por titulo..."
            value={filterSearch}
            onChange={(e) => setFilterSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filterProject} onValueChange={setFilterProject}>
          <SelectTrigger className="w-[200px]">
            <FolderOpen className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Projeto" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os projetos</SelectItem>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filterPriority} onValueChange={setFilterPriority}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Prioridade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="high">Alta</SelectItem>
            <SelectItem value="medium">Media</SelectItem>
            <SelectItem value="low">Baixa</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterAssignee} onValueChange={setFilterAssignee}>
          <SelectTrigger className="w-[200px]">
            <User className="mr-2 h-4 w-4 text-muted-foreground" />
            <SelectValue placeholder="Responsavel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="__none__">Nao atribuido</SelectItem>
            {members.map((m) => (
              <SelectItem key={m.id} value={m.id}>
                {m.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            onClick={onClearFilters}
          >
            <X className="h-4 w-4" />
            Limpar filtros
            <Badge variant="secondary" className="ml-1">
              {activeFilterCount}
            </Badge>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
