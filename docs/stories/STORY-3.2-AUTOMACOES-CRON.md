# Story 3.2 — Automacoes e Cron Jobs

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Media
> **Estimativa:** 2 dias
> **Status:** [x] Concluida
> **Dependencias:** Email notifications (Resend)
> **Data de conclusao:** 2026-02-16

## Objetivo
Automatizar lembretes de prazo e resumos semanais para manter a equipe informada.

## Criterios de Aceitacao

### Lembrete de Tarefas (D-1)
- [x] Cron job diario as 8h (Vercel Cron)
- [x] Identifica tarefas com prazo amanha
- [x] Envia email via Resend para o responsavel
- [x] Template de email com titulo, prioridade e prazo
- [x] Protecao via CRON_SECRET

### Resumo Semanal
- [x] Cron job toda segunda as 9h
- [x] Agrega: tarefas concluidas, criadas, atrasadas, reunioes, novos contatos
- [x] Email HTML com grid de metricas e listas
- [x] Enviado para todos os membros ativos da equipe

## Arquivos Criados
- app/api/cron/task-reminders/route.ts
- app/api/cron/weekly-summary/route.ts
- vercel.json (cron schedules)

## Stack Tecnica
- Vercel Cron (schedule expressions)
- Resend API (email delivery)
- Supabase service role client
