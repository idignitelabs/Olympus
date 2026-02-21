import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

interface MetricsData {
  period: string;
  tasksCompleted: number;
  tasksCreated: number;
  tasksOverdue: number;
  onTimeRate: number;
  meetingsHeld: number;
  tasksByStatus: { name: string; count: number }[];
  tasksByPriority: { name: string; count: number }[];
  topProjects: { name: string; percentage: number; completed: number; total: number }[];
  crmTotal: number;
  crmByStage: { name: string; count: number }[];
}

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: "Helvetica", color: "#1a1a1a" },
  header: { marginBottom: 24, borderBottomWidth: 2, borderBottomColor: "#2563eb", paddingBottom: 12 },
  title: { fontSize: 22, fontFamily: "Helvetica-Bold", color: "#1e293b", marginBottom: 4 },
  subtitle: { fontSize: 10, color: "#64748b" },
  sectionTitle: { fontSize: 14, fontFamily: "Helvetica-Bold", color: "#1e293b", marginBottom: 10, marginTop: 20 },
  statsRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  statBox: { flex: 1, backgroundColor: "#f8fafc", borderRadius: 6, padding: 12, alignItems: "center", borderWidth: 1, borderColor: "#e2e8f0" },
  statValue: { fontSize: 20, fontFamily: "Helvetica-Bold", color: "#2563eb", marginBottom: 2 },
  statLabel: { fontSize: 8, color: "#64748b", textTransform: "uppercase" },
  tableHeader: { flexDirection: "row", backgroundColor: "#1e293b", borderTopLeftRadius: 4, borderTopRightRadius: 4, paddingVertical: 8, paddingHorizontal: 6 },
  tableHeaderText: { fontFamily: "Helvetica-Bold", fontSize: 9, color: "#ffffff" },
  tableRow: { flexDirection: "row", paddingVertical: 7, paddingHorizontal: 6, borderBottomWidth: 1, borderBottomColor: "#e2e8f0" },
  tableRowEven: { backgroundColor: "#f8fafc" },
  tableCell: { fontSize: 9, color: "#334155" },
  col50: { width: "50%" },
  col33: { width: "33.33%" },
  col25: { width: "25%" },
  footer: { position: "absolute", bottom: 30, left: 40, right: 40, borderTopWidth: 1, borderTopColor: "#e2e8f0", paddingTop: 8, flexDirection: "row", justifyContent: "space-between" },
  footerText: { fontSize: 8, color: "#94a3b8" },
});

export function MetricsReportDocument({ data }: { data: MetricsData }) {
  const generatedAt = new Date().toLocaleDateString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Relatorio de Metricas</Text>
          <Text style={styles.subtitle}>Olympus - Periodo: {data.period}</Text>
        </View>

        {/* Executive Summary */}
        <Text style={styles.sectionTitle}>Resumo Executivo</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: "#16a34a" }]}>{data.tasksCompleted}</Text>
            <Text style={styles.statLabel}>Concluidas</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: "#2563eb" }]}>{data.tasksCreated}</Text>
            <Text style={styles.statLabel}>Criadas</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: "#dc2626" }]}>{data.tasksOverdue}</Text>
            <Text style={styles.statLabel}>Atrasadas</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: "#8b5cf6" }]}>{data.onTimeRate}%</Text>
            <Text style={styles.statLabel}>No Prazo</Text>
          </View>
        </View>

        {/* Tasks by Status */}
        <Text style={styles.sectionTitle}>Distribuicao por Status</Text>
        <View style={styles.tableHeader}>
          <View style={styles.col50}><Text style={styles.tableHeaderText}>Status</Text></View>
          <View style={styles.col50}><Text style={styles.tableHeaderText}>Quantidade</Text></View>
        </View>
        {data.tasksByStatus.map((item, i) => (
          <View key={i} style={[styles.tableRow, i % 2 === 0 ? styles.tableRowEven : {}]}>
            <View style={styles.col50}><Text style={styles.tableCell}>{item.name}</Text></View>
            <View style={styles.col50}><Text style={styles.tableCell}>{item.count}</Text></View>
          </View>
        ))}

        {/* Tasks by Priority */}
        <Text style={styles.sectionTitle}>Distribuicao por Prioridade</Text>
        <View style={styles.tableHeader}>
          <View style={styles.col50}><Text style={styles.tableHeaderText}>Prioridade</Text></View>
          <View style={styles.col50}><Text style={styles.tableHeaderText}>Quantidade</Text></View>
        </View>
        {data.tasksByPriority.map((item, i) => (
          <View key={i} style={[styles.tableRow, i % 2 === 0 ? styles.tableRowEven : {}]}>
            <View style={styles.col50}><Text style={styles.tableCell}>{item.name}</Text></View>
            <View style={styles.col50}><Text style={styles.tableCell}>{item.count}</Text></View>
          </View>
        ))}

        {/* Top Projects */}
        {data.topProjects.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Top 5 Projetos por Progresso</Text>
            <View style={styles.tableHeader}>
              <View style={styles.col50}><Text style={styles.tableHeaderText}>Projeto</Text></View>
              <View style={styles.col25}><Text style={styles.tableHeaderText}>Progresso</Text></View>
              <View style={styles.col25}><Text style={styles.tableHeaderText}>Tarefas</Text></View>
            </View>
            {data.topProjects.map((item, i) => (
              <View key={i} style={[styles.tableRow, i % 2 === 0 ? styles.tableRowEven : {}]}>
                <View style={styles.col50}><Text style={styles.tableCell}>{item.name}</Text></View>
                <View style={styles.col25}><Text style={styles.tableCell}>{item.percentage}%</Text></View>
                <View style={styles.col25}><Text style={styles.tableCell}>{item.completed}/{item.total}</Text></View>
              </View>
            ))}
          </>
        )}

        {/* CRM */}
        <Text style={styles.sectionTitle}>Metricas CRM</Text>
        <View style={[styles.statsRow, { marginBottom: 8 }]}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{data.crmTotal}</Text>
            <Text style={styles.statLabel}>Total de Contatos</Text>
          </View>
        </View>
        {data.crmByStage.length > 0 && (
          <>
            <View style={styles.tableHeader}>
              <View style={styles.col50}><Text style={styles.tableHeaderText}>Estagio</Text></View>
              <View style={styles.col50}><Text style={styles.tableHeaderText}>Contatos</Text></View>
            </View>
            {data.crmByStage.map((item, i) => (
              <View key={i} style={[styles.tableRow, i % 2 === 0 ? styles.tableRowEven : {}]}>
                <View style={styles.col50}><Text style={styles.tableCell}>{item.name}</Text></View>
                <View style={styles.col50}><Text style={styles.tableCell}>{item.count}</Text></View>
              </View>
            ))}
          </>
        )}

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Gerado por Olympus - {generatedAt}</Text>
          <Text style={styles.footerText} render={({ pageNumber, totalPages }) => `Pagina ${pageNumber} de ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
