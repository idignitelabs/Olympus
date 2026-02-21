# Gestao Ignite - Documentacao de Arquitetura

**Versao:** 0.1.0 (MVP)
**Ultima atualizacao:** 2026-02-12

---

## Indice

1. [Visao Geral da Arquitetura](#1-visao-geral-da-arquitetura)
2. [Estrutura do Projeto](#2-estrutura-do-projeto)
3. [Arquitetura Frontend](#3-arquitetura-frontend)
4. [Arquitetura Backend](#4-arquitetura-backend)
5. [Banco de Dados](#5-banco-de-dados)
6. [Pipeline de Inteligencia Artificial](#6-pipeline-de-inteligencia-artificial)
7. [Autenticacao e Seguranca](#7-autenticacao-e-seguranca)
8. [Fluxos de Dados](#8-fluxos-de-dados)
9. [API Reference](#9-api-reference)
10. [Componentes UI](#10-componentes-ui)
11. [Gerenciamento de Estado](#11-gerenciamento-de-estado)
12. [Integracoes Externas](#12-integracoes-externas)
13. [Decisoes Arquiteturais](#13-decisoes-arquiteturais)
14. [Limitacoes Conhecidas](#14-limitacoes-conhecidas)
15. [Evolucao Planejada](#15-evolucao-planejada)

---

## 1. Visao Geral da Arquitetura

### Tipo de Arquitetura

Monolito full-stack baseado em **Next.js App Router**, com:
- Frontend e Backend no mesmo projeto
- API Routes como camada de servico
- Supabase como BaaS (Backend as a Service) para banco de dados, storage e autenticacao base
- Servicos de IA externos via API (OpenAI, Google, Anthropic)

### Diagrama de Alto Nivel

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENTE (Browser)                   │
│  ┌─────────────────────────────────────────────────────┐ │
│  │           Next.js App Router (React 19)              │ │
│  │  ┌──────────┐ ┌──────────┐ ┌───────────┐           │ │
│  │  │Dashboard │ │ Meetings │ │   Tasks   │           │ │
│  │  │  Page    │ │  Pages   │ │  Kanban   │           │ │
│  │  └──────────┘ └──────────┘ └───────────┘           │ │
│  │  ┌──────────┐ ┌──────────┐                          │ │
│  │  │Projects  │ │  Login   │   shadcn/ui + Tailwind   │ │
│  │  │  Page    │ │  Page    │                          │ │
│  │  └──────────┘ └──────────┘                          │ │
│  └─────────────────────────────────────────────────────┘ │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP (fetch)
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   SERVIDOR (Next.js)                     │
│  ┌─────────────────────────────────────────────────────┐ │
│  │              Middleware (NextAuth)                    │ │
│  │         Protege: /dashboard, /meetings,              │ │
│  │                  /tasks, /projects                   │ │
│  └─────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                  API Routes                          │ │
│  │  /api/transcribe    /api/extract-tasks               │ │
│  │  /api/meetings      /api/projects                    │ │
│  │  /api/tasks         /api/whatsapp                    │ │
│  └──────┬───────────────┬───────────────┬──────────────┘ │
│         │               │               │                │
│  ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐       │
│  │  Supabase   │ │  AI Clients │ │  WhatsApp   │       │
│  │   Client    │ │ (lib/api-   │ │   Client    │       │
│  │ (lib/supa-  │ │  clients/)  │ │ (placeholder│       │
│  │  base/)     │ │             │ │  )          │       │
│  └──────┬──────┘ └──────┬──────┘ └─────────────┘       │
└─────────┼───────────────┼───────────────────────────────┘
          │               │
          ▼               ▼
┌─────────────────┐ ┌─────────────────────────────────────┐
│    SUPABASE     │ │        SERVICOS DE IA               │
│  ┌───────────┐  │ │  ┌───────────┐ ┌─────────────────┐ │
│  │PostgreSQL │  │ │  │  OpenAI   │ │  Google Gemini   │ │
│  │  (RLS)    │  │ │  │ (Whisper) │ │  (Extracao IA)   │ │
│  ├───────────┤  │ │  └───────────┘ └─────────────────┘ │
│  │  Storage  │  │ │  ┌─────────────────┐               │
│  │  (Audio)  │  │ │  │   Anthropic     │               │
│  ├───────────┤  │ │  │   (Fallback)    │               │
│  │   Auth    │  │ │  └─────────────────┘               │
│  └───────────┘  │ └─────────────────────────────────────┘
└─────────────────┘
```

### Principios Arquiteturais

1. **Simplicidade primeiro** - Monolito full-stack sem microservicos
2. **Server-side por padrao** - API Routes no Next.js com auth server-side
3. **IA como servico** - Nenhum modelo local, tudo via API
4. **Fallback resiliente** - Gemini como primario, Claude como backup
5. **Portugues nativo** - Interface, prompts e mensagens em PT-BR
6. **Equipe pequena** - RLS simplificado (todos autenticados tem acesso total)

---

## 2. Estrutura do Projeto

```
gestao-ignite/
│
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Route group: autenticacao
│   │   ├── login/page.tsx            # Pagina de login (Google OAuth)
│   │   └── layout.tsx                # Layout sem sidebar
│   │
│   ├── (dashboard)/                  # Route group: area autenticada
│   │   ├── layout.tsx                # Layout com Sidebar + Header
│   │   ├── dashboard/page.tsx        # Dashboard principal
│   │   ├── meetings/
│   │   │   ├── page.tsx              # Lista de reunioes
│   │   │   ├── new/page.tsx          # Upload/criacao de reuniao
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # Detalhe da reuniao
│   │   │       └── review/page.tsx   # Revisao de tarefas extraidas
│   │   ├── tasks/page.tsx            # Board Kanban
│   │   └── projects/page.tsx         # Lista de projetos
│   │
│   ├── api/                          # API Routes (REST)
│   │   ├── auth/[...nextauth]/       # NextAuth endpoints
│   │   │   └── route.ts
│   │   ├── transcribe/route.ts       # Upload + transcricao
│   │   ├── extract-tasks/route.ts    # Extracao IA
│   │   ├── meetings/
│   │   │   ├── route.ts              # GET lista
│   │   │   ├── [id]/route.ts         # GET/DELETE individual
│   │   │   └── from-text/route.ts    # POST criacao via texto
│   │   ├── projects/route.ts         # GET/POST
│   │   ├── tasks/
│   │   │   ├── route.ts              # GET lista
│   │   │   ├── [id]/route.ts         # PATCH/DELETE individual
│   │   │   └── bulk-create/route.ts  # POST criacao em lote
│   │   └── whatsapp/route.ts         # POST envio
│   │
│   ├── globals.css                   # Estilos globais (Tailwind)
│   ├── layout.tsx                    # Root layout (fonts, providers)
│   └── page.tsx                      # Redirect / -> /dashboard ou /login
│
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx               # Navegacao lateral
│   │   ├── header.tsx                # Cabecalho superior
│   │   └── providers.tsx             # SessionProvider + ThemeProvider + Toaster
│   ├── meetings/                     # (vazio - componentes inline nas pages)
│   ├── tasks/                        # (vazio - componentes inline nas pages)
│   └── ui/                           # shadcn/ui (18 componentes)
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       ├── badge.tsx
│       ├── avatar.tsx
│       ├── calendar.tsx
│       ├── dropdown-menu.tsx
│       ├── select.tsx
│       ├── scroll-area.tsx
│       ├── separator.tsx
│       ├── sheet.tsx
│       ├── label.tsx
│       └── sonner.tsx
│
├── lib/
│   ├── auth.ts                       # NextAuth config (Google OAuth + JWT)
│   ├── validations.ts                # Zod schemas
│   ├── utils.ts                      # Utilitarios (cn, etc.)
│   ├── api-clients/
│   │   ├── openai.ts                 # Whisper transcription client
│   │   ├── gemini.ts                 # Gemini extraction client
│   │   ├── anthropic.ts              # Anthropic extraction client (fallback)
│   │   └── whatsapp.ts               # WhatsApp client (placeholder)
│   └── supabase/
│       ├── client.ts                 # Supabase browser client
│       ├── server.ts                 # Supabase server client (cookies)
│       └── schema.sql                # Schema completo do banco
│
├── types/
│   ├── database.ts                   # Tipos das entidades do banco
│   ├── models.ts                     # Tipos de negocio e relacoes
│   ├── api.ts                        # Tipos de request/response da API
│   └── next-auth.d.ts                # Extensoes de tipo do NextAuth
│
├── middleware.ts                      # Auth middleware (route protection)
├── next.config.ts                     # Next.js configuration
├── tailwind.config.js                 # Tailwind configuration
├── tsconfig.json                      # TypeScript configuration
├── components.json                    # shadcn/ui configuration
├── package.json                       # Dependencias e scripts
└── .env.example                       # Template de variaveis de ambiente
```

### Convencoes de Nomenclatura

| Tipo | Convencao | Exemplo |
|------|-----------|---------|
| Paginas | `page.tsx` (Next.js convention) | `app/(dashboard)/tasks/page.tsx` |
| API Routes | `route.ts` (Next.js convention) | `app/api/tasks/route.ts` |
| Componentes UI | kebab-case | `dropdown-menu.tsx` |
| Componentes layout | kebab-case | `sidebar.tsx` |
| Bibliotecas | kebab-case | `api-clients/openai.ts` |
| Tipos | PascalCase | `TaskWithRelations` |
| Variaveis de ambiente | SCREAMING_SNAKE | `NEXT_PUBLIC_SUPABASE_URL` |

---

## 3. Arquitetura Frontend

### Framework e Rendering

- **Next.js 16 App Router** com React 19
- **Todas as paginas sao Client Components** (`"use client"`)
- Server Components usados apenas em: root layout, root page (redirect), middleware
- **Nenhum SSR/SSG** para dados dinamicos - tudo carregado via fetch client-side

### Hierarquia de Layouts

```
RootLayout (app/layout.tsx)
├── Providers (SessionProvider + ThemeProvider + Toaster)
│   ├── AuthLayout (app/(auth)/layout.tsx)
│   │   └── LoginPage
│   │
│   └── DashboardLayout (app/(dashboard)/layout.tsx)
│       ├── Sidebar (navegacao)
│       ├── Header (titulo + avatar)
│       └── <main> (conteudo da pagina)
│           ├── DashboardPage
│           ├── MeetingsPage / NewMeeting / MeetingDetail / Review
│           ├── TasksPage (Kanban)
│           └── ProjectsPage
```

### Sistema de Design

**Base:** shadcn/ui + Radix UI primitives + Tailwind CSS

**Componentes UI disponiveis (18):**
`Avatar, Badge, Button, Calendar, Card, Dialog, DropdownMenu, Input, Label, ScrollArea, Select, Separator, Sheet, Sonner, Table, Tabs, Textarea`

**Tipografia:** Geist Sans + Geist Mono (Google Fonts)

**Cores:** Tailwind CSS theme defaults com classes semanticas:
- `primary` / `primary-foreground`
- `destructive` (prioridade alta, erros)
- `muted` / `muted-foreground` (textos secundarios)
- `secondary` (badges neutros)

**Icones:** Lucide React (tree-shakeable)

### Padrao de Paginas Client-Side

Todas as paginas seguem o mesmo padrao:

```typescript
"use client";

export default function ExamplePage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/resource")
      .then(r => r.json())
      .then(res => { if (res.success) setData(res.data); })
      .catch(() => toast.error("Erro ao carregar"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader2 className="animate-spin" />;
  if (data.length === 0) return <EmptyState />;
  return <DataView data={data} />;
}
```

---

## 4. Arquitetura Backend

### Camada de API

Todas as API Routes seguem este padrao:

```typescript
export async function METHOD(request: NextRequest): Promise<NextResponse<ApiResponse<T>>> {
  try {
    // 1. Autenticacao
    const session = await auth();
    if (!session?.user) return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });

    // 2. Validacao (Zod ou inline)
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ success: false, error: "..." }, { status: 400 });

    // 3. Operacao no banco
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.from("table")...;

    // 4. Resposta padronizada
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Context:", error);
    return NextResponse.json({ success: false, error: "mensagem" }, { status: 500 });
  }
}
```

### Padrao de Resposta

```typescript
interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
```

### Clients de Servicos Externos

Todos os clients em `lib/api-clients/` seguem singleton pattern:

```typescript
let client: ClientType | null = null;

export function getClient(): ClientType {
  if (!client) {
    client = new ClientType({ apiKey: process.env.API_KEY });
  }
  return client;
}
```

### Validacao

**Zod Schemas definidos em `lib/validations.ts`:**

| Schema | Uso |
|--------|-----|
| `createProjectSchema` | Criacao de projeto (name required, description optional) |
| `createMeetingFromTextSchema` | Reuniao via texto (title, date, transcription required) |
| `extractTasksSchema` | Extracao de tarefas (meetingId UUID required) |
| `updateTaskSchema` | Atualizacao de tarefa (todos campos opcionais) |
| `bulkCreateTasksSchema` | Criacao em lote (1-50 tarefas) |
| `sendWhatsAppSchema` | Envio WhatsApp (phone 10-20 chars, message max 4096) |

**Zod Schemas adicionais nos AI clients:**

| Schema | Uso |
|--------|-----|
| `extractionSchema` (anthropic.ts) | Validacao do output JSON da IA |
| `extractionSchema` (gemini.ts) | Identico, duplicado para cada client |

---

## 5. Banco de Dados

### Provider

**Supabase** (PostgreSQL gerenciado com extensoes)

### Extensoes

```sql
uuid-ossp  -- Geracao de UUIDs v4
```

### Schema (ERD)

```
┌──────────────┐       ┌───────────────┐       ┌──────────────┐
│   projects   │       │   meetings    │       │    tasks     │
├──────────────┤       ├───────────────┤       ├──────────────┤
│ id (PK)      │◄──────│ project_id(FK)│◄──────│ project_id   │
│ name         │       │ id (PK)       │◄──┐   │ meeting_id   │
│ description  │       │ title         │   │   │ id (PK)      │
│ status       │       │ date          │   │   │ title        │
│ created_by   │       │ duration      │   │   │ description  │
│ created_at   │       │ audio_url     │   │   │ status       │
│ updated_at   │       │ transcription │   │   │ priority     │
└──────────────┘       │ created_by    │   │   │ assignee_id  │
                       │ created_at    │   │   │ due_date     │
                       │ processed     │   │   │ approved     │
                       └───────────────┘   │   │ created_at   │
                                           │   │ updated_at   │
                       ┌───────────────┐   │   └──────┬───────┘
                       │ai_extractions │   │          │
                       ├───────────────┤   │          │
                       │ id (PK)       │   │   ┌──────▼───────┐
                       │ meeting_id(FK)│───┘   │   comments   │
                       │ raw_output    │       ├──────────────┤
                       │tasks_suggested│       │ id (PK)      │
                       │ created_at    │       │ task_id (FK)  │
                       └───────────────┘       │ author_id    │
                                               │ content      │
                                               │ created_at   │
                                               └──────────────┘
```

### Relacionamentos

| Relacao | Tipo | On Delete |
|---------|------|-----------|
| projects -> meetings | 1:N | CASCADE |
| projects -> tasks | 1:N | CASCADE |
| meetings -> tasks | 1:N | SET NULL |
| meetings -> ai_extractions | 1:N | CASCADE |
| tasks -> comments | 1:N | CASCADE |
| auth.users -> projects.created_by | 1:N | SET NULL |
| auth.users -> meetings.created_by | 1:N | SET NULL |
| auth.users -> tasks.assignee_id | 1:N | SET NULL |
| auth.users -> comments.author_id | 1:N | SET NULL |

### Indices

```sql
idx_tasks_assignee       ON tasks(assignee_id)
idx_tasks_status         ON tasks(status)
idx_tasks_project        ON tasks(project_id)
idx_meetings_project     ON meetings(project_id)
idx_comments_task        ON comments(task_id)
idx_ai_extractions_meeting ON ai_extractions(meeting_id)
```

### Triggers

```sql
set_projects_updated_at  -- BEFORE UPDATE em projects -> atualiza updated_at
set_tasks_updated_at     -- BEFORE UPDATE em tasks -> atualiza updated_at
```

### Row Level Security (RLS)

**Modelo:** Acesso total para usuarios autenticados (equipe pequena)

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| projects | authenticated | authenticated | authenticated | - |
| meetings | authenticated | authenticated | authenticated | - |
| tasks | authenticated | authenticated | authenticated | authenticated |
| comments | authenticated | authenticated | - | - |
| ai_extractions | authenticated | authenticated | - | - |
| storage.objects | authenticated (bucket=meeting-recordings) | authenticated (bucket=meeting-recordings) | - | - |

### Tipos TypeScript do Banco

**Entidades (`types/database.ts`):**
```typescript
Project    { id, name, description, status, created_by, created_at, updated_at }
Meeting    { id, project_id, title, date, duration, audio_url, transcription, created_by, created_at, processed }
Task       { id, project_id, meeting_id, title, description, status, priority, assignee_id, due_date, created_at, updated_at, approved }
Comment    { id, task_id, author_id, content, created_at }
AIExtraction { id, meeting_id, raw_output, tasks_suggested, created_at }
```

**Tipos auxiliares:**
```typescript
ProjectStatus = "active" | "archived"
TaskStatus    = "todo" | "in-progress" | "done"
TaskPriority  = "low" | "medium" | "high"
```

**Insert types** (omitem campos auto-gerados): `ProjectInsert, MeetingInsert, TaskInsert, CommentInsert`

**Update types** (todos campos opcionais): `ProjectUpdate, MeetingUpdate, TaskUpdate`

---

## 6. Pipeline de Inteligencia Artificial

### Visao Geral do Pipeline

```
Audio (MP3/M4A/WAV/WEBM/OGG)
       │
       ▼
┌──────────────────┐
│  OpenAI Whisper   │  Transcricao
│  (whisper-1)      │  Idioma: portugues
│  Max: 100MB       │  Output: texto + duracao
└────────┬─────────┘
         │
         ▼
   Transcricao (texto)
         │
         ▼
┌──────────────────┐     fallback     ┌──────────────────┐
│  Google Gemini    │ ───────────────► │   Anthropic      │
│  (gemini-2.0-    │    se falhar     │   Claude         │
│   flash)          │                  │   (sonnet-4-5)   │
└────────┬─────────┘                  └────────┬─────────┘
         │                                      │
         └──────────────┬───────────────────────┘
                        │
                        ▼
              ┌──────────────────┐
              │  Validacao Zod    │  Schema rigido
              │  extractionSchema │
              └────────┬─────────┘
                       │
                       ▼
              ┌──────────────────┐
              │  ai_extractions   │  Salva historico
              │  (JSONB)          │  em banco
              └────────┬─────────┘
                       │
                       ▼
              ┌──────────────────┐
              │  Interface de     │  Revisao humana
              │  Revisao          │  Aprovar/Rejeitar/Editar
              └────────┬─────────┘
                       │
                       ▼
              ┌──────────────────┐
              │  Bulk Create      │  Tarefas aprovadas
              │  (max 50)         │  vao para o Kanban
              └──────────────────┘
```

### Transcricao (OpenAI Whisper)

**Client:** `lib/api-clients/openai.ts`
**Modelo:** `whisper-1`
**Idioma:** `pt` (portugues)
**Response format:** `verbose_json` (retorna texto + duracao)
**Limite de arquivo:** 100MB
**Formatos aceitos:** MP3, M4A, WAV, WEBM, OGG

### Extracao de Tarefas

**Client primario:** `lib/api-clients/gemini.ts`
- Modelo: `gemini-2.0-flash` (configuravel via `GEMINI_MODEL`)
- Response MIME: `application/json`
- Max tokens: 16384

**Client fallback:** `lib/api-clients/anthropic.ts`
- Modelo: `claude-sonnet-4-5-20250929` (configuravel via `ANTHROPIC_MODEL`)
- Max tokens: 16384
- Protecao contra `stop_reason: "max_tokens"`

**Logica de fallback (extract-tasks/route.ts):**
```typescript
let extraction;
try {
  extraction = await extractWithGemini(transcription);
} catch (geminiError) {
  console.warn("Gemini falhou, usando Anthropic como fallback:", geminiError);
  extraction = await extractWithAnthropic(transcription);
}
```

### Prompt de Extracao

O prompt e identico para Gemini e Anthropic (duplicado em ambos os clients):

**Instrucoes para a IA:**
1. Identificar tarefas EXPLICITAS (atribuicoes diretas)
2. Identificar tarefas IMPLICITAS (inferidas do contexto)
3. Extrair DECISOES importantes
4. Identificar RESPONSAVEIS
5. Identificar PRAZOS (explicitos ou inferidos)
6. Sugerir PRIORIDADES baseado em contexto

**Schema de saida (validado com Zod):**
```typescript
{
  tasks: [{
    title: string,          // max 100 chars
    description: string,    // detalhado com contexto
    assignee: string,       // nome ou "Nao definido"
    due_date: string | null, // YYYY-MM-DD
    priority: "high" | "medium" | "low",
    type: "explicit" | "implicit",
    source_quote: string    // trecho original da transcricao
  }],
  decisions: [{
    decision: string,
    context: string,
    impact: "high" | "medium" | "low"
  }],
  next_steps: string[]
}
```

---

## 7. Autenticacao e Seguranca

### Stack de Autenticacao

```
Google OAuth 2.0 → NextAuth.js v5 (beta.30) → JWT Sessions → Supabase RLS
```

### Fluxo de Login

```
1. Usuario clica "Entrar com Google"
2. signIn("google", { callbackUrl: "/dashboard" })
3. Google OAuth consent screen
4. Callback para NextAuth
5. JWT token criado com user.id
6. Session cookie definido
7. Redirect para /dashboard
```

### Configuracao NextAuth (`lib/auth.ts`)

- **Provider:** Google (clientId + clientSecret)
- **Strategy:** JWT (stateless)
- **Custom pages:** signIn -> "/login"
- **Callbacks:**
  - `authorized()` - Protege rotas /dashboard, /meetings, /tasks, /projects
  - `jwt()` - Adiciona user.id ao token
  - `session()` - Adiciona user.id a session

### Middleware (`middleware.ts`)

```typescript
export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/meetings/:path*", "/tasks/:path*", "/projects/:path*"],
};
```

### Protecao das API Routes

Toda API Route verifica session:
```typescript
const session = await auth();
if (!session?.user) {
  return NextResponse.json({ success: false, error: "Nao autorizado" }, { status: 401 });
}
```

### Supabase Auth

- Supabase Auth e usado indiretamente via RLS
- O server client usa cookies do NextAuth para contexto
- Service Role client ignora RLS (usado em operacoes admin)

---

## 8. Fluxos de Dados

### Fluxo 1: Upload e Transcricao de Reuniao

```
[Usuario] -> Upload audio (FormData)
    │
    ▼
[POST /api/transcribe]
    │
    ├─ 1. Validar auth, tipo, tamanho do arquivo
    ├─ 2. INSERT em meetings (titulo, data, projeto)
    ├─ 3. Upload audio para Supabase Storage
    ├─ 4. Obter URL publica do audio
    ├─ 5. Transcrever com OpenAI Whisper
    ├─ 6. UPDATE meeting com transcricao + duracao
    │
    ▼
[Response: { meetingId, transcription, duration }]
    │
    ▼
[Redirect para /meetings/{id}]
```

**Rollback em caso de erro:** Remove audio do storage e reseta transcricao da meeting.

### Fluxo 2: Extracao de Tarefas com IA

```
[Usuario em /meetings/{id}] -> Clica "Extrair Tarefas"
    │
    ▼
[Redirect para /meetings/{id}/review]
    │
    ▼
[POST /api/extract-tasks] com { meetingId }
    │
    ├─ 1. Buscar transcricao da meeting
    ├─ 2. Enviar para Gemini (ou Claude se falhar)
    ├─ 3. Validar resposta com Zod
    ├─ 4. INSERT em ai_extractions (historico)
    ├─ 5. UPDATE meeting.processed = true
    │
    ▼
[Response: { tasks, decisions, next_steps }]
    │
    ▼
[Interface de Revisao]
    │
    ├─ Usuario revisa cada tarefa
    ├─ Pode editar titulo, descricao, prioridade
    ├─ Aprova ou rejeita cada tarefa
    │
    ▼
[POST /api/tasks/bulk-create] com tarefas aprovadas
    │
    ├─ 1. Validar com Zod (max 50 tarefas)
    ├─ 2. Herdar project_id da meeting (se houver)
    ├─ 3. INSERT em tasks (batch)
    │
    ▼
[Tarefas aparecem no Kanban]
```

### Fluxo 3: Gestao de Tarefas (Kanban)

```
[Board Kanban - /tasks]
    │
    ├─ GET /api/tasks -> Carregar todas as tarefas
    │
    ├─ Drag & Drop (ou select no mobile)
    │   └─ PATCH /api/tasks/{id} com { status: "novo-status" }
    │
    ├─ Criar tarefa manual
    │   └─ POST /api/tasks/bulk-create com [{ tarefa }]
    │
    ├─ Editar tarefa
    │   └─ PATCH /api/tasks/{id} com campos alterados
    │
    └─ Excluir tarefa
        └─ DELETE /api/tasks/{id}
```

---

## 9. API Reference

### POST /api/transcribe

**Descricao:** Upload de audio e transcricao automatica

**Content-Type:** `multipart/form-data`

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| audio | File | Sim | Arquivo de audio (MP3, M4A, WAV, WEBM, OGG) |
| title | string | Sim | Titulo da reuniao |
| date | string | Sim | Data da reuniao (ISO format) |
| projectId | string | Nao | UUID do projeto associado |

**Response 200:**
```json
{ "success": true, "data": { "meetingId": "uuid", "transcription": "texto...", "duration": 1234 } }
```

### POST /api/extract-tasks

**Descricao:** Extrai tarefas de uma transcricao usando IA

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| meetingId | string (UUID) | Sim | ID da reuniao com transcricao |

**Response 200:**
```json
{
  "success": true,
  "data": {
    "tasks": [{ "title": "...", "description": "...", "assignee": "...", "due_date": "YYYY-MM-DD", "priority": "high", "type": "explicit", "source_quote": "..." }],
    "decisions": [{ "decision": "...", "context": "...", "impact": "high" }],
    "next_steps": ["..."]
  }
}
```

### GET /api/meetings

**Descricao:** Lista todas as reunioes (ordenadas por data DESC)

**Response 200:**
```json
{ "success": true, "data": [Meeting] }
```

### GET /api/meetings/[id]

**Descricao:** Retorna uma reuniao especifica

### DELETE /api/meetings/[id]

**Descricao:** Exclui reuniao e audio do storage

### POST /api/meetings/from-text

**Descricao:** Cria reuniao a partir de transcricao em texto

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| title | string | Sim | Titulo (max 300) |
| date | string | Sim | Data valida |
| projectId | string | Nao | UUID do projeto |
| transcription | string | Sim | Texto da transcricao |

### GET /api/projects

**Descricao:** Lista todos os projetos (ordenados por created_at DESC)

### POST /api/projects

**Descricao:** Cria novo projeto

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| name | string | Sim | Nome do projeto (max 200) |
| description | string | Nao | Descricao (max 1000) |

### GET /api/tasks

**Descricao:** Lista todas as tarefas (ordenadas por created_at DESC)

### PATCH /api/tasks/[id]

**Descricao:** Atualiza campos de uma tarefa

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| status | "todo" \| "in-progress" \| "done" | Nao | Novo status |
| priority | "low" \| "medium" \| "high" | Nao | Nova prioridade |
| title | string | Nao | Novo titulo (max 300) |
| description | string \| null | Nao | Nova descricao (max 5000) |
| assignee_id | string \| null | Nao | UUID do responsavel |
| due_date | string \| null | Nao | Novo prazo |
| approved | boolean | Nao | Status de aprovacao |

### DELETE /api/tasks/[id]

**Descricao:** Exclui uma tarefa

### POST /api/tasks/bulk-create

**Descricao:** Cria multiplas tarefas de uma vez

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| meetingId | string \| null | Nao | UUID da reuniao de origem |
| tasks | array (1-50) | Sim | Array de tarefas a criar |

### POST /api/whatsapp

**Descricao:** Envia mensagem via WhatsApp (placeholder)

| Campo | Tipo | Obrigatorio | Descricao |
|-------|------|-------------|-----------|
| phone | string | Sim | Numero (10-20 digitos) |
| message | string | Sim | Mensagem (max 4096 chars) |

---

## 10. Componentes UI

### Biblioteca Base: shadcn/ui

**18 componentes instalados:**

| Componente | Uso Principal |
|------------|--------------|
| Avatar | Foto do usuario no header |
| Badge | Status, prioridades, tags |
| Button | Acoes primarias e secundarias |
| Calendar | Seletor de data (react-day-picker) |
| Card | Containers de conteudo (dashboard, projetos) |
| Dialog | Modais (criar/editar tarefa, confirmar exclusao) |
| DropdownMenu | Menu de acoes contextuais |
| Input | Campos de texto |
| Label | Labels de formulario |
| ScrollArea | Areas com scroll customizado (review page) |
| Select | Dropdowns de selecao (status, prioridade) |
| Separator | Divisores visuais |
| Sheet | Paineis laterais deslizantes |
| Sonner (Toaster) | Notificacoes toast |
| Table | Listagem de reunioes |
| Tabs | Abas (upload audio vs texto) |
| Textarea | Campos de texto multilinea |

### Componentes de Layout

| Componente | Arquivo | Descricao |
|------------|---------|-----------|
| Sidebar | `components/layout/sidebar.tsx` | Navegacao lateral com 4 itens + logout |
| Header | `components/layout/header.tsx` | Cabecalho com titulo da pagina |
| Providers | `components/layout/providers.tsx` | SessionProvider + ThemeProvider + Toaster |

### Icones (Lucide React)

Icones usados: `LayoutDashboard, Mic, CheckSquare, FolderOpen, LogOut, Clock, AlertTriangle, TrendingUp, Plus, Upload, Loader2, Calendar`

---

## 11. Gerenciamento de Estado

### Abordagem Atual

**State local por componente** - sem gerenciador de estado global.

```
Nao utilizado: Redux, Zustand, Jotai, Context API (para dados)
Utilizado: useState + useEffect + fetch
```

### Padrao de Data Fetching

```typescript
const [data, setData] = useState<T[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch("/api/endpoint")
    .then(r => r.json())
    .then(res => res.success && setData(res.data))
    .catch(() => toast.error("Erro"))
    .finally(() => setLoading(false));
}, []);
```

### Atualizacoes Otimistas

O Kanban usa atualizacao otimista para drag-and-drop:
1. Atualiza state local imediatamente
2. Envia PATCH para API
3. Reverte state se API falhar

### Limitacoes do Estado Atual

- Sem cache de dados (re-fetch em cada navegacao)
- Sem sincronizacao entre paginas (ex: criar tarefa no review nao atualiza o kanban ate refresh)
- Sem real-time (mudancas de outros usuarios nao aparecem)
- Sem paginacao (carrega todos os registros)

---

## 12. Integracoes Externas

### Google OAuth 2.0

**Objetivo:** Autenticacao de usuarios
**Configuracao:** Google Cloud Console > APIs & Services > Credentials
**Scopes:** email, profile
**Callback URL:** `{NEXTAUTH_URL}/api/auth/callback/google`

### Supabase

**Objetivo:** Banco de dados, storage, auth base
**Servicos usados:**
- PostgreSQL (dados)
- Storage (audio files)
- Row Level Security
**Clients:**
- Browser: `lib/supabase/client.ts` (anon key)
- Server: `lib/supabase/server.ts` (anon key + cookies)
- Admin: `lib/supabase/server.ts` > `createServiceRoleClient()` (service role key)

### OpenAI

**Objetivo:** Transcricao de audio
**API:** Audio Transcriptions
**Modelo:** whisper-1
**Custo:** $0.006/minuto de audio

### Google Gemini

**Objetivo:** Extracao de tarefas (primario)
**API:** Generative AI
**Modelo:** gemini-2.0-flash
**Response MIME:** application/json

### Anthropic

**Objetivo:** Extracao de tarefas (fallback)
**API:** Messages
**Modelo:** claude-sonnet-4-5-20250929

### WhatsApp (Planejado)

**Objetivo:** Notificacoes de tarefas
**Status:** Placeholder (nao implementado)
**Biblioteca planejada:** Baileys (WhatsApp Web API nao-oficial)

---

## 13. Decisoes Arquiteturais

### DR-001: Monolito Next.js

**Decisao:** Usar Next.js como monolito full-stack ao inves de separar frontend e backend.
**Motivacao:** Simplicidade para MVP, equipe pequena, deploy unificado.
**Trade-off:** Escalabilidade horizontal limitada para o backend.

### DR-002: Client Components para Paginas

**Decisao:** Todas as paginas do dashboard sao Client Components.
**Motivacao:** Interatividade pesada (drag-and-drop, dialogs, state complexo). Evita complexidade de Server Components com interacao.
**Trade-off:** Sem beneficios de SSR/streaming para performance inicial.

### DR-003: Dual AI com Fallback

**Decisao:** Gemini como primario, Claude como fallback para extracao de tarefas.
**Motivacao:** Gemini tem custo menor e suporte nativo a JSON output. Claude como backup garante disponibilidade.
**Trade-off:** Prompt duplicado nos dois clients, necessita manter ambos.

### DR-004: State Local sem Gerenciador Global

**Decisao:** Usar apenas useState/useEffect, sem Redux/Zustand.
**Motivacao:** MVP com poucas paginas, sem necessidade de estado compartilhado complexo.
**Trade-off:** Re-fetch de dados em cada navegacao, sem cache.

### DR-005: RLS Simplificado

**Decisao:** Todos os usuarios autenticados tem acesso a todos os dados.
**Motivacao:** Sistema para equipes pequenas onde todos devem ver tudo.
**Trade-off:** Sem isolamento por usuario/equipe. Precisa refatorar para multi-tenancy.

### DR-006: Supabase como BaaS

**Decisao:** Usar Supabase ao inves de banco proprio.
**Motivacao:** Velocidade de desenvolvimento, storage integrado, auth base incluida.
**Trade-off:** Vendor lock-in parcial, custo pode escalar.

### DR-007: Zod para Validacao de Output da IA

**Decisao:** Validar rigorosamente a saida da IA com Zod schemas.
**Motivacao:** IAs podem retornar formatos inconsistentes. Validacao previne dados invalidos no banco.
**Trade-off:** Extracao falha se a IA nao seguir o schema exatamente.

---

## 14. Limitacoes Conhecidas

### Performance
- Sem paginacao em nenhum endpoint (carrega todos os registros)
- Sem cache de dados client-side
- Sem otimizacao de imagens/assets
- Audio files ate 100MB enviados inteiramente antes de transcrever

### Seguranca
- RLS nao isola dados por usuario (modelo equipe pequena)
- Sem rate limiting nas API Routes
- Sem CORS customizado
- Sem audit log de acoes

### Funcionalidade
- WhatsApp e apenas placeholder
- Sem busca/filtros em nenhuma lista
- Sem paginacao
- Sem real-time updates
- Sem suporte offline
- Sem testes automatizados
- Sem internacionalizacao (hardcoded PT-BR)
- Comentarios tem tabela mas nao tem UI
- Projetos nao podem ser editados nem excluidos

### Infraestrutura
- Sem CI/CD
- Sem monitoring/logging centralizado
- Sem environment de staging
- Sem backup automatico do banco

### Codigo
- Prompt de extracao duplicado em dois arquivos
- Componentes grandes sem decomposicao (ex: review page, kanban page)
- Sem componentizacao de features (components/meetings/ e components/tasks/ estao vazios)

---

## 15. Evolucao Planejada

### Preparacao para Escala

Para evoluir alem do MVP, os seguintes pontos sao candidatos a melhoria:

| Area | Melhoria | Prioridade Sugerida |
|------|----------|---------------------|
| Estado | Adicionar React Query ou SWR para cache e sync | Alta |
| Busca | Implementar filtros e busca em tarefas/reunioes | Alta |
| Testes | Adicionar Jest/Vitest + Playwright para e2e | Alta |
| Multi-tenancy | Refatorar RLS para isolamento por equipe | Media |
| Real-time | Supabase Realtime para updates ao vivo | Media |
| Componentizacao | Extrair componentes de paginas grandes | Media |
| CI/CD | GitHub Actions para lint, test, deploy | Media |
| Paginacao | Server-side pagination em todos os endpoints | Media |
| WhatsApp | Implementar com Baileys ou API oficial | Media |
| Comentarios | Criar UI para comentarios em tarefas | Baixa |
| Dark mode | Implementar tema escuro | Baixa |
| i18n | Suporte a multiplos idiomas | Baixa |

---

*Documento gerado por Pax (PO Agent) - Synkra AIOS*
*Ultima atualizacao: 2026-02-12*
