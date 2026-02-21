# Story OL - Transformacao Olympus: Multi-Business

> **Status:** [x] Concluida
> **Fase:** OL (Olympus)
> **Data:** 2026-02-21
> **Objetivo:** Transformar Gestao Ignite em Olympus - plataforma unificada de gestao multi-business

---

## Contexto

O usuario e seu socio gerenciam dois negocios simultaneamente:
- **Ignite** - Agencia de Marketing Digital
- **Timo** - SaaS (Plataforma Timo)

Precisavam de uma ferramenta unica (Olympus) que gerencie ambos, com reunioes unificadas, visao consolidada de tarefas, calendario e metricas.

**Relacao entre negocios:**
- Ignite faz marketing da Dra. Carolina, do Timo e de outros clientes
- Projetos de marketing do Timo pertencem a AMBOS os negocios
- Ignite tera outros clientes no futuro

---

## Tarefas

### Fase 1: Database Foundation
- [x] Criar migration `011_olympus_businesses.sql`
- [x] Tabela `businesses` (id, name, slug, color, logo_url, is_active)
- [x] Tabela `business_members` (business_id, user_id, team_member_id, role)
- [x] Tabela `project_businesses` (junction - projetos multi-business)
- [x] Tabela `meeting_businesses` (junction - reunioes multi-business)
- [x] Adicionar `business_id` (nullable) em: projects, meetings, tasks, calendar_events, contacts, pipelines, ai_insights, audit_log
- [x] Seed: Ignite (#f97316) + Timo (#3b82f6)
- [x] UPDATE todos os dados existentes para Ignite
- [x] Mapear team_members como members de ambos
- [x] Atualizar `types/database.ts` com Business, BusinessMember, ProjectBusiness, MeetingBusiness
- [x] Atualizar `lib/validations.ts` com schemas de business

### Fase 2: Business Context + UI Shell
- [x] Criar `contexts/business-context.tsx` (BusinessProvider)
- [x] Criar `components/layout/business-switcher.tsx`
- [x] Criar API CRUD: `app/api/businesses/route.ts`
- [x] Criar API: `app/api/businesses/[id]/route.ts`
- [x] Criar API: `app/api/businesses/[id]/members/route.ts`
- [x] Atualizar `app/(dashboard)/providers.tsx` com BusinessProvider
- [x] Atualizar `components/layout/header.tsx` com BusinessSwitcher
- [x] Atualizar `components/layout/sidebar.tsx` com branding + nav dinamica

### Fase 3: API Route Scoping
- [x] Criar `lib/business-utils.ts` (getBusinessIdFromRequest + applyBusinessFilter)
- [x] Atualizar 7 routes prioritarias (projects, tasks, meetings, contacts, pipelines, calendar, dashboard/stats)
- [x] Atualizar 9 routes secundarias (bulk-create, imports/exports, gantt, google calendar, insights)
- [x] Atualizar 9 routes de cron/reports/team (iteracao por business nos crons)

### Fase 4: Frontend Data Hooks
- [x] Criar `hooks/use-business-fetch.ts` (useBusinessUrl + useBusinessId)
- [x] Criar `components/shared/business-badge.tsx`
- [x] Atualizar hooks: use-tasks, use-meetings, use-projects, use-gantt-data
- [x] Atualizar paginas: dashboard, tasks, meetings, projects, crm, calendar

### Fase 5: Olympus Dashboard
- [x] Criar `components/dashboard/olympus-dashboard.tsx`
- [x] KPIs lado a lado por negocio (tarefas, reunioes, projetos)
- [x] Graficos comparativos (Recharts BarChart)
- [x] Quick links para cada negocio
- [x] Integrar no dashboard page (detectar modo Olympus)

### Fase 6: Cross-Business
- [x] Criar `components/shared/multi-business-select.tsx`
- [x] Criar API: `app/api/projects/[id]/businesses/route.ts`
- [x] Criar API: `app/api/meetings/[id]/businesses/route.ts`
- [x] Atualizar criacao de reuniao com business_id

### Fase 7: Rebranding
- [x] `app/layout.tsx` - metadata (Olympus)
- [x] `app/(auth)/login/page.tsx` - branding
- [x] `package.json` - name: "olympus"
- [x] Email templates (4 cron routes + notifications)
- [x] PDF reports (3 report generators)

---

## Arquivos Criados

| Arquivo | Descricao |
|---------|-----------|
| `lib/supabase/migrations/011_olympus_businesses.sql` | Migration completa |
| `contexts/business-context.tsx` | Provider multi-business |
| `components/layout/business-switcher.tsx` | Dropdown switcher |
| `components/shared/business-badge.tsx` | Badge colorido por negocio |
| `components/shared/multi-business-select.tsx` | Seletor multi-business |
| `components/dashboard/olympus-dashboard.tsx` | Meta-dashboard |
| `hooks/use-business-fetch.ts` | Hooks de URL/ID por business |
| `lib/business-utils.ts` | Helpers server-side |
| `app/api/businesses/route.ts` | CRUD businesses |
| `app/api/businesses/[id]/route.ts` | GET/PATCH/DELETE business |
| `app/api/businesses/[id]/members/route.ts` | Membros do business |
| `app/api/projects/[id]/businesses/route.ts` | Projetos cross-business |
| `app/api/meetings/[id]/businesses/route.ts` | Reunioes cross-business |

## Arquivos Modificados

| Arquivo | Mudanca |
|---------|---------|
| `types/database.ts` | +Business, BusinessMember, business_id em 6 interfaces |
| `lib/validations.ts` | +schemas business |
| `app/(dashboard)/providers.tsx` | +BusinessProvider |
| `components/layout/header.tsx` | +BusinessSwitcher |
| `components/layout/sidebar.tsx` | Branding + nav dinamica |
| `app/layout.tsx` | Metadata Olympus |
| `app/(auth)/login/page.tsx` | Branding Olympus |
| `package.json` | name: "olympus" |
| 25 API routes | business_id filtering |
| 5 hooks | useBusinessUrl injection |
| 6 pages | business context in fetches |
| 7 cron/report routes | per-business iteration |
| 4 email templates | Olympus branding |
| 3 PDF generators | Olympus footer |

---

## Pendencias

- [ ] **Rodar migration 011_olympus_businesses.sql no Supabase SQL Editor**
- [ ] Verificar que dados existentes foram migrados para Ignite
- [ ] Testar switcher entre Ignite/Timo/Olympus na UI

---

## Verificacao

- [x] `npm run build` passa sem erros
- [x] TypeScript compila sem erros
- [ ] Migration executada no Supabase
- [ ] Switcher funciona na UI
- [ ] Dados filtrados corretamente por negocio
