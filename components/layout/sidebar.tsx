"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Mic,
  CheckSquare,
  FolderOpen,
  Users,
  Calendar,
  Settings,
  LogOut,
  UserCircle,
  Globe,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useBusiness } from "@/contexts/business-context";

const businessNavigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Reunioes", href: "/meetings", icon: Mic },
  { name: "Tarefas", href: "/tasks", icon: CheckSquare },
  { name: "Projetos", href: "/projects", icon: FolderOpen },
  { name: "CRM", href: "/crm", icon: Users },
  { name: "Calendario", href: "/calendar", icon: Calendar },
];

const olympusNavigation = [
  { name: "Painel Olympus", href: "/dashboard", icon: LayoutDashboard },
  { name: "Reunioes", href: "/meetings", icon: Mic },
  { name: "Tarefas", href: "/tasks", icon: CheckSquare },
  { name: "Calendario", href: "/calendar", icon: Calendar },
];

export function Sidebar() {
  const pathname = usePathname();
  const { currentBusiness, isOlympusView } = useBusiness();

  const navigation = isOlympusView ? olympusNavigation : businessNavigation;

  const brandName = isOlympusView
    ? "Olympus"
    : currentBusiness?.name ?? "Olympus";

  const brandInitials = isOlympusView
    ? "OL"
    : currentBusiness?.name?.slice(0, 2).toUpperCase() ?? "OL";

  const brandColor = isOlympusView
    ? undefined
    : currentBusiness?.color;

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center gap-2 px-6">
        {isOlympusView ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-blue-500 text-white font-bold text-sm">
            <Globe className="h-4 w-4" />
          </div>
        ) : (
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold text-sm"
            style={{ backgroundColor: brandColor ?? "hsl(var(--primary))" }}
          >
            {brandInitials}
          </div>
        )}
        <span className="text-lg font-semibold">{brandName}</span>
      </div>

      <Separator />

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <Separator />

      <div className="space-y-1 px-3 py-4">
        <Link
          href="/profile"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            pathname.startsWith("/profile")
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <UserCircle className="h-5 w-5" />
          Meu Perfil
        </Link>
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            pathname.startsWith("/settings")
              ? "bg-primary/10 text-primary"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <Settings className="h-5 w-5" />
          Configuracoes
        </Link>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-foreground"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="h-5 w-5" />
          Sair
        </Button>
      </div>
    </aside>
  );
}
