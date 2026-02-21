# Roadmap - Olympus (anteriormente Gestao Ignite)

> Atualizado em: 2026-02-21 (sessao: ZEUS Specialty Chiefs + 4 novos squads scaffolded)
> Metodologia: Fases incrementais, entregando valor a cada etapa.
> Tracking: Progresso detalhado nas stories em `docs/stories/`

---

## Visao Geral das Fases

```
FASE 0 (Concluida)    -> Documentacao + Organizacao
FASE 1 (Concluida)    -> Solidificar MVP + Quick Wins
FASE 2 (Quase pronta) -> CRM + WhatsApp + Calendario (falta deploy Evolution API)
FASE 3 (Quase pronta) -> Dashboard Avancado + Automacoes (Taqtic deferido)
FASE OL (Concluida)   -> Transformacao Olympus: Multi-Business
FASE 4 (Futuro)       -> Atendimento Automatizado + Escala
```

---

## FASE 0 - Documentacao e Estrutura [CONCLUIDA]

**Objetivo:** Organizar o projeto para qualquer pessoa (ou IA) conseguir entender e contribuir.

- [x] PRD v2 completo
- [x] Documento de contexto de negocio
- [x] Roadmap com fases
- [x] Modelo de dados documentado
- [x] Arquitetura tecnica documentada
- [x] Guia de contribuicao
- [x] README atualizado

**Entrega:** Projeto documentado e organizado profissionalmente.

---

## FASE 1 - Solidificar MVP + Quick Wins [CONCLUIDA]

**Objetivo:** Resolver as lacunas do MVP atual e adicionar melhorias rapidas de alto impacto.

### 1.1 Completar CRUD de Projetos [CONCLUIDO]
- [x] Pagina de detalhe do projeto (/projects/[id])
- [x] Editar projeto (nome, descricao, status, datas)
- [x] Excluir/arquivar projeto
- [x] Visualizar reunioes e tarefas do projeto

### 1.2 Melhorias no Kanban [CONCLUIDO]
- [x] Comentarios por tarefa (UI para tabela existente)
- [x] Subtarefas/checklist (tabela subtasks, componente UI, API route)
- [x] Filtros (projeto, responsavel, prioridade)
- [x] Busca por texto
- [x] Visualizacao em lista (toggle lista/kanban)

### 1.3 Melhorias em Reunioes [CONCLUIDO]
- [x] Editar reuniao (titulo, data, projeto)
- [x] Resumo automatico via IA (alem de tarefas)
- [x] Busca em transcricoes

### 1.4 UX/UI [CONCLUIDO]
- [x] Dark mode (next-themes)
- [x] Loading states consistentes em todas as paginas
- [x] Paginacao server-side em /api/tasks
- [x] Tratamento de estados vazios (empty states)
- [x] Refatorar componentes grandes (review page, kanban page)

### 1.5 Qualidade de Codigo [CONCLUIDO]
- [x] Extrair componentes reutilizaveis (TaskFilterBar, TaskListView)
- [x] Remover duplicacao do prompt de IA (centralizado em lib/ai/prompts.ts)
- [x] Adicionar constantes para limites (lib/constants.ts)
- [x] Adicionar testes (Vitest) - 34 testes passando
- [x] Configurar CI/CD com GitHub Actions (lint + typecheck + testes)

**Entrega:** Sistema de gestao de projetos e tarefas robusto e polido.

---

## FASE 2 - CRM + WhatsApp + Calendario [EM ANDAMENTO]

**Objetivo:** Adicionar os 3 modulos mais impactantes para o negocio.

### 2.1 CRM Basico [CONCLUIDO] → `docs/stories/STORY-2.1-CRM.md`
- [x] Schema de banco: contacts, interactions, pipelines, pipeline_stages
- [x] Pagina /crm com lista de contatos
- [x] Cadastro de contato (nome, email, telefone, instagram, tags, origem)
- [x] Pipeline visual (estilo Kanban)
- [x] Estagios customizaveis
- [x] Detalhes do contato com historico de interacoes
- [x] Importar/exportar CSV
- [x] Filtros e busca

