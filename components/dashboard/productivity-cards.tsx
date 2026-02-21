"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CheckCircle2,
  Clock,
  Target,
  Mic,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductivityMetrics {
  completed: number;
  avgCompletionDays: number | null;
  onTimeRate: number;
  meetingsCount: number;
  trends: {
    completedDelta: number;
    onTimeRateDelta: number;
  };
}

function TrendIndicator({ value, suffix = "%" }: { value: number; suffix?: string }) {
  if (value === 0) {
    return (
      <span className="flex items-center gap-1 text-xs text-muted-foreground">
        <Minus className="h-3 w-3" />
        Sem variacao
      </span>
    );
  }

  const isPositive = value > 0;
  return (
    <span
      className={cn(
        "flex items-center gap-1 text-xs",
        isPositive ? "text-green-600" : "text-red-600"
      )}
    >
      {isPositive ? (
        <TrendingUp className="h-3 w-3" />
      ) : (
        <TrendingDown className="h-3 w-3" />
      )}
      {isPositive ? "+" : ""}
      {value}
      {suffix}
    </span>
  );
}

export function ProductivityCards({ data }: { data: ProductivityMetrics }) {
  const cards = [
    {
      title: "Concluidas no Periodo",
      value: data.completed,
      icon: CheckCircle2,
      trend: <TrendIndicator value={data.trends.completedDelta} />,
      color: "text-green-600",
    },
    {
      title: "Tempo Medio (dias)",
      value: data.avgCompletionDays !== null ? data.avgCompletionDays : "-",
      icon: Clock,
      trend: (
        <span className="text-xs text-muted-foreground">
          da criacao a conclusao
        </span>
      ),
      color: "text-blue-600",
    },
    {
      title: "Taxa no Prazo",
      value: `${data.onTimeRate}%`,
      icon: Target,
      trend: <TrendIndicator value={data.trends.onTimeRateDelta} suffix="pp" />,
      color: data.onTimeRate >= 70 ? "text-green-600" : data.onTimeRate >= 50 ? "text-yellow-600" : "text-red-600",
    },
    {
      title: "Reunioes no Periodo",
      value: data.meetingsCount,
      icon: Mic,
      trend: (
        <span className="text-xs text-muted-foreground">
          reunioes realizadas
        </span>
      ),
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={cn("h-4 w-4", card.color)} />
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold", card.color)}>
              {card.value}
            </div>
            <div className="mt-1">{card.trend}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
