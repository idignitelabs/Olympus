import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// --- Types ---

interface ProjectData {
  name: string;
  description: string | null;
  status: string;
}

interface TaskData {
  title: string;
  status: string;
  priority: string;
  assignee_name: string | null;
  due_date: string | null;
}

interface StatsData {
  total: number;
  completed: number;
  inProgress: number;
  overdue: number;
}

interface ProjectReportProps {
  project: ProjectData;
  tasks: TaskData[];
  stats: StatsData;
}

// --- Styles ---

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
  },
  // Header
  header: {
    marginBottom: 24,
    borderBottomWidth: 2,
    borderBottomColor: "#2563eb",
    paddingBottom: 12,
  },
  projectName: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: "#1e293b",
    marginBottom: 4,
  },
  projectDescription: {
    fontSize: 10,
    color: "#64748b",
    marginBottom: 6,
  },
  headerMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },
  headerMetaText: {
    fontSize: 9,
    color: "#94a3b8",
  },
  // Stats
  statsSection: {
    marginBottom: 24,
  },
  statsTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#1e293b",
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#f8fafc",
    borderRadius: 6,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  statValue: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: "#2563eb",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 8,
    color: "#64748b",
    textTransform: "uppercase",
  },
  // Table
  tableSection: {
    marginBottom: 24,
  },
  tableTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#1e293b",
    marginBottom: 10,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  tableHeaderText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    color: "#ffffff",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 7,
    paddingHorizontal: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  tableRowEven: {
    backgroundColor: "#f8fafc",
  },
  tableCell: {
    fontSize: 9,
    color: "#334155",
  },
  // Column widths
  colTask: { width: "30%" },
  colStatus: { width: "15%" },
  colPriority: { width: "15%" },
  colAssignee: { width: "22%" },
  colDueDate: { width: "18%" },
  // Status badges
  statusBadge: {
    fontSize: 8,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 3,
    alignSelf: "flex-start",
  },
  statusTodo: {
    backgroundColor: "#e2e8f0",
    color: "#475569",
  },
  statusInProgress: {
    backgroundColor: "#dbeafe",
    color: "#1d4ed8",
  },
  statusDone: {
    backgroundColor: "#dcfce7",
    color: "#16a34a",
  },
  // Priority badges
  priorityBadge: {
    fontSize: 8,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 3,
    alignSelf: "flex-start",
  },
  priorityLow: {
    backgroundColor: "#f0fdf4",
    color: "#15803d",
  },
  priorityMedium: {
    backgroundColor: "#fffbeb",
    color: "#b45309",
  },
  priorityHigh: {
    backgroundColor: "#fef2f2",
    color: "#dc2626",
  },
  // Empty state
  emptyState: {
    textAlign: "center",
    color: "#94a3b8",
    paddingVertical: 24,
    fontSize: 11,
  },
  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: {
    fontSize: 8,
    color: "#94a3b8",
  },
});

// --- Helpers ---

const statusLabels: Record<string, string> = {
  todo: "A Fazer",
  "in-progress": "Em Andamento",
  done: "Concluida",
};

const priorityLabels: Record<string, string> = {
  low: "Baixa",
  medium: "Media",
  high: "Alta",
};

const projectStatusLabels: Record<string, string> = {
  active: "Ativo",
  archived: "Arquivado",
};

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "-";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function getStatusStyle(status: string) {
  switch (status) {
    case "in-progress":
      return styles.statusInProgress;
    case "done":
      return styles.statusDone;
    default:
      return styles.statusTodo;
  }
}

function getPriorityStyle(priority: string) {
  switch (priority) {
    case "high":
      return styles.priorityHigh;
    case "medium":
      return styles.priorityMedium;
    default:
      return styles.priorityLow;
  }
}

// --- Component ---

export function ProjectReportDocument({
  project,
  tasks,
  stats,
}: ProjectReportProps) {
  const generatedAt = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.projectName}>{project.name}</Text>
          {project.description && (
            <Text style={styles.projectDescription}>
              {project.description}
            </Text>
          )}
          <View style={styles.headerMeta}>
            <Text style={styles.headerMetaText}>
              Status: {projectStatusLabels[project.status] ?? project.status}
            </Text>
            <Text style={styles.headerMetaText}>
              Gerado em: {generatedAt}
            </Text>
          </View>
        </View>

        {/* Stats Summary */}
        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Resumo</Text>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total de Tarefas</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: "#16a34a" }]}>
                {stats.completed}
              </Text>
              <Text style={styles.statLabel}>Concluidas</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: "#2563eb" }]}>
                {stats.inProgress}
              </Text>
              <Text style={styles.statLabel}>Em Andamento</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statValue, { color: "#dc2626" }]}>
                {stats.overdue}
              </Text>
              <Text style={styles.statLabel}>Atrasadas</Text>
            </View>
          </View>
        </View>

        {/* Tasks Table */}
        <View style={styles.tableSection}>
          <Text style={styles.tableTitle}>Tarefas</Text>

          {/* Table Header */}
          <View style={styles.tableHeader}>
            <View style={styles.colTask}>
              <Text style={styles.tableHeaderText}>Tarefa</Text>
            </View>
            <View style={styles.colStatus}>
              <Text style={styles.tableHeaderText}>Status</Text>
            </View>
            <View style={styles.colPriority}>
              <Text style={styles.tableHeaderText}>Prioridade</Text>
            </View>
            <View style={styles.colAssignee}>
              <Text style={styles.tableHeaderText}>Responsavel</Text>
            </View>
            <View style={styles.colDueDate}>
              <Text style={styles.tableHeaderText}>Prazo</Text>
            </View>
          </View>

          {/* Table Rows */}
          {tasks.length === 0 ? (
            <Text style={styles.emptyState}>
              Nenhuma tarefa encontrada para este projeto.
            </Text>
          ) : (
            tasks.map((task, index) => (
              <View
                key={index}
                style={[
                  styles.tableRow,
                  index % 2 === 0 ? styles.tableRowEven : {},
                ]}
              >
                <View style={styles.colTask}>
                  <Text style={styles.tableCell}>{task.title}</Text>
                </View>
                <View style={styles.colStatus}>
                  <Text
                    style={[
                      styles.statusBadge,
                      getStatusStyle(task.status),
                    ]}
                  >
                    {statusLabels[task.status] ?? task.status}
                  </Text>
                </View>
                <View style={styles.colPriority}>
                  <Text
                    style={[
                      styles.priorityBadge,
                      getPriorityStyle(task.priority),
                    ]}
                  >
                    {priorityLabels[task.priority] ?? task.priority}
                  </Text>
                </View>
                <View style={styles.colAssignee}>
                  <Text style={styles.tableCell}>
                    {task.assignee_name ?? "-"}
                  </Text>
                </View>
                <View style={styles.colDueDate}>
                  <Text style={styles.tableCell}>
                    {formatDate(task.due_date)}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Gerado por Olympus</Text>
          <Text
            style={styles.footerText}
            render={({ pageNumber, totalPages }) =>
              `Pagina ${pageNumber} de ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