### 2.2 WhatsApp para Equipe [~] Em Andamento → `docs/stories/STORY-2.2-WHATSAPP.md`
- [x] Escolher e configurar provedor de API (Evolution API - self-hosted)
- [x] Client implementado com graceful fallback
- [ ] Configurar servidor Evolution API (self-hosted) → Guia em docs/guides/EVOLUTION-API-SETUP.md
- [x] Cadastro dos numeros da equipe (via /settings > Equipe)
- [x] Notificacao: tarefa atribuida (via /api/notifications)
- [x] Notificacao: tarefa proxima do prazo (D-1) + atrasada (via cron)
- [x] Notificacao: resumo pos-reuniao (via meetings/[id]/process)
- [x] Configuracao de preferencias por usuario (via /profile)
- [x] API route: POST /api/notifications + POST /api/whatsapp

### 2.3 Calendario [CONCLUIDO] → `docs/stories/STORY-2.3-CALENDARIO.md`
- [x] Pagina /calendar
- [x] Visualizacao mes/semana
- [x] Mostrar: reunioes agendadas, prazos de tarefas, eventos
- [x] Criar evento manual
- [x] Integracao leitura Google Calendar (via API)
- [x] Integracao escrita Google Calendar (criar eventos)
- [x] Cores por tipo de evento

### Bonus: Gantt Chart [CONCLUIDO]
- [x] Pagina /projects/gantt com chart interativo
- [x] Drag/resize de tarefas
- [x] Dependencias entre tarefas (e2s, e2e, s2s, s2e)
- [x] Migration 007_gantt_support.sql

**Entrega:** Sistema completo de gestao com CRM, notificacoes e calendario.

---

## FASE 3 - Dashboard Avancado + Automacoes [EM ANDAMENTO]

**Objetivo:** Metricas, relatorios e automacoes que aumentam produtividade.

### 3.1 Dashboard de Metricas [CONCLUIDO] → `docs/stories/STORY-3.1-DASHBOARD-GRAFICOS.md`
- [x] Instalar biblioteca de graficos (Recharts)
- [x] Grafico: status de tarefas (pizza)
- [x] Grafico: distribuicao por prioridade (barras)
- [x] Grafico: tarefas por semana (area)
- [x] Grafico: contatos do CRM (pizza)

### 3.2 Automacoes e Cron [CONCLUIDO] → `docs/stories/STORY-3.2-AUTOMACOES-CRON.md`
- [x] Cron: lembrete diario de tarefas pendentes (diario 8h via Vercel Cron)
- [x] Cron: resumo semanal de produtividade (segunda 9h via Vercel Cron)

### 3.3 Relatorios PDF [CONCLUIDO] → `docs/stories/STORY-3.3-RELATORIOS-PDF.md`
- [x] Exportar relatorio de projeto (PDF via @react-pdf/renderer - GET /api/reports/project/[id])

### 3.4 IA no CRM [CONCLUIDO] → `docs/stories/STORY-3.4-IA-CRM.md`
- [x] Sugestoes de proxima acao para contatos do CRM (Gemini)
- [x] Email via Resend API (implementado, necessita API key em producao)

### 3.5 Dashboard Avancado [CONCLUIDO] → `docs/stories/STORY-3.5-DASHBOARD-AVANCADO.md`
- [x] Grafico: progresso por projeto
- [x] Grafico: funil do CRM
- [x] Filtro de periodo (7d, 30d, 90d)
- [x] Cards com metricas de produtividade

### 3.6 Relatorios e Exportacoes [CONCLUIDO] → `docs/stories/STORY-3.6-RELATORIOS-EXPORTACOES.md`
- [x] Relatorio semanal automatico (gerado por cron - segunda 9:30h)
- [x] Exportar ata de reuniao (PDF - GET /api/reports/meeting/[id])
- [x] Exportar relatorio de tarefas (CSV - GET /api/reports/tasks/csv)
- [x] Exportar metricas (PDF - GET /api/reports/metrics)

### 3.7 Automacoes Avancadas [PARCIAL] → `docs/stories/STORY-3.7-AUTOMACOES-AVANCADAS.md`
- [ ] ~~Integracao Taqtic automatica~~ (deferido para Fase 4 - API nao disponivel)
- [x] Auto-mover tarefa para "atrasada" quando passa do prazo
- [x] Follow-up automatico de tarefas sem atualizacao (7+ dias - quarta 10h)

### 3.8 IA Avancada: Insights e Previsoes [CONCLUIDO] → `docs/stories/STORY-3.8-IA-AVANCADA.md`
- [x] Insights automaticos baseados em metricas (Gemini + cron diario 7h)
- [x] Previsao de conclusao de projetos (GET /api/projects/[id]/forecast)

