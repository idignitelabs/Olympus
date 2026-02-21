"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  RefreshCw,
  Link2,
  Link2Off,
  Settings,
  Users,
  Plus,
  Pencil,
  UserX,
  Loader2,
  UserCheck,
} from "lucide-react";
import { useTeamMembers } from "@/hooks/use-team-members";
import type { TeamMember, MemberRole } from "@/types/database";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [syncing, setSyncing] = useState(false);

  // Team management state
  const { members, loading: membersLoading, refetch: refetchMembers } = useTeamMembers();
  const [showAddMember, setShowAddMember] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [deactivatingId, setDeactivatingId] = useState<string | null>(null);
  const [memberSaving, setMemberSaving] = useState(false);

  // Form state
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberRole, setMemberRole] = useState<MemberRole>("member");
  const [memberWhatsapp, setMemberWhatsapp] = useState("");

  const accessToken = (session as Record<string, unknown> | null)?.accessToken;
  const isGoogleConnected = !!accessToken;

  const resetMemberForm = () => {
    setMemberName("");
    setMemberEmail("");
    setMemberRole("member");
    setMemberWhatsapp("");
  };

  const openAddMemberDialog = () => {
    resetMemberForm();
    setShowAddMember(true);
  };

  const openEditMemberDialog = (member: TeamMember) => {
    setEditingMember(member);
    setMemberName(member.name);
    setMemberEmail(member.email);
    setMemberRole(member.role);
    setMemberWhatsapp(member.whatsapp_number || "");
  };

  const handleSaveMember = async () => {
    if (!memberName.trim() || !memberEmail.trim()) {
      toast.error("Nome e email sao obrigatorios.");
      return;
    }
    setMemberSaving(true);
    try {
      const isEditing = !!editingMember;
      const url = isEditing ? `/api/team/${editingMember.id}` : "/api/team";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: memberName.trim(),
          email: memberEmail.trim(),
          role: memberRole,
          whatsapp_number: memberWhatsapp.trim() || null,
        }),
      });
      const result = await res.json();
      if (result.success) {
        toast.success(isEditing ? "Membro atualizado!" : "Membro adicionado!");
        setShowAddMember(false);
        setEditingMember(null);
        resetMemberForm();
        refetchMembers();
      } else {
        toast.error(result.error || "Erro ao salvar membro.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setMemberSaving(false);
    }
  };

  const handleDeactivateMember = async (memberId: string) => {
    setDeactivatingId(memberId);
    try {
      const res = await fetch(`/api/team/${memberId}`, { method: "DELETE" });
      const result = await res.json();
      if (result.success) {
        toast.success("Membro desativado.");
        refetchMembers();
      } else {
        toast.error(result.error || "Erro ao desativar membro.");
      }
    } catch {
      toast.error("Erro de conexao.");
    } finally {
      setDeactivatingId(null);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/calendar/google/sync", { method: "POST" });
      const result = await res.json();
      if (result.success) {
        const d = result.data;
        toast.success(
          `Sincronizacao concluida: ${d.created} criados, ${d.updated} atualizados, ${d.skipped} ignorados (${d.total} total)`
        );
      } else {
        toast.error(result.error || "Erro ao sincronizar.");
      }
    } catch {
      toast.error("Erro de conexao ao sincronizar.");
    } finally {
      setSyncing(false);
    }
  };

  const handleConnect = () => {
    // Re-authenticate with Google to get calendar scopes
    signIn("google", { callbackUrl: "/settings" });
  };

  const handleDisconnect = () => {
    // Sign out and sign back in without calendar scopes would be complex
    // For now, signing out fully is the simplest approach
    signIn("google", { callbackUrl: "/settings" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configuracoes</h1>
        <p className="text-muted-foreground">
          Gerencie suas integracoes e preferencias
        </p>
      </div>

      {/* Google Calendar Section */}
      <div className="rounded-lg border bg-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4285f4]/10">
            <Settings className="h-5 w-5 text-[#4285f4]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Google Calendar</h2>
            <p className="text-sm text-muted-foreground">
              Sincronize seus eventos do Google Calendar
            </p>
          </div>
        </div>

        <div className="rounded-md border bg-background p-4">
          {isGoogleConnected ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                <span className="text-sm font-medium text-foreground">
                  Conectado
                </span>
                {session?.user?.email && (
                  <span className="text-sm text-muted-foreground">
                    como {session.user.email}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={handleSync}
                  disabled={syncing}
                >
                  <RefreshCw className={`h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
                  {syncing ? "Sincronizando..." : "Sincronizar agora"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 text-muted-foreground"
                  onClick={handleDisconnect}
                >
                  <Link2Off className="h-4 w-4" />
                  Reconectar
                </Button>
              </div>

              <p className="text-xs text-muted-foreground">
                A sincronizacao importa eventos dos proximos 30 dias do Google Calendar para o sistema local.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-muted-foreground/50" />
                <span className="text-sm font-medium text-muted-foreground">
                  Nao conectado
                </span>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleConnect}
              >
                <Link2 className="h-4 w-4" />
                Conectar Google Calendar
              </Button>

              <p className="text-xs text-muted-foreground">
                Conecte sua conta Google para sincronizar eventos do calendario automaticamente.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Team Members Section */}
      <div className="rounded-lg border bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Equipe</h2>
              <p className="text-sm text-muted-foreground">
                Gerencie os membros da equipe
              </p>
            </div>
          </div>
          <Button size="sm" className="gap-2" onClick={openAddMemberDialog}>
            <Plus className="h-4 w-4" />
            Adicionar Membro
          </Button>
        </div>

        <div className="rounded-md border bg-background">
          {membersLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : members.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <p className="text-sm text-muted-foreground">
                Nenhum membro cadastrado.
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-medium text-primary">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {member.name}
                        </span>
                        <Badge
                          variant={
                            member.role === "admin" ? "default" : "secondary"
                          }
                          className="text-xs"
                        >
                          {member.role === "admin" ? "Admin" : "Membro"}
                        </Badge>
                        {member.auth_user_id && (
                          <UserCheck className="h-3.5 w-3.5 text-green-500" aria-label="Vinculado a usuario do sistema" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {member.email}
                        {member.whatsapp_number && ` | ${member.whatsapp_number}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEditMemberDialog(member)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => handleDeactivateMember(member.id)}
                      disabled={deactivatingId === member.id}
                    >
                      {deactivatingId === member.id ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <UserX className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Member Dialog */}
      <Dialog
        open={showAddMember || !!editingMember}
        onOpenChange={(open) => {
          if (!open) {
            setShowAddMember(false);
            setEditingMember(null);
            resetMemberForm();
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingMember ? "Editar Membro" : "Adicionar Membro"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="member-name">Nome *</Label>
              <Input
                id="member-name"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Nome completo"
                disabled={memberSaving}
              />
            </div>
            <div>
              <Label htmlFor="member-email">Email *</Label>
              <Input
                id="member-email"
                type="email"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
                placeholder="email@exemplo.com"
                disabled={memberSaving}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="member-role">Funcao</Label>
                <Select
                  value={memberRole}
                  onValueChange={(v) => setMemberRole(v as MemberRole)}
                  disabled={memberSaving}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="member">Membro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="member-whatsapp">WhatsApp</Label>
                <Input
                  id="member-whatsapp"
                  value={memberWhatsapp}
                  onChange={(e) => setMemberWhatsapp(e.target.value)}
                  placeholder="+55 11 99999-9999"
                  disabled={memberSaving}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowAddMember(false);
                setEditingMember(null);
                resetMemberForm();
              }}
              disabled={memberSaving}
            >
              Cancelar
            </Button>
            <Button onClick={handleSaveMember} disabled={memberSaving}>
              {memberSaving && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {editingMember ? "Salvar" : "Adicionar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
