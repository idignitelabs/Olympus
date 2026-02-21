"use client";

import { useState, useMemo, useRef, useCallback } from "react";
import {
  addDays,
  differenceInDays,
  format,
  eachDayOfInterval,
  eachWeekOfInterval,
  eachMonthOfInterval,
  isToday,
  isSameMonth,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Diamond } from "lucide-react";
import { GanttToolbar, type ZoomLevel } from "./gantt-toolbar";
import { GanttEmptyState } from "./gantt-empty-state";
import {
  transformTasksToGantt,
  groupTasksByProject,
  getGanttDateRange,
  ganttUpdateToTaskUpdate,
  type GanttTask,
} from "@/lib/gantt/transform";
import { useTeamMembers } from "@/hooks/use-team-members";
import type { Task, TaskDependency, Project, TaskStatus } from "@/types/database";
import { toast } from "sonner";

interface GanttChartProps {
  tasks: Task[];
  dependencies: TaskDependency[];
  projects: Project[];
  onTaskUpdate?: (taskId: string, startDate: string, dueDate: string) => Promise<boolean>;
  onDependencyAdd?: (predecessorId: string, successorId: string) => Promise<boolean>;
  onDependencyRemove?: (depId: string) => Promise<boolean>;
  showGroupToggle?: boolean;
}

const COL_WIDTHS: Record<ZoomLevel, number> = {
  day: 40,
  week: 120,
  month: 200,
};

const ROW_HEIGHT = 40;
const LABEL_WIDTH = 240;

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "A Fazer",
  "in-progress": "Em Progresso",
  done: "Concluido",
};