### 3.9 Perfil e Preferencias [CONCLUIDO] → `docs/stories/STORY-3.9-PERFIL-PREFERENCIAS.md`
- [x] Perfil de usuario (foto, nome, preferencias - /profile)
- [x] Configuracao de preferencias de notificacao por usuario

### 3.10 Infraestrutura e Qualidade [CONCLUIDO] → `docs/stories/STORY-3.10-INFRAESTRUTURA-QUALIDADE.md`
- [x] Historico de alteracoes em tarefas (audit log + timeline UI)
- [x] Dependencia entre tarefas *(antecipado via Gantt)*
- [x] Tarefas recorrentes (diaria, semanal, quinzenal, mensal + cron)
- [x] Supabase Realtime (hook useRealtimeSubscription)
- [x] Rate limiting nas APIs (in-memory + middleware helper)
- [x] Error tracking (Sentry configs + Error Boundary)

**Entrega:** Sistema inteligente com metricas, relatorios e automacoes.

---

## FASE OL - Transformacao Olympus: Multi-Business [CONCLUIDA]

**Objetivo:** Transformar Gestao Ignite em Olympus - plataforma unificada de gestao multi-business (Ignite + Timo).

### OL.1 Database Foundation [CONCLUIDO] → `docs/stories/STORY-OL-OLYMPUS.md`
- [x] Migration 011_olympus_businesses.sql
- [x] Tabelas: businesses, business_members, project_businesses, meeting_businesses
- [x] business_id em 8 tabelas existentes (projects, meetings, tasks, calendar_events, contacts, pipelines, ai_insights, audit_log)
- [x] Seed: Ignite (#f97316) + Timo (#3b82f6)
- [x] Migracao de dados existentes para Ignite
- [x] Types database.ts atualizados
- [x] Validations.ts com schemas de business

### OL.2 Business Context + UI Shell [CONCLUIDO]
- [x] BusinessProvider (contexts/business-context.tsx)
- [x] BusinessSwitcher no header (3 modos: Ignite, Timo, Olympus)
- [x] Sidebar dinamica (branding + navegacao por modo)
- [x] API CRUD para businesses + members
- [x] Persistencia em localStorage + query param ?b=slug

### OL.3 API Route Scoping [CONCLUIDO]
- [x] business-utils.ts (getBusinessIdFromRequest + applyBusinessFilter)
- [x] 25 API routes atualizadas com filtro de business_id
- [x] Cron routes iterando por negocio
- [x] POST routes incluindo business_id

### OL.4 Frontend Data Hooks [CONCLUIDO]
- [x] use-business-fetch.ts (useBusinessUrl + useBusinessId)
- [x] 5 hooks atualizados (tasks, meetings, projects, gantt, team)
- [x] 6 paginas atualizadas (dashboard, tasks, meetings, projects, crm, calendar)
- [x] business-badge.tsx para visao unificada

### OL.5 Olympus Dashboard [CONCLUIDO]
- [x] Meta-dashboard com KPIs lado a lado por negocio
- [x] Graficos comparativos (Recharts)
- [x] Quick links para cada negocio

### OL.6 Cross-Business [CONCLUIDO]
- [x] APIs para project_businesses e meeting_businesses
- [x] MultiBusinessSelect component
- [x] Reunioes e projetos podem pertencer a multiplos negocios

### OL.7 Rebranding [CONCLUIDO]
- [x] Metadata (layout.tsx, login page)
- [x] Sidebar branding
- [x] package.json name: "olympus"
- [x] Email templates (cron routes)
- [x] PDF reports footers

**Entrega:** Plataforma Olympus gerenciando Ignite + Timo com visao unificada.

**PENDENTE:** Rodar migration 011_olympus_businesses.sql no Supabase SQL Editor.

---

## FASE 4 - Atendimento Automatizado + Escala [FUTURO]

**Objetivo:** Expandir para atendimento ao publico e preparar para crescimento.

### 4.1 Atendimento Automatizado
- [ ] Base de conhecimento (perguntas frequentes)
- [ ] Chatbot simples para FAQ
- [ ] Integracao Instagram DM (quando API disponivel)
- [ ] Triagem: responder automaticamente ou encaminhar
- [ ] Metricas de atendimento

### 4.2 Preparacao para Escala
- [x] Multi-business (implementado na Fase OL)
- [ ] Roles e permissoes granulares
- [ ] Onboarding flow para novos usuarios
- [ ] API publica documentada
- [ ] Webhooks para integracao externa

### 4.3 Integracao com Timo
- [x] Dashboard compartilhado de metricas (Painel Olympus)
- [ ] Leads do Timo fluem para o CRM
- [ ] Feedback de usuarios do Timo como tarefas

---

## AIOS — Squads & Agentes [EM ANDAMENTO]

**Objetivo:** Formalizar a estrutura organizacional de agentes IA (squads) para Ignite e Timo.

### Briefings de Negocio
- [x] Briefing Timo (completo - `businesses/timo/briefing.md`)
- [x] Briefing Ignite (completo - `businesses/ignite/briefing.md`) — *atualizado 2026-02-21*

### ZEUS Specialty Chiefs (aios-core)
- [x] copy-chief — 24 copywriters, Tier 0-3 + Hopkins audit + 30 Triggers
- [x] story-chief — 12 storytellers, Tier 0-2 + Quality Check
- [x] traffic-masters-chief — 7 especialistas paid traffic, Tier 0-2
- [x] cyber-chief — 6 especialistas cybersecurity (red/blue team, AppSec, governance)
- [x] data-chief — 6 especialistas data intelligence (CLV, growth, CS, community)
- [x] design-chief — 8 especialistas design (brand, DesignOps, systems, photo)
- [x] legal-chief — 7 especialistas juridicos BR (contratos, tax, labor, LGPD)

### Squads Operacionais
- [x] Sales Squad (copy-chief, story-chief, traffic-masters) — `squads/sales-squad/` — 3 agentes, tasks, templates, checklists
- [x] Cybersecurity Squad — `squads/cybersecurity/` — 30 tasks, 2 checklists, 1 data — *criado 2026-02-21*
- [x] Data Squad — `squads/data/` — 11 tasks, 3 templates, 2 checklists, 1 data — *criado 2026-02-21*
- [x] Design Squad — `squads/design/` — 16 tasks, 1 data — *criado 2026-02-21*
- [x] Legal Squad — `squads/legal/` — 8 tasks, 6 checklists, 1 data (KB juridica BR) — *criado 2026-02-21*

### Infraestrutura AIOS
- [x] `.aios/gotchas.json` — 10 gotchas cobrindo todos os dominios — *criado 2026-02-21*
- [x] `.aios-core/core-config.yaml` — configuracao do framework
- [x] `.aios-core/data/technical-preferences.md` — preferencias tecnicas

### Squads Propostas (aguardando criacao)
- [ ] Content Squad (content-strategist, social-media-manager)
- [ ] Growth Squad (growth-hacker, product-marketer, community-manager)
- [ ] Ops Squad (ops-chief, finance-chief, client-success)
- [ ] Tech Squad (formalizar dev, architect, devops, ux-designer)

### Proximos Passos AIOS
- Criar persona files detalhados para cada chief (`.claude/commands/{Squad}/agents/`)
- Criar squads propostas restantes (Content, Growth, Ops, Tech)
- Popular gotchas.json com descobertas reais de cada sessao

---

## Decisoes Tecnicas

| Decisao | Status | Resultado |
|---------|--------|-----------|
| Auth | Decidido | NextAuth v5 com Google OAuth + JWT |
| DB | Decidido | Supabase (PostgreSQL) com RLS |
| UI | Decidido | shadcn/ui + Radix + Tailwind CSS 4 |
| AI | Decidido | Gemini (primario) + Claude (fallback) |
| Transcricao | Decidido | OpenAI Whisper |
| CRM Pipeline | Decidido | HTML5 drag-and-drop nativo |
| Gantt | Decidido | Chart customizado com drag/resize |
| Calendario | Decidido | Implementacao custom (sem lib externa) |
| Provedor WhatsApp API | Decidido | Evolution API (gratis, self-hosted) com graceful fallback |
| Biblioteca de graficos | Decidido | Recharts |
| PDF generation | Decidido | @react-pdf/renderer |
| Cron jobs | Decidido | Vercel Cron (diario 8h + semanal segunda 9h) |
| Email | Decidido | Resend API |
| Testes | Decidido | Vitest + GitHub Actions CI/CD |
| IA CRM | Decidido | Gemini (sugestoes de proxima acao) |
| Multi-business | Decidido | Olympus: BusinessProvider + business_id scoping em todas as APIs |
