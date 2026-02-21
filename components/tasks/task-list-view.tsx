"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar, CheckSquare, Clock, CheckCircle } from "lucide-react";
import { AssigneeBadge } from "@/components/team/assignee-select";
import { format } from "date-fns";
import type { Task, TaskStatus } from "@/types/database";

const COLUMNS: { id: TaskStatus; title: string; icon: React.ElementType; color: string }[] = [
  { id: "todo", title: "A Fazer", icon: CheckSquare, color: "text-blue-500" },
  { id: "in-progress", title: "Em Progresso", icon: Clock, color: "text-yellow-500" },
  { id: "done", title: "Concluido", icon: CheckCircle, color: "text-green-500" },
];

function PriorityDot({ priority }: { priority: string }) {
  const colors: Record<string, string> = {
    high: "bg-red-500",
    medium: "bg-yellow-500",
    low: "bg-green-500",
  };
  return <span className={`inline-block h-2 w-2 rounded-full ${colors[priority] ?? "bg-gray-400"}`} />;
}

interface TaskListViewProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
}

export function TaskListView({ tasks, onTaskClick, onStatusChange }: TaskListViewProps) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40%]">Tarefa</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Prioridade</TableHead>
              <TableHead>Responsavel</TableHead>
              <TableHead>Prazo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-8 text-center text-sm text-muted-foreground">
                  Nenhuma tarefa com esses filtros
                </TableCell>
              </TableRow>
            ) : (
              tasks.map((task) => {
                const isOverdue =
                  task.due_date && new Date(task.due_date) < new Date() && task.status !== "done";
                const statusConfig = COLUMNS.find((c) => c.id === task.status);
                const StatusIcon = statusConfig?.icon || CheckSquare;
                return (
                  <TableRow
                    key={task.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => onTaskClick(task)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <PriorityDot priority={task.priority} />
                        <div className="min-w-0">
                          <p className="truncate font-medium">{task.title}</p>
                          {task.description && (
                            <p className="truncate text-xs text-muted-foreground">
                              {task.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Select
                        value={task.status}
                        onValueChange={(v) => onStatusChange(task.id, v as TaskStatus)}
                      >
                        <SelectTrigger className="h-8 w-[140px] text-xs">
                          <div className="flex items-center gap-1.5">
                            <StatusIcon className={`h-3.5 w-3.5 ${statusConfig?.color}`} />
                            <SelectValue />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="todo">A Fazer</SelectItem>
                          <SelectItem value="in-progress">Em Progresso</SelectItem>
                          <SelectItem value="done">Concluido</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          task.priority === "high"
                            ? "destructive"
                            : task.priority === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {task.priority === "high"
                          ? "Alta"
                          : task.priority === "medium"
                            ? "Media"
                            : "Baixa"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <AssigneeBadge assigneeId={task.assignee_id} />
                    </TableCell>
                    <TableCell>
                      {task.due_date ? (
                        <Badge
                          variant={isOverdue ? "destructive" : "outline"}
                          className="gap-1 text-xs"
                        >
                          <Calendar className="h-3 w-3" />
                          {format(new Date(task.due_date), "dd/MM/yyyy")}
                        </Badge>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
