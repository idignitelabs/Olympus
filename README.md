# Gestao Ignite

Sistema inteligente de gestao do negocio da **Ignite**, agencia de marketing digital focada na area da saude.

Centraliza gestao de projetos, tarefas, reunioes com transcricao automatica e extracao de tarefas via IA, CRM, calendario, notificacoes WhatsApp e dashboard de metricas.

## Status Atual

**MVP funcional** - Reunioes, tarefas (Kanban), projetos e transcricao com IA operacionais. Veja o [Roadmap](docs/roadmap/ROADMAP.md) para proximos passos.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui |
| Backend | Next.js API Routes |
| Banco de Dados | Supabase (PostgreSQL) |
| Storage | Supabase Storage |
| Autenticacao | NextAuth.js v5 (Google OAuth) |
| IA - Transcricao | OpenAI Whisper |
| IA - Extracao | Google Gemini (primario) + Claude (fallback) |
| Validacao | Zod + React Hook Form |

## Quick Start

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar ambiente
cp .env.example .env
# Preencher as variaveis (ver tabela abaixo)

# 3. Configurar banco de dados
# Executar lib/supabase/schema.sql no Supabase SQL Editor

# 4. Rodar
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### Variaveis de Ambiente Obrigatorias

| Variavel | Onde conseguir |
|----------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase > Settings > API |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `AUTH_GOOGLE_ID` | Google Cloud Console > Credentials |
| `AUTH_GOOGLE_SECRET` | Google Cloud Console > Credentials |
| `OPENAI_API_KEY` | platform.openai.com |
| `GEMINI_API_KEY` | aistudio.google.com |
| `ANTHROPIC_API_KEY` | console.anthropic.com (opcional, fallback) |

## Modulos

| Modulo | Status | Descricao |
|--------|--------|-----------|
| Dashboard | Funcional | Stats, widgets, acoes rapidas |
| Reunioes | Funcional | Upload audio, texto, transcricao Whisper, extracao IA |
| Tarefas | Funcional | Kanban drag-and-drop, CRUD, prioridades |
| Projetos | Basico | Criar e listar (falta editar/detalhe) |
| CRM | Planejado | Gestao de leads e contatos |
| Calendario | Planejado | Agenda integrada com Google Calendar |
| WhatsApp | Planejado | Notificacoes para equipe |
| Metricas | Planejado | Graficos e relatorios avancados |

## Estrutura do Projeto

```
app/
  (auth)/login/              # Login (Google OAuth)
  (dashboard)/
    dashboard/               # Dashboard principal
    meetings/                # Reunioes (lista, upload, detalhe, revisao IA)
    tasks/                   # Kanban de tarefas
    projects/                # Projetos
  api/                       # 10 API Routes (REST)
components/
  ui/                        # 18 componentes shadcn/ui
  layout/                    # Sidebar, Header, Providers
lib/
  supabase/                  # Clients, schema SQL
  api-clients/               # OpenAI, Gemini, Anthropic, WhatsApp
  auth.ts                    # NextAuth config
  validations.ts             # Schemas Zod
types/                       # TypeScript types
docs/                        # Documentacao completa
```

## Documentacao

| Documento | Descricao |
|-----------|-----------|
| [PRD v2](docs/prd/PRD-v2.md) | Requisitos do produto completos |
| [Arquitetura](docs/architecture/ARCHITECTURE-v2.md) | Arquitetura tecnica e padroes |
| [Roadmap](docs/roadmap/ROADMAP.md) | Fases de desenvolvimento |
| [Modelo de Dados](docs/data-model/DATA-MODEL.md) | Schema do banco, tabelas, indices |
| [Contexto de Negocio](docs/business/BUSINESS-CONTEXT.md) | Sobre a Ignite, equipe, produtos |
| [Guia de Contribuicao](docs/guides/CONTRIBUTING.md) | Como contribuir (humanos e IAs) |

## Scripts

| Comando | Descricao |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de producao |
| `npm run start` | Servidor de producao |
| `npm run lint` | Verificar erros de lint |

## Equipe

| Membro | Papel |
|--------|-------|
| Socio Tech | Tecnologia, automacoes, desenvolvimento |
| Diego | Estrategia, marketing, gestao comercial |
| Dra. Carolina Andrade | Conteudo tecnico, validacao medica |

---

*Ignite - Agencia de Marketing Digital para Saude*
