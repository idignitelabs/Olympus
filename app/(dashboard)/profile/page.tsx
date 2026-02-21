"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, Camera, User, Bell, Save } from "lucide-react";
import { toast } from "sonner";

interface Profile {
  display_name: string;
  role_title: string;
  whatsapp: string;
  avatar_url: string;
}

interface NotificationPrefs {
  [key: string]: { email: boolean; whatsapp: boolean };
}

const NOTIFICATION_LABELS: Record<string, string> = {
  task_assigned: "Tarefa atribuida a mim",
  task_due_tomorrow: "Prazo amanha (D-1)",
  task_overdue: "Tarefa atrasada",
  weekly_summary: "Resumo semanal",
  stale_task_followup: "Follow-up tarefas paradas",
};

export default function ProfilePage() {
  const { data: session } = useSession();
  const [profile, setProfile] = useState<Profile>({
    display_name: "",
    role_title: "",
    whatsapp: "",
    avatar_url: "",
  });
  const [notifications, setNotifications] = useState<NotificationPrefs>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingNotifs, setSavingNotifs] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/profile").then((r) => r.json()),
      fetch("/api/profile/notifications").then((r) => r.json()),
    ])
      .then(([profileRes, notifsRes]) => {
        if (profileRes.success) {
          setProfile(profileRes.data);
        }
        if (notifsRes.success) {
          setNotifications(notifsRes.data);
        }
      })
      .catch(() => toast.error("Erro ao carregar perfil"))
      .finally(() => setLoading(false));
  }, []);

  async function saveProfile() {
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: profile.display_name,
          role_title: profile.role_title,
          whatsapp: profile.whatsapp,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Perfil salvo com sucesso");
      } else {
        toast.error(data.error || "Erro ao salvar perfil");
      }
    } catch {
      toast.error("Erro ao salvar perfil");
    } finally {
      setSaving(false);
    }
  }

  async function saveNotifications() {
    setSavingNotifs(true);
    try {
      const res = await fetch("/api/profile/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(notifications),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Preferencias salvas com sucesso");
      } else {
        toast.error(data.error || "Erro ao salvar preferencias");
      }
    } catch {
      toast.error("Erro ao salvar preferencias");
    } finally {
      setSavingNotifs(false);
    }
  }

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setProfile((prev) => ({ ...prev, avatar_url: data.data.avatar_url }));
        toast.success("Foto atualizada");
      } else {
        toast.error(data.error || "Erro no upload");
      }
    } catch {
      toast.error("Erro ao enviar foto");
    }
  }

  function toggleNotification(type: string, channel: "email" | "whatsapp") {
    setNotifications((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [channel]: !prev[type]?.[channel],
      },
    }));
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const initials = (profile.display_name || session?.user?.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Meu Perfil</h1>
        <p className="text-muted-foreground">
          Gerencie suas informacoes e preferencias
        </p>
      </div>

      {/* Profile Info */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Informacoes Pessoais
          </CardTitle>
          <CardDescription>
            Customize seu nome, cargo e foto de perfil
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={profile.avatar_url || session?.user?.image || ""}
                  alt={profile.display_name}
                />
                <AvatarFallback className="text-lg">{initials}</AvatarFallback>
              </Avatar>
              <label
                htmlFor="avatar-upload"
                className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
              >
                <Camera className="h-4 w-4" />
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handleAvatarUpload}
                />
              </label>
            </div>
            <div>
              <p className="text-sm font-medium">{session?.user?.email}</p>
              <p className="text-xs text-muted-foreground">
                Foto do Google usada como fallback
              </p>
            </div>
          </div>

          {/* Form fields */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="display_name">Nome de Exibicao</Label>
              <Input
                id="display_name"
                value={profile.display_name}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, display_name: e.target.value }))
                }
                placeholder="Seu nome"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role_title">Cargo / Funcao</Label>
              <Input
                id="role_title"
                value={profile.role_title}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, role_title: e.target.value }))
                }
                placeholder="Ex: Gerente de Projetos"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                value={profile.whatsapp}
                onChange={(e) =>
                  setProfile((prev) => ({ ...prev, whatsapp: e.target.value }))
                }
                placeholder="5511999999999"
              />
            </div>
          </div>

          <Button onClick={saveProfile} disabled={saving} className="gap-2">
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Salvar Perfil
          </Button>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Preferencias de Notificacao
          </CardTitle>
          <CardDescription>
            Escolha quais notificacoes deseja receber e por qual canal
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {/* Header */}
            <div className="grid grid-cols-[1fr_80px_80px] gap-4 border-b pb-2">
              <span className="text-sm font-medium">Notificacao</span>
              <span className="text-center text-sm font-medium">Email</span>
              <span className="text-center text-sm font-medium">WhatsApp</span>
            </div>

            {/* Rows */}
            {Object.entries(NOTIFICATION_LABELS).map(([type, label]) => (
              <div
                key={type}
                className="grid grid-cols-[1fr_80px_80px] items-center gap-4 py-3 border-b last:border-0"
              >
                <span className="text-sm">{label}</span>
                <div className="flex justify-center">
                  <Switch
                    checked={notifications[type]?.email ?? true}
                    onCheckedChange={() => toggleNotification(type, "email")}
                  />
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={notifications[type]?.whatsapp ?? false}
                    onCheckedChange={() => toggleNotification(type, "whatsapp")}
                  />
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={saveNotifications}
            disabled={savingNotifs}
            className="mt-4 gap-2"
          >
            {savingNotifs ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Salvar Preferencias
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
