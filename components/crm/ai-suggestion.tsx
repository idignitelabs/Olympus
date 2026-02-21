"use client";

import { useEffect, useState, useCallback } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

interface AISuggestion {
  action: string;
  channel: string;
  urgency: "alta" | "media" | "baixa";
  message: string | null;
}

interface AISuggestionProps {
  contactId: string;
}

const URGENCY_STYLES: Record<string, string> = {
  alta: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  media: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  baixa: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
};

const URGENCY_LABELS: Record<string, string> = {
  alta: "Alta",
  media: "Media",
  baixa: "Baixa",
};

export function AISuggestion({ contactId }: AISuggestionProps) {
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestion = useCallback(async () => {
    setLoading(true);
    setError(null);
    setSuggestion(null);

    try {
      const res = await fetch(`/api/contacts/${contactId}/suggest`);
      const json = await res.json();

      if (!json.success) {
        throw new Error(json.error || "Erro ao buscar sugestao");
      }

      setSuggestion(json.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao buscar sugestao de IA"
      );
    } finally {
      setLoading(false);
    }
  }, [contactId]);

  useEffect(() => {
    fetchSuggestion();
  }, [fetchSuggestion]);

  // Loading state
  if (loading) {
    return (
      <Card className="border-dashed">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-purple-500" />
            Sugestao IA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <div className="flex gap-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-16" />
          </div>
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card className="border-dashed border-destructive/50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-purple-500" />
            Sugestao IA
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchSuggestion}
            className="gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Tentar novamente
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!suggestion) return null;

  const urgencyKey = suggestion.urgency?.toLowerCase() ?? "baixa";

  return (
    <Card className="border-dashed">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-purple-500" />
            Sugestao IA
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={fetchSuggestion}
            className="h-7 w-7 p-0"
            title="Gerar nova sugestao"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Action text */}
        <p className="text-sm font-medium">{suggestion.action}</p>

        {/* Badges: channel + urgency */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {suggestion.channel}
          </Badge>
          <Badge
            className={`text-xs border-0 ${URGENCY_STYLES[urgencyKey] || URGENCY_STYLES.baixa}`}
          >
            {URGENCY_LABELS[urgencyKey] || suggestion.urgency}
          </Badge>
        </div>

        {/* Suggested message */}
        {suggestion.message && (
          <div className="rounded-md bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground mb-1">
              Mensagem sugerida:
            </p>
            <p className="text-sm whitespace-pre-wrap">{suggestion.message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
