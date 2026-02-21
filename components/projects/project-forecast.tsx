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
  TrendingUp,
  RefreshCw,
  AlertTriangle,
  Loader2,
  CalendarDays,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ForecastData {
  projectName: string;
  totalTasks: number;
  completedTasks: number;
  remainingTasks: number;
  avgVelocity: number;
  estimatedDate: string | null;
  weeksRemaining: number | null;
  confidence: "alta" | "media" | "baixa";
  riskFactors: string[];
  recommendations: string[];
}

const CONFIDENCE_COLORS = {
  alta: "bg-green-100 text-green-800",
  media: "bg-yellow-100 text-yellow-800",
  baixa: "bg-red-100 text-red-800",
};

export function ProjectForecast({ projectId }: { projectId: string }) {
  const [data, setData] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchForecast(refresh = false) {
    if (refresh) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch(`/api/projects/${projectId}/forecast`);
      const result = await res.json();
      if (result.success) {
        setData(result.data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchForecast();
  }, [projectId]);

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!data) return null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            Previsao de Conclusao
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => fetchForecast(true)}
            disabled={refreshing}
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Main forecast */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-lg font-bold">
                {data.estimatedDate
                  ? new Date(data.estimatedDate).toLocaleDateString("pt-BR")
                  : "Dados insuficientes"}
              </p>
              <p className="text-xs text-muted-foreground">
                {data.weeksRemaining
                  ? `~${data.weeksRemaining} semanas restantes`
                  : "Sem estimativa"}
              </p>
            </div>
          </div>
          <Badge className={cn("ml-auto", CONFIDENCE_COLORS[data.confidence])}>
            Confianca: {data.confidence}
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border p-2">
            <p className="text-lg font-bold text-green-600">{data.completedTasks}</p>
            <p className="text-[10px] text-muted-foreground">Concluidas</p>
          </div>
          <div className="rounded-lg border p-2">
            <p className="text-lg font-bold text-blue-600">{data.remainingTasks}</p>
            <p className="text-[10px] text-muted-foreground">Restantes</p>
          </div>
          <div className="rounded-lg border p-2">
            <p className="text-lg font-bold text-purple-600">{data.avgVelocity}</p>
            <p className="text-[10px] text-muted-foreground">Tarefas/sem</p>
          </div>
        </div>

        {/* Risk Factors */}
        {data.riskFactors.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Fatores de Risco</p>
            {data.riskFactors.map((risk, i) => (
              <div key={i} className="flex items-start gap-2 text-xs py-1">
                <AlertTriangle className="h-3 w-3 shrink-0 mt-0.5 text-yellow-500" />
                <span>{risk}</span>
              </div>
            ))}
          </div>
        )}

        {/* Recommendations */}
        {data.recommendations.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Recomendacoes</p>
            {data.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-2 text-xs py-1">
                <span className="text-primary">•</span>
                <span>{rec}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
