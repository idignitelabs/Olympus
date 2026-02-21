"use client";

import { useBusiness, type BusinessView } from "@/contexts/business-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Building2, Globe } from "lucide-react";

export function BusinessSwitcher() {
  const { businesses, currentBusiness, isOlympusView, isLoading, switchBusiness } =
    useBusiness();

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground">
        <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-muted" />
        Carregando...
      </div>
    );
  }

  const label = isOlympusView
    ? "Olympus - Visao Geral"
    : currentBusiness?.name ?? "Selecionar";

  const dotColor = isOlympusView
    ? "bg-gradient-to-r from-orange-500 to-blue-500"
    : undefined;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2 px-3">
          {isOlympusView ? (
            <Globe className="h-4 w-4 text-purple-500" />
          ) : (
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: currentBusiness?.color ?? "#6b7280" }}
            />
          )}
          <span className="text-sm font-medium">{label}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuItem
          onClick={() => switchBusiness("olympus")}
          className="flex items-center gap-2"
        >
          <Globe className="h-4 w-4 text-purple-500" />
          <span className="font-medium">Olympus - Visao Geral</span>
          {isOlympusView && (
            <span className="ml-auto text-xs text-primary">&#10003;</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {businesses.map((biz) => (
          <DropdownMenuItem
            key={biz.id}
            onClick={() => switchBusiness(biz.slug as BusinessView)}
            className="flex items-center gap-2"
          >
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: biz.color }}
            />
            <span>{biz.name}</span>
            {currentBusiness?.id === biz.id && (
              <span className="ml-auto text-xs text-primary">&#10003;</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
