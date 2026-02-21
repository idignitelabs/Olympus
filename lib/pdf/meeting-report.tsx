import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

interface MeetingData {
  title: string;
  date: string;
  project_name: string | null;
  transcription: string | null;
}

interface TaskData {
  title: string;
  priority: string;
  assignee_name: string | null;
  due_date: string | null;
}

interface MeetingReportProps {
  meeting: MeetingData;
  tasks: TaskData[];
}

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica", color: "#1a1a1a" },
  header: { marginBottom: 24, borderBottomWidth: 2, borderBottomColor: "#8b5cf6", paddingBottom: 12 },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", color: "#1e293b", marginBottom: 4 },
  meta: { fontSize: 9, color: "#64748b", marginBottom: 2 },
  sectionTitle: { fontSize: 14, fontFamily: "Helvetica-Bold", color: "#1e293b", marginBottom: 10, marginTop: 16 },
  transcription: { fontSize: 10, color: "#334155", lineHeight: 1.6, marginBottom: 16 },
  tableHeader: { flexDirection: "row", backgroundColor: "#1e293b", borderTopLeftRadius: 4, borderTopRightRadius: 4, paddingVertical: 8, paddingHorizontal: 6 },
  tableHeaderText: { fontFamily: "Helvetica-Bold", fontSize: 9, color: "#ffffff" },
  tableRow: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: "#e2e8f0" },
  tableRowEven: { backgroundColor: "#f8fafc" },
  tableCell: { fontSize: 9, color: "#334155" },
  colTitle: { width: "35%" },
  colPriority: { width: "15%" },
  colAssignee: { width: "25%" },
  colDueDate: { width: "25%" },
  priorityHigh: { fontSize: 8, paddingVertical: 2, paddingHorizontal: 6, borderRadius: 3, backgroundColor: "#fef2f2", color: "#dc2626" },
  priorityMedium: { fontSize: 8, paddingVertical: 2, paddingHorizontal: 6, borderRadius: 3, backgroundColor: "#fffbeb", color: "#b45309" },
  priorityLow: { fontSize: 8, paddingVertical: 2, paddingHorizontal: 6, borderRadius: 3, backgroundColor: "#f0fdf4", color: "#15803d" },
  emptyState: { textAlign: "center", color: "#94a3b8", paddingVertical: 24, fontSize: 11 },
  footer: { position: "absolute", bottom: 30, left: 40, right: 40, borderTopWidth: 1, borderTopColor: "#e2e8f0", paddingTop: 8, flexDirection: "row", justifyContent: "space-between" },
  footerText: { fontSize: 8, color: "#94a3b8" },
});

const priorityLabels: Record<string, string> = { low: "Baixa", medium: "Media", high: "Alta" };

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "-";
  try {
    return new Date(dateStr).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  } catch { return dateStr; }
}

function getPriorityStyle(priority: string) {
  switch (priority) {
    case "high": return styles.priorityHigh;
    case "medium": return styles.priorityMedium;
    default: return styles.priorityLow;
  }
}

export function MeetingReportDocument({ meeting, tasks }: MeetingReportProps) {
  const generatedAt = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{meeting.title}</Text>
          <Text style={styles.meta}>Data: {formatDate(meeting.date)}</Text>
          {meeting.project_name && (
            <Text style={styles.meta}>Projeto: {meeting.project_name}</Text>
          )}
        </View>

        {meeting.transcription && (
          <View>
            <Text style={styles.sectionTitle}>Transcricao</Text>
            <Text style={styles.transcription}>{meeting.transcription}</Text>
          </View>
        )}

        <View>
          <Text style={styles.sectionTitle}>Tarefas Extraidas ({tasks.length})</Text>
          {tasks.length === 0 ? (
            <Text style={styles.emptyState}>Nenhuma tarefa extraida desta reuniao.</Text>
          ) : (
            <>
              <View style={styles.tableHeader}>
                <View style={styles.colTitle}><Text style={styles.tableHeaderText}>Tarefa</Text></View>
                <View style={styles.colPriority}><Text style={styles.tableHeaderText}>Prioridade</Text></View>
                <View style={styles.colAssignee}><Text style={styles.tableHeaderText}>Responsavel</Text></View>
                <View style={styles.colDueDate}><Text style={styles.tableHeaderText}>Prazo</Text></View>
              </View>
              {tasks.map((task, index) => (
                <View key={index} style={[styles.tableRow, index % 2 === 0 ? styles.tableRowEven : {}]}>
                  <View style={styles.colTitle}><Text style={styles.tableCell}>{task.title}</Text></View>
                  <View style={styles.colPriority}>
                    <Text style={getPriorityStyle(task.priority)}>
                      {priorityLabels[task.priority] ?? task.priority}
                    </Text>
                  </View>
                  <View style={styles.colAssignee}><Text style={styles.tableCell}>{task.assignee_name ?? "-"}</Text></View>
                  <View style={styles.colDueDate}><Text style={styles.tableCell}>{formatDate(task.due_date)}</Text></View>
                </View>
              ))}
            </>
          )}
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Gerado por Olympus - {generatedAt}</Text>
          <Text style={styles.footerText} render={({ pageNumber, totalPages }) => `Pagina ${pageNumber} de ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
