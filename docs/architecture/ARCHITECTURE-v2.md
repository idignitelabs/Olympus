# Arquitetura Tecnica - Gestao Ignite v2

> Atualizado em: 2026-02-16

---

## 1. Visao de Alto Nivel

```
┌──────────────────────────────────────────────────────────┐
│                      FRONTEND                             │
│             Next.js 16 (App Router)                      │
│       React 19 + TypeScript + Tailwind + shadcn          │
│                                                           │
│  ┌─────────┐ ┌────────┐ ┌─────┐ ┌───────────┐           │
│  │Dashboard│ │Meetings│ │Tasks│ │  Projects  │           │
│  │(Charts) │ │        │ │     │ │  (PDF)     │           │
│  └─────────┘ └────────┘ └─────┘ └───────────┘           │
│  ┌─────┐ ┌──────────┐ ┌───────────────────────┐         │
│  │ CRM │ │ Calendar │ │ Settings/Notifications│         │
│  │(AI) │ │          │ │                       │         │
│  └─────┘ └──────────┘ └───────────────────────┘         │
└───────────────────────┬──────────────────────────────────┘
                        │ API Routes (REST)
┌───────────────────────┴──────────────────────────────────┐
│                      BACKEND                              │
│             Next.js API Routes                            │
│                                                           │
│  ┌──────────┐ ┌───────────┐ ┌─────────────────┐         │
│  │Auth      │ │ CRUD APIs │ │  AI Pipeline    │         │
│  │NextAuth  │ │ meetings  │ │  Whisper        │         │
│  │Google    │ │ tasks     │ │  Gemini/Claude  │         │
│  │OAuth     │ │ projects  │ │  CRM Suggest    │         │
│  └──────────┘ │ contacts  │ └─────────────────┘         │
│               │ calendar  │                              │
│               │ subtasks  │ ┌─────────────────┐         │
│               │ dashboard │ │ Cron Jobs       │         │
│               └───────────┘ │ task-reminders  │         │
│  ┌──────────────────┐       │ weekly-summary  │         │
│  │ Notificacoes     │       └─────────────────┘         │
│  │ Email + WhatsApp │                                    │
│  └──────────────────┘ ┌─────────────────┐               │
│                        │ PDF Reports     │               │
│                        │ @react-pdf      │               │
│                        └─────────────────┘               │
└───────────────────────┬──────────────────────────────────┘
                        │
┌───────────────────────┴──────────────────────────────────┐
│                 SERVICOS EXTERNOS                         │
│                                                           │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐         │
│  │ Supabase │ │ OpenAI   │ │ Google APIs      │         │
│  │ Postgres │ │ Whisper  │ │ OAuth + Calendar │         │
│  │ Storage  │ │          │ │                  │         │
│  │ Auth     │ │          │ │                  │         │
│  └──────────┘ └──────────┘ └──────────────────┘         │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐         │
│  │ Gemini   │ │ Claude   │ │ Evolution API    │         │
│  │ (IA +    │ │(fallback)│ │ (WhatsApp)       │         │
│  │  CRM AI) │ │          │ │ sendText         │         │
│  └──────────┘ └──────────┘ └──────────────────┘         │
│  ┌──────────┐ ┌──────────────────────────────┐           │
│  │ Resend   │ │ Vercel Cron                  │           │
│  │ (Email)  │ │ task-reminders (diario 08h)  │           │
│  │          │ │ weekly-summary (seg 09h)     │           │
│  └──────────┘ └──────────────────────────────┘           │
└──────────────────────────────────────────────────────────┘
```

---

## 2. Estrutura de Pastas (Target v2)

