"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { PeriodFilter } from "./period-filter";
import { ProductivityCards } from "./productivity-cards";

interface ChartDataItem {
  name: string;
  value: number;
}

interface WeeklyDataItem {
  week: string;
  count: number;
}

interface ProjectProgress {
  projectId: string;
  name: string;
  total: number;
  completed: number;
  percentage: number;
}

interface CrmFunnelItem {
  stageId: string;
  stageName: string;
  count: number;
  conversionRate: number;
}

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

interface DashboardStats {
  tasksByStatus: ChartDataItem[];
  tasksByPriority: ChartDataItem[];
  weeklyCompleted: WeeklyDataItem[];
  overdueCount: number;
  contactsByOrigin: ChartDataItem[];
  projectProgress: ProjectProgress[];
  crmFunnel: CrmFunnelItem[];
  productivity: ProductivityMetrics;
}

const STATUS_COLORS = ["#3b82f6", "#eab308", "#22c55e"];
const PRIORITY_COLORS: Record<string, string> = {
  Alta: "#ef4444",
  Media: "#eab308",
  Baixa: "#22c55e",
};
const ORIGIN_COLORS = [
  "#6366f1", "#22c55e", "#f97316", "#06b6d4", "#ec4899", "#8b5cf6", "#14b8a6",
];
const FUNNEL_COLORS = ["#3b82f6", "#8b5cf6", "#f59e0b", "#22c55e", "#ef4444", "#06b6d4"];

function getProgressColor(pct: number): string {
  if (pct < 30) return "#ef4444";
  if (pct < 70) return "#eab308";
  return "#22c55e";
}

function TaskStatusChart({ data }: { data: ChartDataItem[] }) {
  const hasData = data.some((d) => d.value > 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Tarefas por Status</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhuma tarefa encontrada
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={STATUS_COLORS[index % STATUS_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

function TaskPriorityChart({ data }: { data: ChartDataItem[] }) {
  const hasData = data.some((d) => d.value > 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Tarefas por Prioridade</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhuma tarefa encontrada
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="Tarefas" radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={PRIORITY_COLORS[entry.name] || "#6366f1"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

function WeeklyCompletedChart({ data }: { data: WeeklyDataItem[] }) {
  const hasData = data.some((d) => d.count > 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Tarefas Concluidas por Semana</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhuma tarefa concluida nas ultimas 8 semanas
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area type="monotone" dataKey="count" name="Concluidas" stroke="#8b5cf6" fill="url(#purpleGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

function ContactsOriginChart({ data }: { data: ChartDataItem[] }) {
  const hasData = data.some((d) => d.value > 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Contatos por Origem</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhum contato encontrado
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={ORIGIN_COLORS[index % ORIGIN_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

function ProjectProgressChart({ data }: { data: ProjectProgress[] }) {
  if (data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progresso por Projeto</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhum projeto com tarefas
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((p) => ({
    name: p.name.length > 20 ? p.name.substring(0, 20) + "..." : p.name,
    percentage: p.percentage,
    completed: p.completed,
    total: p.total,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Progresso por Projeto</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
            <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value) => [`${value}%`, "Progresso"]}
            />
            <Bar dataKey="percentage" name="Progresso" radius={[0, 4, 4, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getProgressColor(entry.percentage)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function CrmFunnelChart({ data }: { data: CrmFunnelItem[] }) {
  if (data.length === 0 || data.every((d) => d.count === 0)) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Funil do CRM</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
            Nenhum contato no pipeline
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = data.map((item) => ({
    name: item.stageName,
    count: item.count,
    conversionRate: item.conversionRate,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Funil do CRM</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} />
            <Tooltip
              formatter={(value) => [`${value} contatos`, "Contatos"]}
            />
            <Bar dataKey="count" name="Contatos" radius={[4, 4, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index % FUNNEL_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default function DashboardCharts() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);

    const url = `/api/dashboard/stats${params.toString() ? `?${params}` : ""}`;

    fetch(url)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setStats(res.data);
        } else {
          setError(res.error || "Erro ao carregar estatisticas");
        }
      })
      .catch(() => setError("Erro ao carregar estatisticas"))
      .finally(() => setLoading(false));
  }, [startDate, endDate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex items-center justify-center py-12 text-sm text-muted-foreground">
        {error || "Erro ao carregar graficos"}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Graficos e Metricas</h2>
        <PeriodFilter />
      </div>

      {/* Productivity Cards */}
      <ProductivityCards data={stats.productivity} />

      {/* Charts Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <TaskStatusChart data={stats.tasksByStatus} />
        <TaskPriorityChart data={stats.tasksByPriority} />
        <WeeklyCompletedChart data={stats.weeklyCompleted} />
        <ContactsOriginChart data={stats.contactsByOrigin} />
        <ProjectProgressChart data={stats.projectProgress} />
        <CrmFunnelChart data={stats.crmFunnel} />
      </div>

      {stats.overdueCount > 0 && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          <strong>{stats.overdueCount}</strong> tarefa(s) atrasada(s) com prazo vencido.
        </div>
      )}
    </div>
  );
}
