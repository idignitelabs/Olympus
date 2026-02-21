# Gestao Ignite - Resumo do Projeto

**Versao:** 0.2.0
**Status:** Em desenvolvimento ativo
**Ultima atualizacao:** 2026-02-16

---

## 1. Visao Geral

O **Gestao Ignite** e um sistema inteligente de gestao de projetos que transforma reunioes em acoes concretas. A plataforma permite gravar ou transcrever reunioes, e utiliza inteligencia artificial para extrair automaticamente tarefas, decisoes e proximos passos, organizando tudo em um board Kanban visual.

### Proposta de Valor

> Transformar conversas de reunioes em tarefas acionaveis com um clique, eliminando a perda de informacao e o trabalho manual de documentacao.

### Problema que Resolve

- Reunioes geram muitas decisoes e tarefas que se perdem
- Documentacao manual de atas e consome tempo e e inconsistente
- Falta de rastreabilidade entre o que foi discutido e o que foi executado
- Dificuldade de priorizar e acompanhar tarefas em equipes pequenas

---

## 2. Funcionalidades Implementadas (MVP)

### 2.1 Autenticacao e Seguranca

| Item | Status | Detalhes |
|------|--------|----------|
| Login com Google OAuth 2.0 | Implementado | Via NextAuth.js v5 |
| Sessoes JWT | Implementado | Estrategia stateless |
| Protecao de rotas | Implementado | Middleware protege /dashboard, /meetings, /tasks, /projects |
| Row Level Security (RLS) | Implementado | Todas as tabelas com RLS ativo no Supabase |
| Redirect automatico | Implementado | Login -> Dashboard / Sem sessao -> Login |

### 2.2 Gestao de Reunioes

| Item | Status | Detalhes |
|------|--------|----------|
| Upload de audio | Implementado | Suporta MP3, M4A, WAV, WEBM, OGG (max 100MB) |
| Armazenamento de audio | Implementado | Supabase Storage (bucket: meeting-recordings) |
| Transcricao automatica | Implementado | OpenAI Whisper (idioma: portugues) |
| Criacao via texto | Implementado | Input manual de transcricao (estima duracao por contagem de palavras) |
| Listagem de reunioes | Implementado | Tabela com status, data, acoes |
| Detalhe da reuniao | Implementado | Audio player, transcricao, metadados |
| Exclusao de reuniao | Implementado | Deleta registro + audio do storage |
| Associacao a projetos | Implementado | Vinculo opcional via project_id |

### 2.3 Extracao de Tarefas com IA

| Item | Status | Detalhes |
|------|--------|----------|
| Extracao automatica | Implementado | A partir de transcricoes em portugues |
| Modelo primario | Implementado | Google Gemini (gemini-2.0-flash) |
| Modelo fallback | Implementado | Anthropic Claude (claude-sonnet-4-5) |
| Tipos extraidos | Implementado | Tarefas explicitas, implicitas, decisoes, proximos passos |
| Propriedades extraidas | Implementado | Titulo, descricao, responsavel, prazo, prioridade, citacao-fonte |
| Validacao com Zod | Implementado | Schema rigido para output da IA |
| Historico de extracoes | Implementado | Tabela ai_extractions com raw_output em JSONB |
| Interface de revisao | Implementado | Split-view com transcricao + tarefas extraidas |
| Aprovacao/rejeicao | Implementado | Workflow por tarefa: pendente -> aprovada/rejeitada |
| Edicao inline | Implementado | Editar tarefa antes de aprovar |
| Criacao em lote | Implementado | Bulk create das tarefas aprovadas (max 50) |

### 2.4 Gestao de Tarefas (Kanban)

| Item | Status | Detalhes |
|------|--------|----------|
| Board Kanban | Implementado | 3 colunas: A Fazer, Em Progresso, Concluido |
| Drag-and-drop | Implementado | HTML5 Drag & Drop API |
| Criacao manual | Implementado | Dialog com titulo, descricao, prioridade, prazo |
| Edicao de tarefa | Implementado | Dialog com todos os campos editaveis |
| Exclusao de tarefa | Implementado | Com confirmacao |
| Prioridades visuais | Implementado | Alta (vermelho), Media (amarelo), Baixa (verde) |
| Deteccao de atraso | Implementado | Destaque visual para tarefas com prazo vencido |
| Responsivo | Implementado | Drag no desktop, dropdown no mobile |

### 2.5 Gestao de Projetos

