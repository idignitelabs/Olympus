# Story 3.7 — Automacoes Avancadas

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Media
> **Complexidade:** Media
> **Estimativa:** 2-3 dias
> **Status:** [~] Em Andamento
> **Dependencias:** Story 3.2 (Cron)
> **Data de conclusao:** 2026-02-16 (parcial)

## Objetivo
Implementar automacoes inteligentes para mover tarefas atrasadas, fazer follow-up de tarefas paradas e integrar com Taqtic.

## Criterios de Aceitacao

### Auto-mover Tarefa para "Atrasada"
- [x] Tarefa recebe flag "notified_overdue_at" quando prazo passa
- [x] Logica integrada ao cron task-reminders (diario 8h)
- [x] Status visual alterado na UI (badge vermelho)

### Follow-up de Tarefas Sem Atualizacao
- [x] Cron job toda quarta as 10h (Vercel Cron)
- [x] Identifica tarefas nao concluidas sem atualizacao ha 7+ dias
- [x] Envia email para responsavel listando tarefas paradas
- [x] Email mostra dias sem atualizacao
- [x] Protecao via CRON_SECRET

### Integracao Taqtic Automatica
- [ ] Pesquisar API do Taqtic (nao disponivel publicamente)
- [ ] Decidir fluxo de integracao (diferido para Fase 4)

## Implementacao

### Arquivos Criados
- `app/api/cron/stale-tasks/route.ts` - Follow-up de tarefas paradas (7+ dias sem update)

### Arquivo Modificado
- `vercel.json` - Adiciona schedule para stale-tasks (quarta 10h)
- `app/api/cron/task-reminders/route.ts` - Marca tarefas como notified_overdue_at

## Stack Tecnica
- Vercel Cron (agendamento de follow-ups)
- Resend API (envio de emails)
- Supabase (query com lt + is null para tarefas paradas)

## Notas
- Follow-up usa campo updated_at para detectar inatividade
- Evita enviar notificacao duplicada usando notified_overdue_at
- Integracao Taqtic diferida para Fase 4 (API nao disponivel publicamente)
- Tarefas atrasadas aparecem com badge vermelho na UI do Kanban
- Email de follow-up inclui links diretos para /tasks