```
gestao-ignite/
├── app/
│   ├── (auth)/
│   │   └── login/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              # Sidebar + Header
│   │   ├── dashboard/page.tsx      # Dashboard principal
│   │   ├── meetings/
│   │   │   ├── page.tsx            # Lista de reunioes
│   │   │   ├── new/page.tsx        # Upload/texto
│   │   │   └── [id]/
│   │   │       ├── page.tsx        # Detalhe
│   │   │       └── review/page.tsx # Revisao IA
│   │   ├── tasks/page.tsx          # Kanban
│   │   ├── projects/
│   │   │   ├── page.tsx            # Lista
│   │   │   └── [id]/page.tsx       # Detalhe (NOVO)
│   │   ├── crm/                    # NOVO
│   │   │   ├── page.tsx            # Pipeline + lista
│   │   │   └── [id]/page.tsx       # Detalhe contato
│   │   ├── calendar/page.tsx       # NOVO
│   │   └── settings/page.tsx       # NOVO (notificacoes)
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   ├── meetings/
│   │   ├── tasks/
│   │   │   ├── route.ts              # GET (paginado), POST
│   │   │   ├── bulk-create/route.ts
│   │   │   └── [id]/
│   │   │       ├── route.ts          # GET, PATCH, DELETE
│   │   │       ├── subtasks/route.ts # GET, POST, PATCH, DELETE (v2.16)
│   │   │       └── comments/route.ts
│   │   ├── projects/
│   │   ├── contacts/               # NOVO
│   │   │   └── [id]/suggest/route.ts # GET - sugestoes IA (v2.16)
│   │   ├── calendar/               # NOVO
│   │   ├── dashboard/
│   │   │   └── stats/route.ts      # GET - graficos agregados (v2.16)
│   │   ├── notifications/          # NOVO - email + whatsapp (v2.16)
│   │   ├── reports/
│   │   │   └── project/[id]/route.ts # GET - PDF report (v2.16)
│   │   ├── cron/                   # Vercel Cron jobs (v2.16)
│   │   │   ├── task-reminders/route.ts  # Diario 08h
│   │   │   └── weekly-summary/route.ts  # Segunda 09h
│   │   ├── transcribe/
│   │   ├── extract-tasks/
│   │   └── webhooks/               # NOVO (Taqtic, etc.)
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/                     # Sidebar, Header, Providers
│   ├── ui/                         # shadcn/ui (base)
│   ├── meetings/                   # Componentes de reuniao (EXTRAIR)
│   ├── tasks/                      # Componentes de tarefa
│   │   └── subtask-checklist.tsx   # Checklist com optimistic UI (v2.16)
│   ├── projects/                   # Componentes de projeto
│   ├── crm/                        # Componentes do CRM
│   │   ├── ContactFormDialog.tsx
│   │   ├── ContactFilters.tsx
│   │   ├── CrmDashboard.tsx
│   │   ├── ContactCard.tsx
│   │   ├── PipelineBoard.tsx
│   │   ├── InteractionTimeline.tsx
│   │   ├── ImportDialog.tsx
│   │   └── ai-suggestion.tsx       # Sugestoes IA Gemini (v2.16)
│   ├── calendar/                   # Componentes de calendario
│   └── dashboard/                  # Widgets do dashboard
│       └── dashboard-charts.tsx    # 4 graficos Recharts (v2.16)
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   ├── schema.sql              # Schema v1
│   │   └── migrations/
│   │       ├── 003_calendar.sql
│   │       ├── 005_team_members.sql
│   │       ├── 006_crm_tables.sql
│   │       ├── 007_gantt_support.sql
│   │       └── 008_meetings_automation.sql
│   ├── api-clients/
│   │   ├── openai.ts               # Whisper
│   │   ├── gemini.ts               # IA (primary)
│   │   ├── anthropic.ts            # IA (fallback)
│   │   ├── whatsapp.ts             # Evolution API client (v2.16)
│   │   └── google-calendar.ts
│   ├── pdf/                        # NOVO (v2.16)
│   │   └── project-report.tsx      # React PDF components
│   ├── ai/                         # Centralizar prompts
│   │   └── prompts.ts              # Prompts compartilhados
│   ├── auth.ts
│   ├── validations.ts
│   ├── constants.ts                # Limites, configs
│   └── utils.ts
├── types/
│   ├── database.ts                 # Tipos do banco
│   ├── api.ts                      # Tipos de request/response
│   ├── models.ts                   # Tipos de IA
│   └── crm.ts                      # NOVO
├── hooks/                          # NOVO
│   ├── use-tasks.ts
│   ├── use-meetings.ts
│   └── use-contacts.ts
├── tests/                          # Testes automatizados (v2.16)
│   ├── setup.ts                    # Setup Vitest + jsdom
│   └── validations.test.ts        # 34 testes de validacao
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI (v2.16)
├── docs/                           # Documentacao
│   ├── prd/
│   ├── architecture/
│   ├── roadmap/
│   ├── data-model/
│   ├── business/
│   └── guides/
├── middleware.ts
├── vercel.json                     # Configuracao Vercel Cron (v2.16)
├── vitest.config.ts                # Configuracao Vitest (v2.16)
├── package.json
└── tsconfig.json
```

---

