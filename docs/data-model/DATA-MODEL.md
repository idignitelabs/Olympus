# Modelo de Dados - Gestao Ignite

> Atualizado em: 2026-02-16
> Banco: Supabase (PostgreSQL)

---

## Diagrama de Entidades (Texto)

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│  projects   │────<│   meetings   │────<│ai_extractions│
│             │     │              │     │              │
│ id (PK)     │     │ id (PK)      │     │ id (PK)      │
│ name        │     │ project_id   │──┐  │ meeting_id   │
│ description │     │ title        │  │  │ raw_output   │
│ status      │     │ date         │  │  │tasks_suggested│
│ created_by  │     │ duration     │  │  │ created_at   │
│ created_at  │     │ audio_url    │  │  └──────────────┘
│ updated_at  │     │ transcription│  │
└──────┬──────┘     │ created_by   │  │
       │            │ processed    │  │
       │            │ created_at   │  │
       │            └──────┬───────┘  │
       │                   │          │
       │  ┌────────────────┘          │
       │  │                           │
       v  v                           │
┌──────────────┐     ┌──────────────┐ │
│    tasks     │────<│   comments   │ │
│              │     │              │ │
│ id (PK)      │     │ id (PK)      │ │
│ project_id   │─────│ task_id      │ │
│ meeting_id   │     │ author_id    │ │
│ title        │     │ content      │ │
│ description  │     │ created_at   │ │
│ status       │     └──────────────┘ │
│ priority     │                      │
│ assignee_id  │──────────────────────┘
│ due_date     │
│ approved     │     ┌──────────────┐
│ created_at   │────<│  subtasks    │
│ updated_at   │     │              │
└──────────────┘     │ id (PK)      │
                     │ task_id      │
                     │ title        │
                     │ completed    │
                     │ position     │
                     │ created_at   │
                     └──────────────┘

