"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  RefreshCw,
  AlertTriangle,
  TrendingUp,
  Trophy,
  Lightbulb,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Insight {
  id?: string;
  type: "alerta" | "tendencia" | "conquista" | "sugestao";
  title: string;
  description: string;
  severity: "info" | "warning" | "critical";
  recommendation: string;
}

const TYPE_ICONS = {
  alerta: AlertTriangle,
  tendencia: TrendingUp,
  conquista: Trophy,
  sugestao: Lightbulb,
};

const SEVERITY_COLORS = {
  info: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  warning: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
};

export function InsightsPanel() {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchInsights(refresh = false) {
    if (refresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch("/api/dashboard/insights");
      const data = await res.json();
      if (data.success) {
        setInsights(data.data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-5 w-5 text-purple-500" />
            Insights IA
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => fetchInsights(true)}
            disabled={refreshing}
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : insights.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Nenhum insight disponivel. Clique em refresh para gerar.
          </p>
        ) : (
          <div className="space-y-3">
            {insights.map((insight, i) => {
              const Icon = TYPE_ICONS[insight.type] || Lightbulb;
              return (
                <div key={i} className="flex gap-3 rounded-lg border p-3">
                  <Icon className="h-5 w-5 shrink-0 mt-0.5 text-muted-foreground" />
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{insight.title}</span>
                      <Badge
                        variant="secondary"
                        className={cn("text-[10px] px-1.5 py-0", SEVERITY_COLORS[insight.severity])}
                      >
                        {insight.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{insight.description}</p>
                    {insight.recommendation && (
                      <p className="text-xs text-primary">
                        Recomendacao: {insight.recommendation}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