| Item | Status | Detalhes |
|------|--------|----------|
| Criar projeto | Implementado | Nome (obrigatorio) + descricao (opcional) |
| Listar projetos | Implementado | Cards com nome, descricao, data, status |
| Status de projeto | Implementado | active / archived |
| Associar reunioes | Implementado | Vinculo na criacao de reuniao |
| Associar tarefas | Implementado | Heranca via meeting -> task |

### 2.6 Dashboard

| Item | Status | Detalhes |
|------|--------|----------|
| Estatisticas resumidas | Implementado | Total tarefas, em progresso, atrasadas, reunioes |
| Reunioes recentes | Implementado | Ultimas 5 com status de transcricao |
| Projetos ativos | Implementado | Cards dos projetos em andamento |
| Tarefas prioritarias | Implementado | Top 5 por prioridade (exclui concluidas) |
| Acoes rapidas | Implementado | Botoes "Nova Reuniao" e "Nova Tarefa" |
| Graficos de metricas | Implementado | 4 graficos: tarefas/semana, distribuicao por prioridade, progresso por projeto, funil CRM (Recharts) |

### 2.7 Integracao WhatsApp

| Item | Status | Detalhes |
|------|--------|----------|
| Envio de mensagens | Implementado | Via Evolution API (self-hosted) |
| Formatacao de digest | Implementado | Template de resumo diario com prioridades |
| Validacao | Implementado | Telefone (10-20 digitos), mensagem (max 4096 chars) |
| Provedor | Implementado | Evolution API (gratis, self-hosted) |

### 2.8 Subtarefas / Checklist

| Item | Status | Detalhes |
|------|--------|----------|
| CRUD de subtarefas | Implementado | API /api/tasks/[id]/subtasks |
| Checklist visual | Implementado | Componente SubtaskChecklist com reordenacao |
| Toggle de conclusao | Implementado | Marcar/desmarcar subtarefa |
| Ordenacao por posicao | Implementado | Campo position para drag-and-drop |

### 2.9 Relatorios PDF

| Item | Status | Detalhes |
|------|--------|----------|
| Relatorio de projeto | Implementado | Exportar PDF com @react-pdf/renderer |
| Endpoint de geracao | Implementado | API /api/reports/project/[id] |
| Conteudo do relatorio | Implementado | Resumo do projeto, tarefas, metricas |

### 2.10 Sugestoes IA para CRM

| Item | Status | Detalhes |
|------|--------|----------|
| Sugestoes por contato | Implementado | API /api/contacts/[id]/suggest |
| Componente visual | Implementado | AiSuggestion com recomendacoes contextuais |
| Integracao no CRM | Implementado | Sugestoes no detalhe do contato |

### 2.11 Notificacoes por Email

| Item | Status | Detalhes |
|------|--------|----------|
| Provedor de email | Implementado | Resend API |
| Notificacoes de tarefas | Implementado | Email ao atribuir/vencer tarefa |

### 2.12 Cron Jobs

| Item | Status | Detalhes |
|------|--------|----------|
| Lembrete de tarefas | Implementado | /api/cron/task-reminders (Vercel Cron) |
| Resumo semanal | Implementado | /api/cron/weekly-summary (Vercel Cron) |

### 2.13 Paginacao

| Item | Status | Detalhes |
|------|--------|----------|
| Paginacao em listagens | Implementado | Suporte a paginacao em endpoints de listagem |

---

## 3. Stack Tecnologica

### Frontend
| Tecnologia | Versao | Uso |
|------------|--------|-----|
| Next.js | 16.1.6 | Framework full-stack (App Router) |
| React | 19.2.3 | Biblioteca de UI |
| TypeScript | 5.x | Tipagem estatica |
| Tailwind CSS | 4.x | Estilizacao utility-first |
| shadcn/ui + Radix UI | 1.4.3 | Biblioteca de componentes |
| React Hook Form | 7.71.1 | Gerenciamento de formularios |
| Zod | 4.3.6 | Validacao de schemas |
| Lucide React | 0.563.0 | Icones |
| date-fns | 4.1.0 | Manipulacao de datas |
| Recharts | - | Graficos e visualizacao de dados (dashboard) |
| Sonner | 2.0.7 | Notificacoes toast |
| next-themes | 0.4.6 | Gerenciamento de tema (claro/escuro) |

### Backend
| Tecnologia | Versao | Uso |
|------------|--------|-----|
| Next.js API Routes | 16.1.6 | Endpoints REST |
| NextAuth.js | 5.0.0-beta.30 | Autenticacao (Google OAuth, JWT) |
| Supabase | 2.95.3 | Banco PostgreSQL + Storage + Auth |
| Supabase SSR | 0.8.0 | Client server-side com cookies |

