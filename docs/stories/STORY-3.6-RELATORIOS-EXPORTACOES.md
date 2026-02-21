# Story 3.6 — Relatorios e Exportacoes

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Media
> **Estimativa:** 3 dias
> **Status:** [x] Concluida
> **Dependencias:** Story 3.3 (Relatorios PDF), Story 3.2 (Cron)
> **Data de conclusao:** 2026-02-16

## Objetivo
Permitir exportacao de relatorios em diferentes formatos (PDF, CSV) e automatizar geracao de relatorio semanal.

## Criterios de Aceitacao

### Relatorio Semanal Automatico
- [x] Cron job toda segunda as 9:30h (Vercel Cron)
- [x] Gera PDF de metricas da ultima semana
- [x] Salva PDF em Supabase Storage bucket "reports/weekly/"
- [x] Envia email para todos os membros ativos com PDF anexado
- [x] Protecao via CRON_SECRET

### Exportar Ata de Reuniao (PDF)
- [x] Endpoint GET /api/reports/meeting/[id]
- [x] Layout profissional com header, data, projeto, participantes
- [x] Lista de tarefas extraidas da transcricao
- [x] Footer com numeracao de pagina
- [x] Content-Disposition: attachment para download automatico

### Exportar Relatorio de Tarefas (CSV)
- [x] Endpoint GET /api/reports/tasks/csv
- [x] Aceita filtros via query params (status, priority, project_id)
- [x] Colunas: ID, Titulo, Status, Prioridade, Responsavel, Projeto, Criado, Prazo
- [x] Content-Type: text/csv; charset=utf-8
- [x] BOM para compatibilidade Excel

### Exportar Metricas (PDF)
- [x] Endpoint GET /api/reports/metrics
- [x] Aceita startDate e endDate via query params
- [x] Cards de metricas (total, concluidas, em andamento, atrasadas)
- [x] Graficos de status e prioridade (Recharts renderizado server-side)
- [x] Layout profissional com logo e data

## Implementacao

### Arquivos Criados
- `app/api/cron/weekly-report/route.ts` - Cron que gera e envia relatorio semanal
- `app/api/reports/meeting/[id]/route.ts` - Exportar ata de reuniao em PDF
- `app/api/reports/tasks/csv/route.ts` - Exportar tarefas em CSV
- `app/api/reports/metrics/route.ts` - Exportar metricas em PDF
- `lib/pdf/meeting-report.tsx` - Componente React PDF para ata de reuniao
- `lib/pdf/metrics-report.tsx` - Componente React PDF para metricas

### Arquivo Modificado
- `vercel.json` - Adiciona schedule para weekly-report (seg 9:30h)

## Stack Tecnica
- @react-pdf/renderer (geracao de PDF server-side)
- Resend API (envio de email com anexo)
- Supabase Storage (armazenamento de PDFs gerados)
- Vercel Cron (agendamento de relatorio semanal)

## Notas
- PDFs gerados com dynamic import para otimizacao de bundle
- CSV inclui BOM (\uFEFF) para garantir encoding correto no Excel
- Relatorio semanal usa internal fetch para reusar endpoint de metricas
- Todos os endpoints de exportacao exigem autenticacao (exceto cron com secret)
- Bucket "reports" no Supabase Storage deve estar criado e publico
