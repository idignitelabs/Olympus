"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  isSameMonth,
  isSameDay,
  isToday,
  parseISO,
  getHours,
  getMinutes,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Loader2,
  Calendar as CalendarIcon,
  Pencil,
  Trash2,
  ExternalLink,
  Clock,
  Video,
  Target,
  Rocket,
  CalendarDays,
  RefreshCw,
} from "lucide-react";
import { useBusinessUrl, useBusinessId } from "@/hooks/use-business-fetch";
import type { CalendarEvent, CalendarEventType, Project } from "@/types/database";

// -- Constants --

type ViewMode = "month" | "week";

const EVENT_TYPE_CONFIG: Record<
  CalendarEventType,
  { label: string; dotClass: string; borderClass: string; bgClass: string; icon: React.ElementType }
> = {
  meeting: {
    label: "Reuniao",
    dotClass: "bg-blue-500",
    borderClass: "border-l-blue-500",
    bgClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
    icon: Video,
  },
  task_due: {
    label: "Prazo",
    dotClass: "bg-red-500",
    borderClass: "border-l-red-500",
    bgClass: "bg-red-500/10 text-red-700 dark:text-red-300",
    icon: Target,
  },
  launch: {
    label: "Lancamento",
    dotClass: "bg-green-500",
    borderClass: "border-l-green-500",
    bgClass: "bg-green-500/10 text-green-700 dark:text-green-300",
    icon: Rocket,
  },
  event: {
    label: "Evento",
    dotClass: "bg-purple-500",
    borderClass: "border-l-purple-500",
    bgClass: "bg-purple-500/10 text-purple-700 dark:text-purple-300",
    icon: CalendarDays,
  },
};

const WEEKDAY_LABELS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"];

// -- Helper functions --

function getMonthDays(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let current = calStart;
  while (current <= calEnd) {
    days.push(current);
    current = addDays(current, 1);
  }
  return days;
}

function getWeekDays(date: Date): Date[] {
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

function getEventsForDay(events: CalendarEvent[], day: Date): CalendarEvent[] {
  return events.filter((ev) => {
    const evDate = parseISO(ev.start_at);
    return isSameDay(evDate, day);
  });
}

function formatEventTime(event: CalendarEvent): string {
  const start = parseISO(event.start_at);
  const h = getHours(start);
  const m = getMinutes(start);
  if (h === 0 && m === 0 && !event.end_at) return "Dia inteiro";
  const startStr = format(start, "HH:mm");
  if (event.end_at) {
    const end = parseISO(event.end_at);
    return `${startStr} - ${format(end, "HH:mm")}`;
  }
  return startStr;
}

// -- Sub-components --

function CalendarLegend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
      {(Object.entries(EVENT_TYPE_CONFIG) as [CalendarEventType, typeof EVENT_TYPE_CONFIG[CalendarEventType]][]).map(
        ([type, config]) => (
          <div key={type} className="flex items-center gap-1.5">
            <span className={`inline-block h-2.5 w-2.5 rounded-full ${config.dotClass}`} />
            {config.label}
          </div>
        )
      )}
      <div className="flex items-center gap-1.5">
        <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#4285f4]" />
        Google Calendar
      </div>
    </div>
  );
}

function GoogleBadge() {
  return (
    <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#4285f4] text-[8px] font-bold text-white leading-none">
      G
    </span>
  );
}

function EventPill({
  event,
  onClick,
}: {
  event: CalendarEvent;
  onClick: (e: React.MouseEvent) => void;
}) {
  const config = EVENT_TYPE_CONFIG[event.type] || EVENT_TYPE_CONFIG.event;
  const isGoogle = event.source === "google" || event.id.startsWith("google-");
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-1 truncate rounded px-1.5 py-0.5 text-left text-[11px] font-medium leading-tight transition-opacity hover:opacity-80 ${config.bgClass}`}
    >
      {isGoogle ? (
        <GoogleBadge />
      ) : (
        <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${config.dotClass}`} />
      )}
      <span className="truncate">{event.title}</span>
    </button>
  );
}