export function GanttChartView({
  tasks,
  dependencies,
  projects,
  onTaskUpdate,
  showGroupToggle = false,
}: GanttChartProps) {
  const [zoom, setZoom] = useState<ZoomLevel>("week");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterAssignee, setFilterAssignee] = useState("all");
  const [groupByProject, setGroupByProject] = useState(showGroupToggle);
  const { members } = useTeamMembers();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Transform data
  const ganttTasks = useMemo(() => {
    let transformed = transformTasksToGantt(tasks, dependencies, projects);

    // Apply filters
    if (filterStatus !== "all") {
      transformed = transformed.filter((t) => t.status === filterStatus);
    }
    if (filterAssignee !== "all") {
      if (filterAssignee === "__none__") {
        transformed = transformed.filter((t) => !t.assigneeId);
      } else {
        transformed = transformed.filter((t) => t.assigneeId === filterAssignee);
      }
    }

    return transformed;
  }, [tasks, dependencies, projects, groupByProject, filterStatus, filterAssignee]);

  const groups = useMemo(
    () => (groupByProject ? groupTasksByProject(ganttTasks) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ganttTasks, groupByProject]
  );

  const dateRange = useMemo(() => getGanttDateRange(ganttTasks), [ganttTasks]);
  const colWidth = COL_WIDTHS[zoom];

  // Generate timeline columns
  const timeColumns = useMemo(() => {
    const { minDate, maxDate } = dateRange;
    if (zoom === "day") {
      return eachDayOfInterval({ start: minDate, end: maxDate }).map((d) => ({
        date: d,
        label: format(d, "dd", { locale: ptBR }),
        subLabel: format(d, "EEE", { locale: ptBR }),
        isHighlight: isToday(d),
      }));
    }
    if (zoom === "week") {
      return eachWeekOfInterval({ start: minDate, end: maxDate }, { locale: ptBR }).map((d) => ({
        date: d,
        label: `${format(d, "dd/MM")} - ${format(addDays(d, 6), "dd/MM")}`,
        subLabel: "",
        isHighlight: false,
      }));
    }
    // month
    return eachMonthOfInterval({ start: minDate, end: maxDate }).map((d) => ({
      date: d,
      label: format(d, "MMM yyyy", { locale: ptBR }),
      subLabel: "",
      isHighlight: isSameMonth(d, new Date()),
    }));
  }, [dateRange, zoom]);

  // Pixels per day for current zoom
  const pixelsPerDay = useMemo(() => {
    if (zoom === "day") return colWidth;
    if (zoom === "week") return colWidth / 7;
    return colWidth / 30;
  }, [zoom, colWidth]);

  // The grid origin is the first column's date, not dateRange.minDate
  // eachWeekOfInterval / eachMonthOfInterval snap to week/month boundaries,
  // so bars must use the same reference point to align with columns.
  const gridOrigin = timeColumns.length > 0 ? timeColumns[0].date : dateRange.minDate;

  // Calculate bar position for a task
  const getBarStyle = useCallback(
    (task: GanttTask) => {
      const startOffset = differenceInDays(task.start, gridOrigin);
      const duration = task.isMilestone
        ? 0
        : Math.max(differenceInDays(task.end, task.start), 1);

      return {
        left: startOffset * pixelsPerDay,
        width: task.isMilestone ? 20 : Math.max(duration * pixelsPerDay, 8),
      };
    },
    [gridOrigin, pixelsPerDay]
  );

  // Drag state
  const [dragState, setDragState] = useState<{
    taskId: string;
    mode: "move" | "resize";
    startX: number;
    originalLeft: number;
    originalWidth: number;
    deltaX: number;
  } | null>(null);

  // Preview dates during drag
  const dragPreview = useMemo(() => {
    if (!dragState) return null;
    const task = ganttTasks.find((t) => t.id === dragState.taskId);
    if (!task) return null;

    const daysDelta = Math.round(dragState.deltaX / pixelsPerDay);
    let newStart: Date;
    let newEnd: Date;

    if (dragState.mode === "move") {
      newStart = addDays(task.start, daysDelta);
      newEnd = addDays(task.end, daysDelta);
    } else {
      newStart = task.start;
      newEnd = addDays(task.end, daysDelta);
      if (newEnd <= newStart) newEnd = addDays(newStart, 1);
    }

    return {
      taskId: task.id,
      daysDelta,
      start: newStart,
      end: newEnd,
      offsetX: dragState.mode === "move" ? dragState.deltaX : 0,
      widthDelta: dragState.mode === "resize" ? dragState.deltaX : 0,
    };
  }, [dragState, ganttTasks, pixelsPerDay]);

  const handleMouseDown = useCallback(
    (
      e: React.MouseEvent,
      task: GanttTask,
      mode: "move" | "resize"
    ) => {
      e.preventDefault();
      e.stopPropagation();
      const bar = getBarStyle(task);
      setDragState({
        taskId: task.id,
        mode,
        startX: e.clientX,
        originalLeft: bar.left,
        originalWidth: bar.width,
        deltaX: 0,
      });
    },
    [getBarStyle]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!dragState) return;
      const deltaX = e.clientX - dragState.startX;
      setDragState((prev) => prev ? { ...prev, deltaX } : null);
    },
    [dragState]
  );

  const handleMouseUp = useCallback(
    async () => {
      if (!dragState || !onTaskUpdate || !dragPreview) {
        setDragState(null);
        return;
      }

      if (dragPreview.daysDelta === 0) {
        setDragState(null);
        return;
      }

      const updates = ganttUpdateToTaskUpdate(dragPreview.start, dragPreview.end);
      setDragState(null);

      const success = await onTaskUpdate(dragPreview.taskId, updates.start_date, updates.due_date);
      if (!success) {
        toast.error("Erro ao atualizar datas");
      }
    },
    [dragState, onTaskUpdate, dragPreview]
  );

  if (ganttTasks.length === 0) {
    return (
      <div>
        <GanttToolbar
          zoom={zoom}
          onZoomChange={setZoom}
          filterStatus={filterStatus}
          onFilterStatusChange={setFilterStatus}
          filterAssignee={filterAssignee}
          onFilterAssigneeChange={setFilterAssignee}
          groupByProject={groupByProject}
          onGroupByProjectChange={setGroupByProject}
          showGroupToggle={showGroupToggle}
          members={members}
        />
        <div className="mt-4 rounded-lg border bg-card p-6">
          <GanttEmptyState />
        </div>
      </div>
    );
  }

  // Build flat list of rows (with optional group headers)
  const rows: { type: "group" | "task"; label: string; dates?: string; task?: GanttTask }[] = [];
  if (groups) {
    for (const group of groups) {
      rows.push({ type: "group", label: group.name });
      for (const task of group.tasks) {
        rows.push({
          type: "task",
          label: task.title,
          dates: `${format(task.start, "dd/MM")} - ${format(task.end, "dd/MM")}`,
          task,
        });
      }
    }
  } else {
    for (const task of ganttTasks) {
      rows.push({
        type: "task",
        label: task.title,
        dates: `${format(task.start, "dd/MM")} - ${format(task.end, "dd/MM")}`,
        task,
      });
    }
  }

  const totalWidth = timeColumns.length * colWidth;

  return (
    <div className="space-y-3">
      <GanttToolbar
        zoom={zoom}
        onZoomChange={setZoom}
        filterStatus={filterStatus}
        onFilterStatusChange={setFilterStatus}
        filterAssignee={filterAssignee}
        onFilterAssigneeChange={setFilterAssignee}
        groupByProject={groupByProject}
        onGroupByProjectChange={setGroupByProject}
        showGroupToggle={showGroupToggle}
        members={members}
      />

      <div
        className="rounded-lg border bg-card overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => { setDragState(null); }}
      >
        <div className="flex">
          {/* Left panel: task names */}
          <div
            className="shrink-0 border-r bg-muted/30"
            style={{ width: LABEL_WIDTH }}
          >
            {/* Header */}
            <div className="flex h-12 items-center border-b px-3">
              <span className="text-xs font-semibold text-muted-foreground uppercase">
                Tarefas
              </span>
            </div>
            {/* Rows */}
            {rows.map((row, i) =>
              row.type === "group" ? (
                <div
                  key={`g-${i}`}
                  className="flex items-center border-b bg-muted/50 px-3"
                  style={{ height: ROW_HEIGHT / 1.2 }}
                >
                  <span className="text-xs font-bold text-foreground">
                    {row.label}
                  </span>
                </div>
              ) : (
                <div
                  key={row.task!.id}
                  className="flex items-center border-b px-3 gap-2 hover:bg-muted/30"
                  style={{ height: ROW_HEIGHT }}
                >
                  {row.task!.isMilestone && (
                    <Diamond className="h-3 w-3 shrink-0 text-purple-500" />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-sm leading-tight" title={row.label}>
                      {row.label}
                    </span>
                    <span className="block text-[10px] text-muted-foreground leading-tight">
                      {dragPreview?.taskId === row.task!.id && dragPreview.daysDelta !== 0
                        ? `${format(dragPreview.start, "dd/MM")} - ${format(dragPreview.end, "dd/MM")}`
                        : row.dates}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Right panel: timeline */}
          <div className="flex-1 overflow-x-auto" ref={scrollRef}>
            <div style={{ minWidth: totalWidth }}>
              {/* Timeline header */}
              <div className="flex h-12 border-b">
                {timeColumns.map((col, i) => (
                  <div
                    key={i}
                    className={`flex shrink-0 flex-col items-center justify-center border-r text-xs ${
                      col.isHighlight
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground"
                    }`}
                    style={{ width: colWidth }}
                  >
                    <span>{col.label}</span>
                    {col.subLabel && (
                      <span className="text-[10px] capitalize">{col.subLabel}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Task bars */}
              <TooltipProvider delayDuration={200}>
                {rows.map((row, i) => {
                  if (row.type === "group") {
                    return (
                      <div
                        key={`g-${i}`}
                        className="border-b bg-muted/50"
                        style={{ height: ROW_HEIGHT / 1.2 }}
                      />
                    );
                  }

                  const task = row.task!;
                  const bar = getBarStyle(task);
                  const isDragging = dragPreview?.taskId === task.id;
                  const barLeft = bar.left + (isDragging ? dragPreview.offsetX : 0);
                  const barWidth = Math.max(bar.width + (isDragging ? dragPreview.widthDelta : 0), 8);

                  return (
                    <div
                      key={task.id}
                      className="relative border-b"
                      style={{ height: ROW_HEIGHT }}
                    >
                      {/* Grid lines */}
                      {timeColumns.map((col, ci) => (
                        <div
                          key={ci}
                          className={`absolute top-0 bottom-0 border-r ${
                            col.isHighlight ? "bg-primary/5" : ""
                          }`}
                          style={{
                            left: ci * colWidth,
                            width: colWidth,
                          }}
                        />
                      ))}

                      {/* Date indicator during drag */}
                      {isDragging && dragPreview.daysDelta !== 0 && (
                        <div
                          className="absolute -top-0.5 z-30 pointer-events-none flex items-center"
                          style={{ left: barLeft }}
                        >
                          <div className="rounded bg-foreground px-1.5 py-0.5 text-[10px] font-medium text-background whitespace-nowrap shadow-lg">
                            {format(dragPreview.start, "dd/MM")} → {format(dragPreview.end, "dd/MM")}
                            <span className="ml-1 opacity-70">
                              ({dragPreview.daysDelta > 0 ? "+" : ""}{dragPreview.daysDelta}d)
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Task bar or milestone */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          {task.isMilestone ? (
                            <div
                              className={`absolute top-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing transition-none ${isDragging ? "opacity-90 z-20" : ""}`}
                              style={{ left: barLeft - 8 }}
                              onMouseDown={(e) => handleMouseDown(e, task, "move")}
                            >
                              <Diamond
                                className="h-5 w-5"
                                style={{ color: task.color }}
                                fill={task.color}
                              />
                            </div>
                          ) : (
                            <div
                              className={`absolute top-1/2 -translate-y-1/2 flex items-center rounded-md shadow-sm cursor-grab active:cursor-grabbing transition-none ${isDragging ? "opacity-90 z-20 ring-2 ring-primary/40" : ""}`}
                              style={{
                                left: barLeft,
                                width: barWidth,
                                height: ROW_HEIGHT * 0.6,
                                backgroundColor: `${task.color}30`,
                                border: `1.5px solid ${task.color}`,
                              }}
                              onMouseDown={(e) => handleMouseDown(e, task, "move")}
                            >
                              {/* Progress fill */}
                              <div
                                className="absolute inset-y-0 left-0 rounded-l-md"
                                style={{
                                  width: `${task.progress}%`,
                                  backgroundColor: `${task.color}50`,
                                }}
                              />
                              {/* Title */}
                              {barWidth > 60 && (
                                <span className="relative z-10 truncate px-2 text-xs font-medium text-foreground">
                                  {task.title}
                                </span>
                              )}
                              {/* Resize handle */}
                              {onTaskUpdate && (
                                <div
                                  className="absolute right-0 top-0 bottom-0 w-2 cursor-e-resize hover:bg-black/10 rounded-r-md"
                                  onMouseDown={(e) => {
                                    e.stopPropagation();
                                    handleMouseDown(e, task, "resize");
                                  }}
                                />
                              )}
                            </div>
                          )}
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs">
                          <div className="space-y-1">
                            <p className="font-medium">{task.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {format(task.start, "dd/MM/yyyy")} -{" "}
                              {format(task.end, "dd/MM/yyyy")}
                            </p>
                            <div className="flex gap-2">
                              <Badge variant="secondary" className="text-[10px]">
                                {STATUS_LABELS[task.status]}
                              </Badge>
                              <Badge
                                variant="outline"
                                className="text-[10px]"
                                style={{ borderColor: task.color, color: task.color }}
                              >
                                {task.priority === "high"
                                  ? "Alta"
                                  : task.priority === "medium"
                                  ? "Media"
                                  : "Baixa"}
                              </Badge>
                            </div>
                            {task.projectName && (
                              <p className="text-[10px] text-muted-foreground">
                                Projeto: {task.projectName}
                              </p>
                            )}
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  );
                })}
              </TooltipProvider>
            </div>
          </div>
        </div>
      </div>

      {/* Dependency arrows SVG overlay */}
      {dependencies.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1">
          <span className="text-xs text-muted-foreground">
            {dependencies.length} dependencia(s) configurada(s)
          </span>
        </div>
      )}
    </div>
  );
}