### Inteligencia Artificial
| Tecnologia | Versao | Uso |
|------------|--------|-----|
| OpenAI (Whisper) | SDK 6.18.0 | Transcricao de audio (portugues) |
| Google Gemini | SDK 0.24.1 | Extracao de tarefas (primario) |
| Anthropic Claude | SDK 0.73.0 | Extracao de tarefas (fallback) |

### Integracoes e Servicos
| Tecnologia | Versao | Uso |
|------------|--------|-----|
| Resend | - | Envio de emails transacionais (notificacoes) |
| Evolution API | - | Integracao WhatsApp (self-hosted) |
| @react-pdf/renderer | - | Geracao de relatorios em PDF |
| Vercel Cron | - | Agendamento de tarefas (lembretes, resumos) |

### DevTools
| Tecnologia | Versao | Uso |
|------------|--------|-----|
| ESLint | 9.x | Linting |
| Vitest | - | Framework de testes unitarios (34 testes) |
| @testing-library/react | - | Testes de componentes React |
| GitHub Actions | - | CI/CD (lint + typecheck + testes) |
| shadcn CLI | 3.8.4 | Geracao de componentes UI |
| tw-animate-css | 1.4.0 | Animacoes Tailwind |
| Synkra AIOS | 2.1.0 | Orquestracao de agentes IA para desenvolvimento |

---

## 4. Banco de Dados

### Tabelas

| Tabela | Descricao | Registros-chave |
|--------|-----------|-----------------|
| `projects` | Projetos de gestao | id, name, description, status, created_by |
| `meetings` | Reunioes gravadas/transcritas | id, project_id, title, date, duration, audio_url, transcription, processed |
| `tasks` | Tarefas do Kanban | id, project_id, meeting_id, title, status, priority, assignee_id, due_date, approved |
| `comments` | Comentarios em tarefas | id, task_id, author_id, content |
| `subtasks` | Subtarefas / checklist de tarefas | id, task_id, title, completed, position |
| `ai_extractions` | Historico de extracoes da IA | id, meeting_id, raw_output (JSONB), tasks_suggested (JSONB) |

### Storage

| Bucket | Acesso | Formato |
|--------|--------|---------|
| `meeting-recordings` | Privado (authenticated) | `{meetingId}/audio.{ext}` |

### Seguranca

- RLS habilitado em todas as tabelas
- Modelo de acesso: todos os usuarios autenticados tem acesso total (equipe pequena)
- Triggers automaticos de `updated_at` em `projects` e `tasks`

---

## 5. Endpoints da API

| Endpoint | Metodo | Funcao |
|----------|--------|--------|
| `/api/auth/[...nextauth]` | GET/POST | Autenticacao (Google OAuth) |
| `/api/transcribe` | POST | Upload de audio + transcricao via Whisper |
| `/api/extract-tasks` | POST | Extracao de tarefas com IA (Gemini -> Claude fallback) |
| `/api/meetings` | GET | Listar todas as reunioes |
| `/api/meetings/[id]` | GET/DELETE | Buscar/excluir reuniao especifica |
| `/api/meetings/from-text` | POST | Criar reuniao a partir de texto |
| `/api/projects` | GET/POST | Listar/criar projetos |
| `/api/tasks` | GET | Listar todas as tarefas |
| `/api/tasks/[id]` | PATCH/DELETE | Atualizar/excluir tarefa |
| `/api/tasks/[id]/subtasks` | GET/POST/PATCH/DELETE | CRUD de subtarefas (checklist) |
| `/api/tasks/bulk-create` | POST | Criacao em lote (max 50 tarefas) |
| `/api/dashboard/stats` | GET | Estatisticas e dados para graficos do dashboard |
| `/api/reports/project/[id]` | GET | Gerar relatorio PDF do projeto |
| `/api/contacts/[id]/suggest` | GET | Sugestoes de IA para contato do CRM |
| `/api/cron/task-reminders` | GET | Cron: lembrete de tarefas proximas do prazo |
| `/api/cron/weekly-summary` | GET | Cron: resumo semanal de produtividade |
| `/api/whatsapp` | POST | Enviar mensagem WhatsApp (Evolution API) |

---

## 6. Paginas da Aplicacao

| Rota | Tipo | Descricao |
|------|------|-----------|
| `/` | Server | Redirect para /dashboard ou /login |
| `/login` | Client | Tela de login com Google OAuth |
| `/dashboard` | Client | Dashboard com estatisticas e visao geral |
| `/meetings` | Client | Lista de reunioes em tabela |
| `/meetings/new` | Client | Upload de audio ou input de texto |
| `/meetings/[id]` | Client | Detalhe da reuniao com player e transcricao |
| `/meetings/[id]/review` | Client | Revisao de tarefas extraidas pela IA |
| `/tasks` | Client | Board Kanban com drag-and-drop |
| `/projects` | Client | Lista de projetos em cards |