## 3. Fluxos Principais

### 3.1 Autenticacao

```
Usuario -> /login -> Google OAuth -> NextAuth callback
    -> JWT gerado -> Cookie httpOnly
    -> Redirect /dashboard
    -> Middleware verifica JWT em todas as rotas /(dashboard)
```

### 3.2 Reuniao -> Tarefas (Fluxo Atual)

```
1. Upload audio OU colar texto
2. Audio -> Supabase Storage -> OpenAI Whisper -> transcricao
3. Texto -> salva direto no banco
4. Usuario clica "Extrair Tarefas"
5. Transcricao -> Gemini (ou Claude fallback) -> JSON estruturado
6. JSON validado com Zod -> salvo em ai_extractions
7. Interface de revisao: aprovar/rejeitar/editar cada tarefa
8. Tarefas aprovadas -> bulk create -> aparecem no Kanban
```

### 3.3 Reuniao -> Tarefas (Fluxo Target - Automatizado)

```
1. Reuniao no Google Meet
2. Taqtic transcreve automaticamente
3. Webhook Taqtic -> POST /api/webhooks/taqtic
4. Sistema cria reuniao + salva transcricao automaticamente
5. IA extrai tarefas + gera resumo automaticamente
6. WhatsApp: envia resumo + tarefas para equipe
7. Equipe revisa tarefas no sistema ou aprova via WhatsApp
```

### 3.4 CRM Pipeline

```
Lead capturado (formulario, manual, import CSV)
    -> Entra no pipeline: "Novo Lead"
    -> Equipe qualifica -> "Qualificado"
    -> Primeira interacao registrada -> "Em Contato"
    -> Converte ou perde -> "Convertido" / "Perdido"

Cada interacao e registrada com tipo e descricao
```

### 3.5 Notificacoes (Email + WhatsApp)

```
Evento no sistema (tarefa atribuida, prazo proximo, etc.)
    -> POST /api/notifications (channels: { whatsapp, email })
    -> Verifica preferencias do usuario (notifications_config)

    Email:
        -> Prioridade 1: Resend API (RESEND_API_KEY)
        -> Prioridade 2: SMTP (SMTP_HOST/USER/PASS) como fallback
        -> Template HTML inline com dados da tarefa

    WhatsApp:
        -> Evolution API client (lib/api-clients/whatsapp.ts)
        -> POST /message/sendText/{instance}
        -> Graceful fallback: se EVOLUTION_API_URL nao configurado, loga no console

    -> Resultado: { whatsapp: boolean, email: boolean }
```

### 3.6 Cron Jobs (Vercel Cron)

```
Configurados em vercel.json:

1. task-reminders (diario 08h - "0 8 * * *")
    -> GET /api/cron/task-reminders
    -> Verifica CRON_SECRET via header Authorization
    -> Usa createServiceRoleClient() (bypassa RLS)
    -> Busca tarefas com due_date = amanha e status != done
    -> Envia lembretes via WhatsApp/Email

2. weekly-summary (segunda 09h - "0 9 * * 1")
    -> GET /api/cron/weekly-summary
    -> Verifica CRON_SECRET via header Authorization
    -> Usa createServiceRoleClient()
    -> Agrega metricas da semana anterior
    -> Envia resumo de produtividade para equipe
```

### 3.7 Subtarefas (Checklist)

```
Tarefa existente no Kanban
    -> Abrir detalhe da tarefa
    -> SubtaskChecklist component carrega GET /api/tasks/[id]/subtasks
    -> Adicionar subtarefa: POST /api/tasks/[id]/subtasks { title }
    -> Marcar/desmarcar: PATCH /api/tasks/[id]/subtasks { subtaskId, completed }
    -> Remover: DELETE /api/tasks/[id]/subtasks?subtaskId=xxx
    -> Optimistic UI: estado atualiza imediatamente, reverte se API falhar
    -> Ordenacao por campo "position" (auto-incrementado)
```

### 3.8 Dashboard com Graficos

```
Dashboard principal (/dashboard)
    -> DashboardCharts component faz GET /api/dashboard/stats
    -> API executa queries agregadas em paralelo no Supabase:
        - Tarefas por status (PieChart)
        - Tarefas por prioridade (BarChart)
        - Tarefas concluidas por semana (AreaChart - ultimas 6 semanas)
        - Contatos CRM por origem (PieChart)
        - Contagem de tarefas atrasadas
    -> 4 graficos renderizados com Recharts 3.7.0
    -> ResponsiveContainer para layout adaptativo
```

