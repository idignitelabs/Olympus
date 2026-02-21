"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import {
  Upload,
  Eye,
  Trash2,
  Loader2,
  Mic,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Download,
  Clock,
  Play,
  CloudDownload,
  Search,
} from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { PaginationControls } from "@/components/ui/pagination-controls";
import { useBusinessUrl } from "@/hooks/use-business-fetch";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Meeting } from "@/types/database";

const PAGE_LIMIT = 20;

const PROCESSING_STATUS_MAP: Record<
  string,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: React.ComponentType<{ className?: string }> }
> = {
  pending: { label: "Pendente", variant: "outline", icon: Clock },
  downloading: { label: "Baixando", variant: "secondary", icon: CloudDownload },
  transcribing: { label: "Transcrevendo", variant: "secondary", icon: Loader2 },
  extracting: { label: "Extraindo Tarefas", variant: "secondary", icon: Loader2 },
  ready_for_review: { label: "Revisar", variant: "default", icon: Eye },
  completed: { label: "Concluida", variant: "default", icon: CheckCircle },
  error: { label: "Erro", variant: "destructive", icon: AlertCircle },
};

function StatusBadge({ meeting }: { meeting: Meeting }) {
  const status = meeting.processing_status || (meeting.transcription ? "completed" : "pending");
  const config = PROCESSING_STATUS_MAP[status] || PROCESSING_STATUS_MAP.completed;
  const Icon = config.icon;
  const isSpinning = ["downloading", "transcribing", "extracting"].includes(status);

  return (
    <Badge variant={config.variant} className="gap-1">
      <Icon className={`h-3 w-3 ${isSpinning ? "animate-spin" : ""}`} />
      {config.label}
    </Badge>
  );
}

export default function MeetingsPage() {
  const router = useRouter();
  const buildUrl = useBusinessUrl();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDebounce, setSearchDebounce] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setSearchDebounce(searchQuery), 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchMeetings = useCallback((targetPage: number, search?: string) => {
    setLoading(true);
    const searchParam = search ? `&search=${encodeURIComponent(search)}` : "";
    fetch(buildUrl(`/api/meetings?page=${targetPage}&limit=${PAGE_LIMIT}${searchParam}`))
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setMeetings(res.data);
          setTotal(res.total);
          setTotalPages(res.totalPages);
          setPage(res.page);
        }
      })
      .catch(() => toast.error("Erro ao carregar reunioes."))
      .finally(() => setLoading(false));
  }, [buildUrl]);

  useEffect(() => {
    fetchMeetings(1, searchDebounce);
  }, [fetchMeetings, searchDebounce]);

  const handlePageChange = (newPage: number) => {
    fetchMeetings(newPage, searchDebounce);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/meetings/${deleteId}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Reuniao removida.");
        // Refresh current page after deletion
        fetchMeetings(page, searchDebounce);
      } else {
        toast.error(result.error || "Erro ao remover.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const handleSyncDrive = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/meetings/scan-drive", { method: "POST" });
      const result = await res.json();
      if (result.success) {
        if (result.new > 0) {
          toast.success(
            `${result.new} nova(s) gravacao(oes) encontrada(s) de ${result.found} no Drive.`
          );
          fetchMeetings(1, searchDebounce);
        } else {
          toast.info(
            result.found > 0
              ? `${result.found} gravacao(oes) no Drive, nenhuma nova.`
              : "Nenhuma gravacao encontrada no Google Drive."
          );
        }
      } else {
        toast.error(result.error || "Erro ao sincronizar.");
      }
    } catch {
      toast.error("Erro de conexao ao sincronizar.");
    } finally {
      setSyncing(false);
    }
  };

  const handleProcessMeeting = async (meetingId: string) => {
    setProcessingId(meetingId);
    try {
      const res = await fetch(`/api/meetings/${meetingId}/process`, {
        method: "POST",
      });
      const result = await res.json();
      if (result.success) {
        toast.success("Reuniao processada com sucesso!");
        fetchMeetings(page, searchDebounce);
      } else {
        toast.error(result.error || "Erro ao processar.");
        fetchMeetings(page, searchDebounce);
      }
    } catch {
      toast.error("Erro de conexao ao processar.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reunioes</h1>
          <p className="text-muted-foreground">
            Gerencie gravacoes e transcricoes de reunioes
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleSyncDrive}
            disabled={syncing}
          >
            {syncing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Sincronizar Meet
          </Button>
          <Button
            className="gap-2"
            onClick={() => router.push("/meetings/new")}
          >
            <Upload className="h-4 w-4" />
            Nova Reuniao
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por titulo ou conteudo da transcricao..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Historico de Reunioes</CardTitle>
          <CardDescription>
            {total > 0
              ? `${total} reuniao(oes) registrada(s)`
              : "Reunioes registradas e suas transcricoes"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : meetings.length === 0 ? (
            <EmptyState
              icon={Mic}
              title="Nenhuma reuniao encontrada"
              description="Envie sua primeira gravacao para comecar a transcrever reunioes."
              actionLabel="Nova Reuniao"
              actionIcon={Upload}
              onAction={() => router.push("/meetings/new")}
            />
          ) : (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titulo</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Duracao</TableHead>
                    <TableHead>Origem</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Acoes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {meetings.map((meeting) => (
                    <TableRow key={meeting.id}>
                      <TableCell className="font-medium">
                        {meeting.title}
                      </TableCell>
                      <TableCell>
                        {format(new Date(meeting.date), "dd/MM/yyyy HH:mm", {
                          locale: ptBR,
                        })}
                      </TableCell>
                      <TableCell>
                        {meeting.duration
                          ? `${meeting.duration} min`
                          : "-"}
                      </TableCell>
                      <TableCell>
                        {meeting.recording_source === "google_drive" ? (
                          <Badge variant="outline" className="gap-1 text-xs">
                            <Download className="h-3 w-3" />
                            Meet
                          </Badge>
                        ) : meeting.recording_source === "text" ? (
                          <Badge variant="outline" className="text-xs">Texto</Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs">Upload</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <StatusBadge meeting={meeting} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          {meeting.processing_status === "pending" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Processar reuniao"
                              onClick={() => handleProcessMeeting(meeting.id)}
                              disabled={processingId === meeting.id}
                            >
                              {processingId === meeting.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Play className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          {meeting.processing_status === "error" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Reprocessar reuniao"
                              onClick={() => handleProcessMeeting(meeting.id)}
                              disabled={processingId === meeting.id}
                            >
                              {processingId === meeting.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <RefreshCw className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Ver reuniao"
                            onClick={() =>
                              router.push(`/meetings/${meeting.id}`)
                            }
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Remover reuniao"
                            onClick={() => setDeleteId(meeting.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <PaginationControls
                page={page}
                totalPages={totalPages}
                total={total}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </CardContent>
      </Card>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remover reuniao?</DialogTitle>
            <DialogDescription>
              A gravacao e a transcricao serao removidas permanentemente. Esta
              acao nao pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              disabled={deleting}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Remover
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