function EventDetailPopover({
  event,
  children,
  onEdit,
  onDelete,
}: {
  event: CalendarEvent;
  children: React.ReactNode;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const config = EVENT_TYPE_CONFIG[event.type] || EVENT_TYPE_CONFIG.event;
  const Icon = config.icon;
  const isManualEvent = !event.id.startsWith("meeting-") && !event.id.startsWith("task-");

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start">
        <div className={`border-l-4 ${config.borderClass} p-4`}>
          <div className="flex items-start gap-2">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${config.dotClass.replace("bg-", "text-")}`} />
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold leading-tight">{event.title}</h4>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {format(parseISO(event.start_at), "dd/MM/yyyy", { locale: ptBR })} {formatEventTime(event)}
              </p>
              {event.description && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{event.description}</p>
              )}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            {event.id.startsWith("meeting-") && event.meeting_id && (
              <Button variant="outline" size="sm" className="gap-1 text-xs" asChild>
                <a href={`/meetings`}>
                  <ExternalLink className="h-3 w-3" />
                  Ver Reuniao
                </a>
              </Button>
            )}
            {event.id.startsWith("task-") && event.task_id && (
              <Button variant="outline" size="sm" className="gap-1 text-xs" asChild>
                <a href={`/tasks`}>
                  <ExternalLink className="h-3 w-3" />
                  Ver Tarefa
                </a>
              </Button>
            )}
            {isManualEvent && (
              <>
                <Button variant="outline" size="sm" className="gap-1 text-xs" onClick={onEdit}>
                  <Pencil className="h-3 w-3" />
                  Editar
                </Button>
                <Button variant="destructive" size="sm" className="gap-1 text-xs" onClick={onDelete}>
                  <Trash2 className="h-3 w-3" />
                  Excluir
                </Button>
              </>
            )}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

function EventFormDialog({
  open,
  onOpenChange,
  event,
  defaultDate,
  projects,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: CalendarEvent | null;
  defaultDate: Date | null;
  projects: Project[];
  onSave: () => void;
}) {
  const isEdit = !!event;
  const businessId = useBusinessId();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startAt, setStartAt] = useState("");
  const [endAt, setEndAt] = useState("");
  const [type, setType] = useState<CalendarEventType>("event");
  const [projectId, setProjectId] = useState<string>("none");
  const [saving, setSaving] = useState(false);
  const [createInGoogle, setCreateInGoogle] = useState(false);

  useEffect(() => {
    if (open) {
      if (event) {
        setTitle(event.title);
        setDescription(event.description || "");
        setStartAt(event.start_at.slice(0, 16));
        setEndAt(event.end_at ? event.end_at.slice(0, 16) : "");
        setType(event.type);
        setProjectId(event.project_id || "none");
      } else {
        setTitle("");
        setDescription("");
        const dateStr = defaultDate
          ? format(defaultDate, "yyyy-MM-dd'T'HH:mm")
          : format(new Date(), "yyyy-MM-dd'T'HH:mm");
        setStartAt(dateStr);
        setEndAt("");
        setType("event");
        setProjectId("none");
        setCreateInGoogle(false);
      }
    }
  }, [open, event, defaultDate]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast.error("Informe o titulo do evento.");
      return;
    }
    if (!startAt) {
      toast.error("Informe a data de inicio.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim() || null,
        start_at: new Date(startAt).toISOString(),
        end_at: endAt ? new Date(endAt).toISOString() : null,
        type,
        project_id: projectId !== "none" ? projectId : null,
        business_id: businessId,
      };

      const url = isEdit
        ? `/api/calendar/${event.id}`
        : createInGoogle
        ? "/api/calendar/google"
        : "/api/calendar";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.success) {
        toast.success(isEdit ? "Evento atualizado!" : "Evento criado!");
        onOpenChange(false);
        onSave();
      } else {
        toast.error(result.error || "Erro ao salvar evento.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar Evento" : "Novo Evento"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="ev-title">Titulo *</Label>
            <Input
              id="ev-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nome do evento"
              disabled={saving}
            />
          </div>
          <div>
            <Label htmlFor="ev-desc">Descricao</Label>
            <Textarea
              id="ev-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes do evento..."
              rows={3}
              disabled={saving}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ev-start">Inicio *</Label>
              <Input
                id="ev-start"
                type="datetime-local"
                value={startAt}
                onChange={(e) => setStartAt(e.target.value)}
                disabled={saving}
              />
            </div>
            <div>
              <Label htmlFor="ev-end">Fim</Label>
              <Input
                id="ev-end"
                type="datetime-local"
                value={endAt}
                onChange={(e) => setEndAt(e.target.value)}
                disabled={saving}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="ev-type">Tipo</Label>
              <Select
                value={type}
                onValueChange={(v) => setType(v as CalendarEventType)}
                disabled={saving}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="event">Evento</SelectItem>
                  <SelectItem value="meeting">Reuniao</SelectItem>
                  <SelectItem value="launch">Lancamento</SelectItem>
                  <SelectItem value="task_due">Prazo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="ev-project">Projeto</Label>
              <Select
                value={projectId}
                onValueChange={setProjectId}
                disabled={saving}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Nenhum</SelectItem>
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {!isEdit && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={createInGoogle}
                onClick={() => setCreateInGoogle(!createInGoogle)}
                disabled={saving}
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  createInGoogle
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-muted-foreground/40 bg-background"
                } ${saving ? "opacity-50" : "cursor-pointer"}`}
              >
                {createInGoogle && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    className="h-3 w-3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
              <Label
                className="cursor-pointer text-sm font-normal text-muted-foreground"
                onClick={() => !saving && setCreateInGoogle(!createInGoogle)}
              >
                Criar tambem no Google Calendar
              </Label>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={saving}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEdit ? "Salvar" : "Criar Evento"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// -- Month View --

function MonthView({
  currentDate,
  events,
  onDayClick,
  onEventEdit,
  onEventDelete,
}: {
  currentDate: Date;
  events: CalendarEvent[];
  onDayClick: (day: Date) => void;
  onEventEdit: (event: CalendarEvent) => void;
  onEventDelete: (event: CalendarEvent) => void;
}) {
  const days = useMemo(() => getMonthDays(currentDate), [currentDate]);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 border-b">
          {WEEKDAY_LABELS.map((label) => (
            <div
              key={label}
              className="px-2 py-2 text-center text-xs font-medium text-muted-foreground"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const dayEvents = getEventsForDay(events, day);
            const inMonth = isSameMonth(day, currentDate);
            const today = isToday(day);
            const maxVisible = 3;
            const extra = dayEvents.length - maxVisible;

            return (
              <div
                key={idx}
                className={`min-h-[100px] border-b border-r p-1.5 transition-colors hover:bg-muted/50 cursor-pointer ${
                  !inMonth ? "bg-muted/20" : ""
                }`}
                onClick={() => onDayClick(day)}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                      today
                        ? "bg-primary text-primary-foreground"
                        : inMonth
                        ? "text-foreground"
                        : "text-muted-foreground/50"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                </div>
                <div className="mt-1 space-y-0.5">
                  {dayEvents.slice(0, maxVisible).map((ev) => (
                    <EventDetailPopover
                      key={ev.id}
                      event={ev}
                      onEdit={() => onEventEdit(ev)}
                      onDelete={() => onEventDelete(ev)}
                    >
                      <div onClick={(e) => e.stopPropagation()}>
                        <EventPill event={ev} onClick={(e) => e.stopPropagation()} />
                      </div>
                    </EventDetailPopover>
                  ))}
                  {extra > 0 && (
                    <span className="block px-1.5 text-[10px] font-medium text-muted-foreground">
                      +{extra} mais
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// -- Week View --

function WeekView({
  currentDate,
  events,
  onDayClick,
  onEventEdit,
  onEventDelete,
}: {
  currentDate: Date;
  events: CalendarEvent[];
  onDayClick: (day: Date) => void;
  onEventEdit: (event: CalendarEvent) => void;
  onEventDelete: (event: CalendarEvent) => void;
}) {
  const days = useMemo(() => getWeekDays(currentDate), [currentDate]);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[640px]">
        {/* Week day headers */}
        <div className="grid grid-cols-7 border-b">
          {days.map((day, idx) => {
            const today = isToday(day);
            return (
              <div
                key={idx}
                className={`px-2 py-2 text-center ${today ? "bg-primary/5" : ""}`}
              >
                <div className="text-xs font-medium text-muted-foreground">
                  {WEEKDAY_LABELS[idx]}
                </div>
                <div
                  className={`mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${
                    today
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground"
                  }`}
                >
                  {format(day, "d")}
                </div>
              </div>
            );
          })}
        </div>

        {/* Day columns */}
        <div className="grid grid-cols-7">
          {days.map((day, idx) => {
            const dayEvents = getEventsForDay(events, day);
            const today = isToday(day);

            return (
              <div
                key={idx}
                className={`min-h-[300px] border-r p-2 transition-colors hover:bg-muted/50 cursor-pointer ${
                  today ? "bg-primary/5" : ""
                }`}
                onClick={() => onDayClick(day)}
              >
                <div className="space-y-1.5">
                  {dayEvents.map((ev) => {
                    const config = EVENT_TYPE_CONFIG[ev.type] || EVENT_TYPE_CONFIG.event;
                    const isGoogle = ev.source === "google" || ev.id.startsWith("google-");
                    return (
                      <EventDetailPopover
                        key={ev.id}
                        event={ev}
                        onEdit={() => onEventEdit(ev)}
                        onDelete={() => onEventDelete(ev)}
                      >
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className={`cursor-pointer rounded border-l-2 ${config.borderClass} bg-card p-2 shadow-sm transition-shadow hover:shadow-md`}
                        >
                          <div className="flex items-center gap-1">
                            {isGoogle && <GoogleBadge />}
                            <p className="truncate text-xs font-medium">{ev.title}</p>
                          </div>
                          <p className="mt-0.5 text-[10px] text-muted-foreground">
                            {formatEventTime(ev)}
                          </p>
                        </div>
                      </EventDetailPopover>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// -- Main Page --

export default function CalendarPage() {
  const buildUrl = useBusinessUrl();
  const businessId = useBusinessId();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>("month");
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);

  // Dialog state
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Delete confirm
  const [deletingEvent, setDeletingEvent] = useState<CalendarEvent | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Google sync
  const [syncing, setSyncing] = useState(false);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      let start: string;
      let end: string;

      if (viewMode === "month") {
        const monthStart = startOfMonth(currentDate);
        const monthEnd = endOfMonth(currentDate);
        const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
        const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
        start = calStart.toISOString();
        end = calEnd.toISOString();
      } else {
        const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
        const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
        start = weekStart.toISOString();
        end = weekEnd.toISOString();
      }

      const res = await fetch(buildUrl(`/api/calendar?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`));
      const result = await res.json();
      if (result.success) {
        setEvents(result.data);
      } else {
        toast.error(result.error || "Erro ao carregar eventos.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setLoading(false);
    }
  }, [currentDate, viewMode, buildUrl]);

  const fetchProjects = useCallback(async () => {
    try {
      const res = await fetch(buildUrl("/api/projects"));
      const result = await res.json();
      if (result.success) setProjects(result.data);
    } catch {
      // silently fail
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Navigation
  const goToday = () => setCurrentDate(new Date());

  const goPrev = () => {
    if (viewMode === "month") {
      setCurrentDate((d) => subMonths(d, 1));
    } else {
      setCurrentDate((d) => subWeeks(d, 1));
    }
  };

  const goNext = () => {
    if (viewMode === "month") {
      setCurrentDate((d) => addMonths(d, 1));
    } else {
      setCurrentDate((d) => addWeeks(d, 1));
    }
  };

  const headerLabel = useMemo(() => {
    if (viewMode === "month") {
      return format(currentDate, "MMMM yyyy", { locale: ptBR });
    }
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
    return `${format(weekStart, "dd", { locale: ptBR })}-${format(weekEnd, "dd MMM yyyy", { locale: ptBR })}`;
  }, [currentDate, viewMode]);

  // Day click -> create event
  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setEditingEvent(null);
    setShowEventDialog(true);
  };

  // Edit event
  const handleEventEdit = (event: CalendarEvent) => {
    setEditingEvent(event);
    setSelectedDate(null);
    setShowEventDialog(true);
  };

  // Delete event
  const handleEventDelete = (event: CalendarEvent) => {
    setDeletingEvent(event);
  };

  const confirmDelete = async () => {
    if (!deletingEvent) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/calendar/${deletingEvent.id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Evento excluido!");
        setDeletingEvent(null);
        fetchEvents();
      } else {
        toast.error(result.error || "Erro ao excluir evento.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleGoogleSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/calendar/google/sync", { method: "POST" });
      const result = await res.json();
      if (result.success) {
        const d = result.data;
        toast.success(
          `Sincronizacao concluida: ${d.created} criados, ${d.updated} atualizados, ${d.skipped} ignorados (${d.total} total)`
        );
        fetchEvents();
      } else {
        toast.error(result.error || "Erro ao sincronizar.");
      }
    } catch {
      toast.error("Erro de conexao ao sincronizar.");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Calendario</h1>
          <p className="text-muted-foreground">
            Agenda integrada de reunioes, tarefas e eventos
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleGoogleSync}
            disabled={syncing}
          >
            <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
            {syncing ? "Sincronizando..." : "Sincronizar Google Calendar"}
          </Button>
          <Button
            className="gap-2"
            onClick={() => {
              setEditingEvent(null);
              setSelectedDate(null);
              setShowEventDialog(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Novo Evento
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-lg border bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={goPrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={goToday}>
            Hoje
          </Button>
          <Button variant="outline" size="icon" onClick={goNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <h2 className="ml-2 text-lg font-semibold capitalize">{headerLabel}</h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border">
            <button
              onClick={() => setViewMode("month")}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === "month"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              } rounded-l-lg`}
            >
              Mes
            </button>
            <button
              onClick={() => setViewMode("week")}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                viewMode === "week"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              } rounded-r-lg`}
            >
              Semana
            </button>
          </div>
        </div>
      </div>

      {/* Legend */}
      <CalendarLegend />

      {/* Calendar */}
      <div className="rounded-lg border bg-card">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : viewMode === "month" ? (
          <MonthView
            currentDate={currentDate}
            events={events}
            onDayClick={handleDayClick}
            onEventEdit={handleEventEdit}
            onEventDelete={handleEventDelete}
          />
        ) : (
          <WeekView
            currentDate={currentDate}
            events={events}
            onDayClick={handleDayClick}
            onEventEdit={handleEventEdit}
            onEventDelete={handleEventDelete}
          />
        )}
      </div>

      {/* Event Form Dialog */}
      <EventFormDialog
        open={showEventDialog}
        onOpenChange={setShowEventDialog}
        event={editingEvent}
        defaultDate={selectedDate}
        projects={projects}
        onSave={fetchEvents}
      />

      {/* Delete Confirm Dialog */}
      <Dialog open={!!deletingEvent} onOpenChange={() => setDeletingEvent(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Excluir Evento</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Tem certeza que deseja excluir o evento &quot;{deletingEvent?.title}&quot;? Esta acao nao pode ser desfeita.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingEvent(null)} disabled={deleteLoading}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleteLoading}>
              {deleteLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