---

## 7. Componentes Principais (Novos em v0.2.0)

| Componente | Descricao |
|------------|-----------|
| SubtaskChecklist | Checklist de subtarefas com toggle, adicionar, remover e reordenar |
| DashboardCharts | Container com 4 graficos: TasksPerWeekChart, PriorityDistributionChart, ProjectProgressChart, CrmFunnelChart |
| AiSuggestion | Exibe sugestoes da IA para contatos do CRM com acoes recomendadas |

---

## 8. Testes Automatizados

| Item | Detalhes |
|------|----------|
| Framework | Vitest + @testing-library/react |
| Total de testes | 34 |
| CI/CD | GitHub Actions (lint + typecheck + testes) |
| Cobertura | Componentes, utilitarios e endpoints |

---

## 9. Padroes Adotados

### Padrao de Resposta da API
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

### Validacao
- Zod schemas para validacao server-side (meetings, tasks, whatsapp)
- Validacao inline para endpoints simples (projects)
- Mensagens de erro em portugues

### Gerenciamento de Estado
- State local por componente (useState/useEffect)
- Sem state manager global (Context API, Redux, Zustand)
- Fetch on mount para carregamento de dados

### Tratamento de Erros
- Try-catch em todos os endpoints
- Console.error para logging server-side
- Toast notifications para feedback ao usuario
- Rollback em operacoes complexas (ex: transcribe com cleanup de storage)

### Idioma
- Interface 100% em portugues (BR)
- Prompts de IA em portugues
- Mensagens de erro em portugues
- Formatacao de datas com locale ptBR

---

## 10. Funcionalidades NAO Implementadas (Pendentes)

| Feature | Status | Observacoes |
|---------|--------|-------------|
| Perfil do usuario | Ausente | Nao ha pagina de perfil |
| Gestao de equipe/membros | Ausente | Modelo single-tenant simples |
| Notificacoes in-app | Ausente | Apenas toast transientes |
| Deploy em producao | Ausente | Apenas desenvolvimento local |
| Responsivo completo | Parcial | Funciona mas nao otimizado para mobile |
| Tarefas recorrentes | Ausente | Sem suporte a recorrencia |
| Supabase Realtime | Ausente | Atualizacoes em tempo real pendentes |
| Rate limiting nas APIs | Ausente | Sem protecao contra abuso |
| Error tracking (Sentry) | Ausente | Sem monitoramento de erros em producao |

---

## 11. Variaveis de Ambiente Necessarias

### Obrigatorias
```
AUTH_SECRET=                    # NextAuth secret (openssl rand -base64 32)
AUTH_GOOGLE_ID=                 # Google OAuth Client ID
AUTH_GOOGLE_SECRET=             # Google OAuth Client Secret
NEXT_PUBLIC_SUPABASE_URL=       # URL do projeto Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=  # Chave anonima do Supabase
SUPABASE_SERVICE_ROLE_KEY=      # Chave de servico do Supabase
OPENAI_API_KEY=                 # Para transcricao Whisper
GEMINI_API_KEY=                 # Para extracao de tarefas (primario)
```

### Opcionais
```
ANTHROPIC_API_KEY=              # Fallback para extracao de tarefas
ANTHROPIC_MODEL=                # Default: claude-sonnet-4-5-20250929
GEMINI_MODEL=                   # Default: gemini-2.0-flash
NEXTAUTH_URL=                   # Default: http://localhost:3000
RESEND_API_KEY=                 # Para envio de emails (Resend)
EVOLUTION_API_URL=              # URL da instancia Evolution API (WhatsApp)
EVOLUTION_API_KEY=              # Chave da Evolution API
CRON_SECRET=                    # Secret para autenticacao dos cron jobs (Vercel)
```

---

## 12. Como Executar

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variaveis de ambiente
cp .env.example .env
# Preencher as variaveis no .env

# 3. Configurar banco de dados
# Executar schema.sql no Supabase SQL Editor

# 4. Iniciar servidor de desenvolvimento
npm run dev

# 5. Acessar
# http://localhost:3000
```

### Scripts Disponiveis
```bash
npm run dev      # Servidor de desenvolvimento
npm run build    # Build de producao
npm run start    # Servidor de producao
npm run lint     # Verificacao de codigo (ESLint)
npm run test     # Executar testes (Vitest)
```

---

*Documento gerado por Pax (PO Agent) - Synkra AIOS*
*Ultima atualizacao: 2026-02-16*