### 3.9 Relatorios PDF

```
Pagina de detalhe do projeto (/projects/[id])
    -> Botao "Exportar PDF"
    -> GET /api/reports/project/[id]
    -> API busca projeto + tarefas do Supabase
    -> Dynamic import de @react-pdf/renderer (server-side)
    -> Componente React PDF (lib/pdf/project-report.tsx)
    -> renderToBuffer() gera o PDF no servidor
    -> Retorna Response com Content-Type: application/pdf
```

### 3.10 Sugestoes IA para CRM

```
Detalhe do contato CRM (/crm/[id])
    -> AiSuggestion component faz GET /api/contacts/[id]/suggest
    -> API busca contato + interacoes do Supabase
    -> Monta prompt em portugues com contexto do contato
    -> Envia para Gemini (GoogleGenerativeAI)
    -> Resposta parseada como JSON: { action, channel, urgency, message }
    -> Exibe card com sugestao de proxima acao, canal, urgencia e mensagem
```

---

## 4. Padroes de Codigo

### 4.1 API Routes

Todas as API routes seguem o padrao:

```typescript
export async function METHOD(request: Request) {
  try {
    // 1. Autenticacao
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Nao autorizado' }, { status: 401 });
    }

    // 2. Validacao (Zod)
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Dados invalidos', details: parsed.error }, { status: 400 });
    }

    // 3. Operacao (Supabase)
    const supabase = createServerClient();
    const { data, error } = await supabase.from('table').select('*');
    if (error) throw error;

    // 4. Resposta
    return NextResponse.json({ success: true, data });

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 });
  }
}
```

### 4.2 Componentes

```typescript
// Client components: 'use client' no topo
// Props tipadas com interface
// Estados com useState/useEffect
// Fetching com fetch() nos useEffect
// Toast para feedback (sonner)
// Loading states com Skeleton
```

### 4.3 Validacao

```typescript
// Zod schemas em lib/validations.ts
// Usar .safeParse() nas APIs
// React Hook Form + zodResolver no frontend
```

---

## 5. Decisoes Arquiteturais

| Decisao | Escolha | Alternativa | Motivo |
|---------|---------|-------------|--------|
| Framework | Next.js App Router | SPA (Vite) | SSR, API routes integradas, deploy facil |
| Database | Supabase | PlanetScale, Neon | Auth integrado, Storage, RLS, free tier generoso |
| Auth | NextAuth.js | Supabase Auth direto | Mais flexivel, suporta multiplos provedores |
| IA primaria | Gemini | GPT-4 | Free tier generoso, boa qualidade |
| IA fallback | Claude | - | Qualidade excelente, redundancia |
| UI | shadcn/ui | Material UI, Chakra | Customizavel, nao e dependencia, Tailwind nativo |
| State | useState local | Zustand, Redux | Simples para 3 usuarios, sem estado global complexo |
| Forms | React Hook Form + Zod | Formik | Melhor performance, tipagem com Zod |
| Graficos | Recharts 3.7.0 | Chart.js, D3, Nivo | API declarativa React-friendly, leve, boa documentacao |
| Email | Resend API | SendGrid, Mailgun | API simples, free tier, otimizado para transacional |
| Email fallback | SMTP generico | - | Compatibilidade com provedores existentes |
| WhatsApp | Evolution API | Twilio, Meta Cloud API | Self-hosted, sem custo por mensagem, API REST simples |
| Cron Jobs | Vercel Cron | node-cron, AWS Lambda | Integrado ao deploy, sem infra extra, vercel.json declarativo |
| PDF | @react-pdf/renderer | Puppeteer, jsPDF | Componentes React reutilizaveis, renderToBuffer server-side, sem headless browser |
| IA CRM | Gemini (prompt PT-BR) | OpenAI GPT-4 | Reuso do provider existente, free tier, bom com portugues |
| Testes | Vitest 4.x + @testing-library/react | Jest | Mais rapido, compativel com Vite, ESM nativo, API moderna |
| CI/CD | GitHub Actions | Vercel CI, CircleCI | Integrado ao repositorio, gratuito, 4 quality gates |
| Paginacao | Server-side (Supabase .range()) | Client-side | Performance com datasets grandes, menos memoria no browser |

---

## 6. Seguranca

