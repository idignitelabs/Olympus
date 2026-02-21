"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaginationControls } from "@/components/ui/pagination-controls";
import { EmptyState } from "@/components/ui/empty-state";
import { toast } from "sonner";
import {
  Plus,
  Upload,
  Download,
  Loader2,
  Users,
} from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CrmDashboard } from "@/components/crm/CrmDashboard";
import { ContactFilters } from "@/components/crm/ContactFilters";
import { ContactFormDialog } from "@/components/crm/ContactFormDialog";
import { PipelineBoard } from "@/components/crm/PipelineBoard";
import { ImportDialog } from "@/components/crm/ImportDialog";
import { useBusinessUrl, useBusinessId } from "@/hooks/use-business-fetch";
import type { Contact, PipelineStage } from "@/types/database";

const ORIGIN_LABELS: Record<string, string> = {
  manual: "Manual",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  indicacao: "Indicacao",
  evento: "Evento",
  site: "Site",
  outro: "Outro",
};

const PAGE_SIZE = 20;

export default function CrmPage() {
  const router = useRouter();
  const buildUrl = useBusinessUrl();
  const businessId = useBusinessId();
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [allContacts, setAllContacts] = useState<Contact[]>([]);
  const [stages, setStages] = useState<PipelineStage[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  // Filters
  const [search, setSearch] = useState("");
  const [origin, setOrigin] = useState("all");
  const [stage, setStage] = useState("all");

  // Dialogs
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);

  // View
  const [view, setView] = useState<"list" | "pipeline">("list");

  const fetchStages = useCallback(async () => {
    try {
      const res = await fetch(buildUrl("/api/pipelines"));
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setStages(data.data[0].pipeline_stages ?? []);
      }
    } catch {
      // silent
    }
  }, []);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", page.toString());
      params.set("limit", PAGE_SIZE.toString());
      if (search.trim()) params.set("search", search.trim());
      if (origin !== "all") params.set("origin", origin);
      if (stage !== "all") params.set("stage", stage);

      const res = await fetch(buildUrl(`/api/contacts?${params}`));
      const data = await res.json();
      if (data.success) {
        setContacts(data.data.data);
        setTotal(data.data.total);
      } else {
        toast.error(data.error || "Erro ao carregar contatos.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setLoading(false);
    }
  }, [page, search, origin, stage]);

  // Fetch all contacts for pipeline view & dashboard (no pagination)
  const fetchAllContacts = useCallback(async () => {
    try {
      const res = await fetch(buildUrl("/api/contacts?page=1&limit=1000"));
      const data = await res.json();
      if (data.success) {
        setAllContacts(data.data.data);
      }
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    fetchStages();
  }, [fetchStages]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  useEffect(() => {
    fetchAllContacts();
  }, [fetchAllContacts]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [search, origin, stage]);

  const handleCreateContact = async (data: Record<string, unknown>) => {
    const res = await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, business_id: businessId }),
    });
    const result = await res.json();
    if (result.success) {
      toast.success("Contato criado!");
      fetchContacts();
      fetchAllContacts();
    } else {
      toast.error(result.error || "Erro ao criar contato.");
      throw new Error(result.error);
    }
  };

  const handleContactMove = async (contactId: string, stageId: string) => {
    // Optimistic update
    setAllContacts((prev) =>
      prev.map((c) => (c.id === contactId ? { ...c, stage_id: stageId } : c))
    );
    setContacts((prev) =>
      prev.map((c) => (c.id === contactId ? { ...c, stage_id: stageId } : c))
    );

    try {
      const res = await fetch(`/api/contacts/${contactId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stage_id: stageId }),
      });
      const result = await res.json();
      if (!result.success) {
        toast.error("Erro ao mover contato.");
        fetchContacts();
        fetchAllContacts();
      }
    } catch {
      toast.error("Erro de conexao.");
      fetchContacts();
      fetchAllContacts();
    }
  };

  const handleExport = async () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (origin !== "all") params.set("origin", origin);
    if (stage !== "all") params.set("stage", stage);

    try {
      const res = await fetch(`/api/contacts/export?${params}`);
      if (!res.ok) {
        toast.error("Erro ao exportar.");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `contatos-${new Date().toISOString().split("T")[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Exportacao concluida!");
    } catch {
      toast.error("Erro ao exportar.");
    }
  };

  const clearFilters = () => {
    setSearch("");
    setOrigin("all");
    setStage("all");
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  if (loading && contacts.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">CRM</h1>
          <p className="text-muted-foreground">
            {total > 0
              ? `${total} contato(s) no total`
              : "Gerencie seus contatos e leads"}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setShowImportDialog(true)}
          >
            <Upload className="h-4 w-4" />
            <span className="hidden sm:inline">Import CSV</span>
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleExport}
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>
          <Button className="gap-2" onClick={() => setShowCreateDialog(true)}>
            <Plus className="h-4 w-4" />
            Novo Contato
          </Button>
        </div>
      </div>

      <CrmDashboard contacts={allContacts} stages={stages} />

      <ContactFilters
        search={search}
        onSearchChange={setSearch}
        origin={origin}
        onOriginChange={setOrigin}
        stage={stage}
        onStageChange={setStage}
        stages={stages}
        onClear={clearFilters}
      />

      <Tabs
        value={view}
        onValueChange={(v) => setView(v as "list" | "pipeline")}
      >
        <TabsList>
          <TabsTrigger value="list">Lista</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          {contacts.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <EmptyState
                  icon={Users}
                  title="Nenhum contato encontrado"
                  description="Crie seu primeiro contato ou importe de um arquivo CSV."
                  actionLabel="Novo Contato"
                  actionIcon={Plus}
                  onAction={() => setShowCreateDialog(true)}
                />
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Contatos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Origem</TableHead>
                      <TableHead>Estagio</TableHead>
                      <TableHead>Tags</TableHead>
                      <TableHead>Criado em</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contacts.map((contact) => (
                      <TableRow
                        key={contact.id}
                        className="cursor-pointer"
                        onClick={() => router.push(`/crm/${contact.id}`)}
                      >
                        <TableCell className="font-medium">
                          {contact.name}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {contact.email ?? "-"}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {contact.phone ?? "-"}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {ORIGIN_LABELS[contact.origin] ?? contact.origin}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {contact.pipeline_stage ? (
                            <Badge
                              variant="secondary"
                              className="gap-1 text-xs"
                            >
                              <span
                                className="inline-block h-2 w-2 rounded-full"
                                style={{
                                  backgroundColor:
                                    contact.pipeline_stage.color ?? "#6b7280",
                                }}
                              />
                              {contact.pipeline_stage.name}
                            </Badge>
                          ) : (
                            <span className="text-xs text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {(contact.tags ?? []).slice(0, 2).map((tag) => (
                              <Badge
                                key={tag}
                                variant="secondary"
                                className="text-xs"
                              >
                                {tag}
                              </Badge>
                            ))}
                            {(contact.tags ?? []).length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{contact.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {format(
                            new Date(contact.created_at),
                            "dd/MM/yyyy",
                            { locale: ptBR }
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <PaginationControls
                  page={page}
                  totalPages={totalPages}
                  total={total}
                  onPageChange={setPage}
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="pipeline">
          {stages.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <EmptyState
                  icon={Users}
                  title="Nenhum pipeline configurado"
                  description="Execute a migration para criar o pipeline padrao."
                />
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-x-auto pb-4">
              <PipelineBoard
                stages={stages}
                contacts={allContacts}
                onContactMove={handleContactMove}
                onContactClick={(contact) =>
                  router.push(`/crm/${contact.id}`)
                }
              />
            </div>
          )}
        </TabsContent>
      </Tabs>

      <ContactFormDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        stages={stages}
        onSubmit={handleCreateContact}
      />

      <ImportDialog
        open={showImportDialog}
        onOpenChange={setShowImportDialog}
        onImported={() => {
          fetchContacts();
          fetchAllContacts();
        }}
      />
    </div>
  );
}