Legenda: ────< = relacao 1:N (um para muitos)
```

---

## Tabelas Atuais (v2)

### projects
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| name | VARCHAR(255) | NOT NULL | - | Nome do projeto |
| description | TEXT | NULL | - | Descricao |
| status | VARCHAR(20) | NOT NULL | 'active' | active, archived |
| created_by | UUID | NULL | auth.uid() | FK auth.users |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |
| updated_at | TIMESTAMPTZ | NOT NULL | now() | Auto-atualizado via trigger |

### meetings
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| project_id | UUID | NULL | - | FK projects.id (CASCADE) |
| title | VARCHAR(255) | NOT NULL | - | Titulo da reuniao |
| date | TIMESTAMPTZ | NOT NULL | now() | Data/hora da reuniao |
| duration | INTEGER | NULL | - | Duracao em minutos |
| audio_url | TEXT | NULL | - | URL do audio no Supabase Storage |
| transcription | TEXT | NULL | - | Texto transcrito |
| created_by | UUID | NULL | auth.uid() | FK auth.users |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |
| processed | BOOLEAN | NOT NULL | false | Se ja teve tarefas extraidas |

### tasks
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| project_id | UUID | NULL | - | FK projects.id (CASCADE) |
| meeting_id | UUID | NULL | - | FK meetings.id (SET NULL) |
| title | VARCHAR(255) | NOT NULL | - | Titulo da tarefa |
| description | TEXT | NULL | - | Descricao detalhada |
| status | VARCHAR(20) | NOT NULL | 'todo' | todo, in-progress, done |
| priority | VARCHAR(10) | NOT NULL | 'medium' | low, medium, high |
| assignee_id | UUID | NULL | - | FK auth.users (SET NULL) |
| due_date | DATE | NULL | - | Data de vencimento |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |
| updated_at | TIMESTAMPTZ | NOT NULL | now() | Auto-atualizado via trigger |
| approved | BOOLEAN | NOT NULL | true | Se foi aprovada na revisao |

### comments
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| task_id | UUID | NOT NULL | - | FK tasks.id (CASCADE) |
| author_id | UUID | NULL | auth.uid() | FK auth.users (SET NULL) |
| content | TEXT | NOT NULL | - | Conteudo do comentario |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |

### ai_extractions
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| meeting_id | UUID | NOT NULL | - | FK meetings.id (CASCADE) |
| raw_output | JSONB | NULL | - | Output bruto da IA |
| tasks_suggested | JSONB | NULL | - | Tarefas sugeridas estruturadas |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |

### subtasks
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| task_id | UUID | NOT NULL | - | FK tasks.id (CASCADE) |
| title | TEXT | NOT NULL | - | Titulo da subtarefa (max 300) |
| completed | BOOLEAN | NOT NULL | false | Status de conclusao |
| position | INTEGER | NOT NULL | 0 | Posicao de ordenacao |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |

---

## Indices

| Indice | Tabela | Colunas | Motivo |
|--------|--------|---------|--------|
| idx_tasks_assignee | tasks | assignee_id | Filtrar tarefas por responsavel |
| idx_tasks_status | tasks | status | Filtrar por status (Kanban) |
| idx_tasks_project | tasks | project_id | Tarefas de um projeto |
| idx_meetings_project | meetings | project_id | Reunioes de um projeto |
| idx_comments_task | comments | task_id | Comentarios de uma tarefa |
| idx_ai_extractions_meeting | ai_extractions | meeting_id | Extracoes de uma reuniao |
| idx_subtasks_task_id | subtasks | task_id | Subtarefas de uma tarefa |

---

## Triggers

| Trigger | Tabela | Evento | Acao |
|---------|--------|--------|------|
| set_projects_updated_at | projects | BEFORE UPDATE | Atualiza updated_at = now() |
| set_tasks_updated_at | tasks | BEFORE UPDATE | Atualiza updated_at = now() |

---

## Row Level Security (RLS)

**Modelo atual:** Todos os usuarios autenticados tem acesso total. Adequado para equipe de 3 pessoas.

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| projects | auth | auth | auth | - |
| meetings | auth | auth | auth | - |
| tasks | auth | auth | auth | auth |
| comments | auth | auth | auth | - |
| ai_extractions | auth | auth | - | - |
| subtasks | auth | auth | auth | auth |

**Storage (meeting-recordings bucket):**
- INSERT: authenticated
- SELECT: authenticated

**Politica RLS subtasks:** "Usuarios autenticados podem gerenciar subtarefas" (SELECT, INSERT, UPDATE, DELETE para authenticated).

---

## Relacionamentos

| Tabela Origem | Tabela Destino | Tipo | Coluna FK | On Delete |
|---------------|----------------|------|-----------|-----------|
| meetings | projects | N:1 | project_id | CASCADE |
| tasks | projects | N:1 | project_id | CASCADE |
| tasks | meetings | N:1 | meeting_id | SET NULL |
| comments | tasks | N:1 | task_id | CASCADE |
| ai_extractions | meetings | N:1 | meeting_id | CASCADE |
| subtasks | tasks | N:1 | task_id | CASCADE |

---

## Tabelas Planejadas (v2 - CRM)

### contacts (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| name | VARCHAR(255) | NOT NULL | - | Nome completo |
| email | VARCHAR(255) | NULL | - | Email |
| phone | VARCHAR(20) | NULL | - | Telefone/WhatsApp |
| instagram | VARCHAR(100) | NULL | - | @ do Instagram |
| origin | VARCHAR(50) | NULL | - | Origem: instagram, timo, indicacao, site |
| tags | TEXT[] | NULL | '{}' | Array de tags |
| notes | TEXT | NULL | - | Anotacoes livres |
| pipeline_stage_id | UUID | NULL | - | FK pipeline_stages.id |
| created_by | UUID | NULL | auth.uid() | Quem cadastrou |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |
| updated_at | TIMESTAMPTZ | NOT NULL | now() | Auto-atualizado |

### pipelines (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| name | VARCHAR(255) | NOT NULL | - | Nome do pipeline |
| description | TEXT | NULL | - | Descricao |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data de criacao |

### pipeline_stages (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| pipeline_id | UUID | NOT NULL | - | FK pipelines.id |
| name | VARCHAR(255) | NOT NULL | - | Nome do estagio |
| position | INTEGER | NOT NULL | 0 | Ordem no pipeline |
| color | VARCHAR(7) | NULL | '#6366f1' | Cor hex |

### interactions (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| contact_id | UUID | NOT NULL | - | FK contacts.id |
| type | VARCHAR(50) | NOT NULL | - | email, whatsapp, instagram, telefone, reuniao |
| description | TEXT | NOT NULL | - | Descricao da interacao |
| created_by | UUID | NULL | auth.uid() | Quem registrou |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data |

### notifications_config (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| user_id | UUID | NOT NULL | - | FK auth.users |
| whatsapp_number | VARCHAR(20) | NULL | - | Numero WhatsApp |
| notify_task_assigned | BOOLEAN | NOT NULL | true | Notificar tarefa atribuida |
| notify_task_due | BOOLEAN | NOT NULL | true | Notificar prazo proximo |
| notify_meeting_summary | BOOLEAN | NOT NULL | true | Notificar resumo reuniao |
| notify_daily_digest | BOOLEAN | NOT NULL | false | Resumo diario |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data |
| updated_at | TIMESTAMPTZ | NOT NULL | now() | Auto-atualizado |

### calendar_events (NOVO)
| Coluna | Tipo | Nullable | Default | Descricao |
|--------|------|----------|---------|-----------|
| id | UUID | NOT NULL | gen_random_uuid() | Chave primaria |
| title | VARCHAR(255) | NOT NULL | - | Titulo do evento |
| description | TEXT | NULL | - | Descricao |
| start_at | TIMESTAMPTZ | NOT NULL | - | Inicio |
| end_at | TIMESTAMPTZ | NULL | - | Fim |
| type | VARCHAR(30) | NOT NULL | 'event' | meeting, task_due, launch, event |
| google_event_id | VARCHAR(255) | NULL | - | ID do Google Calendar |
| project_id | UUID | NULL | - | FK projects.id |
| created_by | UUID | NULL | auth.uid() | Quem criou |
| created_at | TIMESTAMPTZ | NOT NULL | now() | Data |

---

## Diagrama v2 (com novas tabelas)

```
┌───────────┐  ┌──────────┐  ┌────────────────┐
│ pipelines │─<│ pipeline │─<│   contacts     │
│           │  │ _stages  │  │                │
└───────────┘  └──────────┘  │ pipeline_stage │
                              │ _id (FK)       │
                              └───────┬────────┘
                                      │
                              ┌───────┴────────┐
                              │ interactions   │
                              └────────────────┘

┌──────────┐  ┌──────────────────┐  ┌─────────────────┐
│ auth     │─<│notifications     │  │ calendar_events │
│ .users   │  │_config           │  │                 │
└──────────┘  └──────────────────┘  │ project_id (FK) │
                                     └─────────────────┘
```