### Camadas de protecao:
1. **Middleware** - Bloqueia rotas protegidas sem JWT
2. **API Routes** - Verificam session em cada request
3. **Supabase RLS** - Politicas no banco (authenticated)
4. **Zod** - Validacao de input em todas as APIs
5. **HTTPS** - Forcado em producao (Vercel)
6. **CRON_SECRET** - Protecao dos endpoints cron via Bearer token (v2.16)
7. **Service Role Client** - Cron jobs usam `createServiceRoleClient()` para bypass RLS controlado (v2.16)
8. **CI Quality Gates** - Lint + typecheck + testes + build obrigatorios antes de merge (v2.16)

### A implementar:
- Rate limiting (Fase 1)
- Audit log (Fase 3)
- CORS explicito (Fase 1)
- CSP headers (Fase 3)

---

## 7. Deploy

### Atual (Recomendado)
```
Vercel (Frontend + API + Cron)  <->  Supabase (Database + Storage)
          |                               |
          ├── Resend (Email)              |
          ├── Evolution API (WhatsApp)    |
          └── Gemini (IA + CRM AI)        |
```

### Variaveis de ambiente necessarias
Ver `.env.example` para lista completa. Minimo:
- AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET
- NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
- OPENAI_API_KEY, GEMINI_API_KEY
- ANTHROPIC_API_KEY (opcional, fallback)

### Variaveis adicionais (v2.16)
- RESEND_API_KEY - Chave da API Resend para envio de emails
- RESEND_FROM - Endereco remetente (default: `Gestao Ignite <onboarding@resend.dev>`)
- SMTP_HOST, SMTP_USER, SMTP_PASS - Fallback SMTP (opcional)
- EVOLUTION_API_URL - URL da Evolution API para WhatsApp
- EVOLUTION_API_KEY - Chave da Evolution API
- EVOLUTION_INSTANCE - Nome da instancia (default: `gestao-ignite`)
- CRON_SECRET - Secret para proteger endpoints cron (Vercel Cron envia via header)

---

## 8. Referencia de API Routes (v2.16)

### 8.1 Rotas CRUD existentes

| Metodo | Rota | Descricao |
|--------|------|-----------|
| GET/POST | `/api/tasks` | Listar (paginado) / Criar tarefa |
| GET/PATCH/DELETE | `/api/tasks/[id]` | Detalhe / Atualizar / Excluir tarefa |
| POST | `/api/tasks/bulk-create` | Criacao em lote (pos-revisao IA) |
| GET/POST | `/api/tasks/[id]/comments` | Comentarios da tarefa |
| GET/POST/PATCH/DELETE | `/api/meetings` | CRUD de reunioes |
| GET/POST/PATCH/DELETE | `/api/projects` | CRUD de projetos |
| GET/POST/PATCH/DELETE | `/api/contacts` | CRUD de contatos CRM |
| GET/POST | `/api/calendar` | Eventos do calendario |
| POST | `/api/transcribe` | Transcrever audio (Whisper) |
| POST | `/api/extract-tasks` | Extrair tarefas via IA |

### 8.2 Novas rotas (adicionadas em 2026-02-16)

| Metodo | Rota | Descricao |
|--------|------|-----------|
| GET/POST/PATCH/DELETE | `/api/tasks/[id]/subtasks` | CRUD de subtarefas (checklist) |
| GET | `/api/dashboard/stats` | Estatisticas agregadas para graficos |
| POST | `/api/notifications` | Envio de notificacoes (email + WhatsApp) |
| GET | `/api/contacts/[id]/suggest` | Sugestoes IA para contato CRM (Gemini) |
| GET | `/api/reports/project/[id]` | Exportar relatorio PDF do projeto |
| GET | `/api/cron/task-reminders` | Cron: lembretes de tarefas (diario 08h) |
| GET | `/api/cron/weekly-summary` | Cron: resumo semanal (segunda 09h) |

### 8.3 Paginacao Server-side

A rota `GET /api/tasks` agora suporta paginacao server-side:

```
GET /api/tasks?page=1&limit=20
```

**Query params:**
- `page` - Numero da pagina (default: 1, minimo: 1)
- `limit` - Itens por pagina (default: 20, minimo: 1, maximo: 100)

**Resposta (PaginatedApiResponse):**
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

**Implementacao:** Supabase `.range(from, to)` com count paralelo via `Promise.all`.

---

## 9. Referencia de Componentes (v2.16)

### 9.1 Dashboard

