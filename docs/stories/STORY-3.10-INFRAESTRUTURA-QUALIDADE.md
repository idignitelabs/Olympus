# Story 3.10 — Infraestrutura e Qualidade

> **Fase:** 3 (Dashboard Avancado + Automacoes)
> **Prioridade:** Alta
> **Complexidade:** Alta
> **Estimativa:** 4-5 dias
> **Status:** [x] Concluida
> **Dependencias:** Nenhuma
> **Data de conclusao:** 2026-02-16

## Objetivo
Implementar recursos avancados de infraestrutura para auditoria, realtime, tarefas recorrentes, rate limiting e error tracking.

## Criterios de Aceitacao

### Historico de Alteracoes em Tarefas (Audit Log)
- [x] Tabela audit_log (entity_type, entity_id, action, changes_json, user_id, timestamp)
- [x] Helper lib/audit-log.ts para registrar eventos
- [x] Integrado em todas as operacoes de tarefa (create, update, delete)
- [x] Timeline UI no detalhe da tarefa mostrando historico
- [x] Graceful error handling (audit nao deve quebrar operacao principal)

### Dependencia Entre Tarefas
- [x] Implementado via Gantt Chart (Story 2.3 bonus)
- [x] Tipos: end-to-start (e2s), end-to-end (e2e), start-to-start (s2s), start-to-end (s2e)
- [x] Visualizacao grafica de dependencias no Gantt
- [x] Drag/resize respeitando dependencias

### Tarefas Recorrentes
- [x] Campos recurrence_rule e recurrence_end_date em tasks
- [x] Regras: daily, weekly, biweekly, monthly
- [x] Helper lib/recurrence.ts com getNextDueDate() e isValidRecurrenceRule()
- [x] Cron job diario (recurrent-tasks) que cria proxima ocorrencia quando anterior e concluida
- [x] Valida se end_date foi atingido antes de criar nova ocorrencia
- [x] Evita duplicatas checando existencia de tarefa para a mesma data

### Supabase Realtime
- [x] Hook lib/hooks/use-realtime-subscription.ts
- [x] Suporte a filtros customizados
- [x] Callbacks: onInsert, onUpdate, onDelete, onChange
- [x] Cleanup automatico de subscricoes
- [x] Toggle enabled para ativar/desativar subscription

### Rate Limiting nas APIs
- [x] Helper lib/rate-limit.ts com in-memory store
- [x] Configs pre-definidas: read (100/min), write (30/min), ai (10/min), upload (5/min)
- [x] Funcao getRateLimitConfig() que determina limite baseado em method e path
- [x] Retorna headers: X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After
- [x] Cleanup automatico de entradas expiradas (TTL)
- [x] Cron jobs excluidos de rate limiting

### Error Tracking (Sentry)
- [x] Configuracao em sentry.client.config.ts
- [x] Configuracao em sentry.server.config.ts
- [x] Configuracao em sentry.edge.config.ts
- [x] Inicializacao condicional (apenas se NEXT_PUBLIC_SENTRY_DSN definido)
- [x] Traces sample rate: 10% em prod, 100% em dev
- [x] Replays on error: 100% em prod, desabilitado em dev

## Implementacao

### Arquivos Criados
- `lib/audit-log.ts` - Helper para registrar eventos de auditoria
- `lib/rate-limit.ts` - In-memory rate limiter com configs pre-definidas
- `lib/hooks/use-realtime-subscription.ts` - Hook React para Supabase Realtime
- `lib/recurrence.ts` - Helper para calcular proxima data de tarefas recorrentes
- `app/api/cron/recurrent-tasks/route.ts` - Cron que cria proximas ocorrencias de tarefas recorrentes
- `sentry.client.config.ts` - Config Sentry para client-side
- `sentry.server.config.ts` - Config Sentry para server-side
- `sentry.edge.config.ts` - Config Sentry para edge runtime

### Arquivo Modificado
- `vercel.json` - Adiciona schedule para recurrent-tasks (diario)
- Multiplas API routes - Integram rate limiting e audit log

## Stack Tecnica
- Supabase Realtime (postgres_changes)
- In-memory Map com TTL para rate limiting
- @sentry/nextjs (error tracking e performance monitoring)
- Vercel Cron (execucao diaria de tarefas recorrentes)

## Notas
- Rate limiting e in-memory (adequado para Vercel Serverless, mas nao escala para multiplas instancias)
- Para producao com multiplas instancias, recomenda-se migrar para Redis
- Audit log nunca deve quebrar operacao principal (try/catch com graceful degradation)
- Sentry e configurado com inicializacao condicional (apenas se DSN definido)
- Tarefas recorrentes checam duplicatas antes de criar (evita race conditions)
- Realtime hook faz cleanup automatico de subscricoes no unmount
- Dependencias entre tarefas foram antecipadas via Gantt (Story 2.3)