| Componente | Arquivo | Descricao |
|------------|---------|-----------|
| DashboardCharts | `components/dashboard/dashboard-charts.tsx` | Container dos 4 graficos. Usa Recharts 3.7.0 com PieChart (status), BarChart (prioridade), AreaChart (semanal), PieChart (origens CRM). ResponsiveContainer para layout adaptativo. |

### 9.2 Tasks

| Componente | Arquivo | Descricao |
|------------|---------|-----------|
| SubtaskChecklist | `components/tasks/subtask-checklist.tsx` | Checklist de subtarefas com optimistic UI. Adicionar, marcar/desmarcar, excluir subtarefas. Atualiza estado local imediatamente e reverte em caso de erro da API. |

### 9.3 CRM

| Componente | Arquivo | Descricao |
|------------|---------|-----------|
| CrmDashboard | `components/crm/CrmDashboard.tsx` | Dashboard principal do CRM |
| PipelineBoard | `components/crm/PipelineBoard.tsx` | Board tipo Kanban do pipeline CRM |
| ContactCard | `components/crm/ContactCard.tsx` | Card de contato |
| ContactFormDialog | `components/crm/ContactFormDialog.tsx` | Dialog para criar/editar contato |
| ContactFilters | `components/crm/ContactFilters.tsx` | Filtros de contatos |
| InteractionTimeline | `components/crm/InteractionTimeline.tsx` | Timeline de interacoes do contato |
| ImportDialog | `components/crm/ImportDialog.tsx` | Dialog para importar contatos (CSV) |
| AiSuggestion | `components/crm/ai-suggestion.tsx` | Card de sugestao IA (Gemini). Exibe acao recomendada, canal, urgencia e mensagem sugerida em portugues. |

### 9.4 PDF

| Componente | Arquivo | Descricao |
|------------|---------|-----------|
| ProjectReport | `lib/pdf/project-report.tsx` | Componentes React PDF para relatorio de projeto. Usa `@react-pdf/renderer` com Document, Page, View, Text. Renderizado server-side via `renderToBuffer()`. Dynamic import para evitar bundle no client. |

---

## 10. Testes e CI/CD (v2.16)

### 10.1 Stack de Testes

| Ferramenta | Versao | Funcao |
|------------|--------|--------|
| Vitest | 4.x | Test runner (compativel ESM, rapido) |
| @testing-library/react | - | Renderizacao e queries de componentes |
| jsdom | - | Ambiente DOM simulado |

**Configuracao:** `vitest.config.ts`
- Environment: jsdom
- Setup: `tests/setup.ts`
- Include: `tests/**/*.test.{ts,tsx}`
- Alias: `@` -> raiz do projeto

### 10.2 Testes Existentes

| Arquivo | Qtd | Descricao |
|---------|-----|-----------|
| `tests/validations.test.ts` | 34 | Testes dos Zod schemas (validacoes de input) |

### 10.3 CI/CD - GitHub Actions

**Arquivo:** `.github/workflows/ci.yml`

**Triggers:** push em `main`/`develop`, pull requests em `main`

**Quality Gates (sequenciais):**
1. **Lint** - `npm run lint`
2. **Type Check** - `npm run typecheck`
3. **Tests** - `npm test`
4. **Build** - `npm run build`

**Ambiente:** Ubuntu latest, Node.js 20, `npm ci` para instalacao deterministica.

```
push/PR -> checkout -> setup Node 20 -> npm ci
    -> lint -> typecheck -> test -> build
    -> OK: merge permitido / FAIL: merge bloqueado
```

---

## 11. Dependencias Principais (v2.16)

### Producao

| Pacote | Versao | Uso |
|--------|--------|-----|
| next | 16.x | Framework fullstack |
| react | 19.x | UI library |
| @supabase/supabase-js | - | Client Supabase |
| next-auth | - | Autenticacao |
| recharts | 3.7.0 | Graficos do dashboard |
| @react-pdf/renderer | - | Geracao de PDFs server-side |
| @google/generative-ai | - | Gemini (IA primaria + CRM AI) |
| zod | - | Validacao de schemas |
| date-fns | - | Manipulacao de datas |
| sonner | - | Toast notifications |

### Desenvolvimento

| Pacote | Versao | Uso |
|--------|--------|-----|
| vitest | 4.x | Test runner |
| @testing-library/react | - | Testes de componentes |
| @vitejs/plugin-react | - | Plugin React para Vitest |
| typescript | - | Tipagem estatica |
| eslint | - | Linting |
