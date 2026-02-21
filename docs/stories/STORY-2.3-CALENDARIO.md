# Story 2.3 - Calendario: Agenda Integrada com Google Calendar

> **Fase:** 2 - CRM + WhatsApp + Calendario
> **Prioridade:** Alta
> **Complexidade:** Alta (integracao com API externa)
> **Estimativa:** 4-6 dias
> **Status:** [x] Concluida
> **Dependencias:** Google Calendar API configurada, OAuth scope atualizado no NextAuth

---

## Contexto

A equipe da Ignite (3 pessoas) utiliza Google Calendar para gerenciar compromissos pessoais e reunioes de trabalho. Porem, nao ha visao integrada entre o calendario e o sistema de gestao. Consequencias:

- Reunioes agendadas no Google Calendar nao aparecem no sistema
- Prazos de tarefas nao sao visiveis no calendario
- Datas de lancamento (ex: live do Timo) ficam apenas em anotacoes
- Nao ha visao unificada de "o que acontece esta semana" combinando tarefas, reunioes e eventos
- Eventos criados no sistema nao se refletem no Google Calendar da equipe

## Objetivo

Implementar um modulo de calendario que oferca visao unificada de reunioes, prazos de tarefas, lancamentos e eventos, com sincronizacao bidirecional com Google Calendar. O calendario deve ser a "visao de agenda" do sistema, permitindo a equipe ver tudo o que esta planejado em um unico lugar.

---

## Criterios de Aceitacao

### Visualizacao de Calendario
- [ ] Pagina `/calendar` com visualizacao de calendario mensal
- [ ] Visualizacao alternativa semanal (toggle mes/semana)
- [ ] Navegacao entre meses e semanas (botoes anterior/proximo)
- [ ] Botao "Hoje" para voltar a data atual
- [ ] Header mostrando mes/ano ou semana atual
- [ ] Responsivo: mes em desktop, semana em mobile

### Eventos no Calendario
- [ ] Mostrar reunioes agendadas no calendario (vindas da tabela `meetings`)
- [ ] Mostrar prazos de tarefas no calendario (vindas da tabela `tasks` com `due_date`)
- [ ] Criar evento manual via formulario (titulo, descricao, data/hora inicio, data/hora fim, tipo)
- [ ] Editar evento existente
- [ ] Excluir evento com confirmacao

### Tipos de Evento e Cores
- [ ] Reuniao: cor azul (#3b82f6)
- [ ] Prazo de tarefa: cor vermelha (#ef4444)
- [ ] Lancamento: cor verde (#22c55e)
- [ ] Evento geral: cor roxa (#8b5cf6)
- [ ] Legenda de cores visivel no calendario
- [ ] Icone diferente por tipo no slot do evento

### Integracao Google Calendar - Leitura
- [ ] Sincronizar eventos do Google Calendar para exibicao no sistema
- [ ] Mostrar eventos do Google Calendar com indicador visual (icone Google)
- [ ] Buscar eventos do Google Calendar via API (googleapis)
- [ ] Periodo de sincronizacao: mes atual + 1 mes futuro
- [ ] Botao "Sincronizar agora" para forcar atualizacao
- [ ] Cache local para evitar chamadas excessivas a API

### Integracao Google Calendar - Escrita
- [ ] Ao criar evento no sistema, opcao de sincronizar com Google Calendar
- [ ] Ao criar reuniao no sistema, criar evento correspondente no Google Calendar
- [ ] Eventos sincronizados armazenam `google_event_id` para referencia
- [ ] Nao duplicar eventos ja sincronizados

### Interacao com Eventos
- [ ] Clicar em evento para ver detalhes (popover ou dialog)
- [ ] Se e reuniao: link para pagina da reuniao (`/meetings/[id]` ou similar)
- [ ] Se e prazo de tarefa: link para o Kanban com tarefa em destaque
- [ ] Se e evento manual: abrir dialog de edicao
- [ ] Se e evento do Google: link para abrir no Google Calendar

### Navegacao
- [ ] Navegacao fluida entre meses/semanas sem reload
- [ ] Manter estado do tipo de visualizacao (mes/semana) ao navegar
- [ ] URL refletindo o periodo visualizado (query params opcionais)

---

## Tarefas Tecnicas

### 1. Banco de Dados (Supabase)

#### 1.1 Criar tabela `calendar_events`
```sql
CREATE TABLE calendar_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ,
  type VARCHAR(30) NOT NULL DEFAULT 'event',  -- meeting, task_due, launch, event
  google_event_id VARCHAR(255),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  meeting_id UUID REFERENCES meetings(id) ON DELETE CASCADE,
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
- [ ] Criar tabela `calendar_events` conforme DATA-MODEL.md (com colunas adicionais `meeting_id` e `task_id`)
- [ ] Criar indices: `idx_calendar_events_start`, `idx_calendar_events_type`, `idx_calendar_events_google_id`
- [ ] Configurar RLS: SELECT, INSERT, UPDATE, DELETE para usuarios autenticados
- [ ] Criar indice unico parcial em `google_event_id` (WHERE google_event_id IS NOT NULL) para evitar duplicatas

### 2. Configuracao Google Calendar API

#### 2.1 Dependencias
- [ ] Instalar `googleapis` (`npm install googleapis`)
- [ ] Instalar tipos se necessario

#### 2.2 OAuth Scope
- [ ] Atualizar configuracao do NextAuth para incluir scope `https://www.googleapis.com/auth/calendar`
- [ ] Atualizar scope no Google Cloud Console (APIs & Services > OAuth consent screen)
- [ ] Garantir que o token de acesso inclua permissao de calendario
- [ ] Armazenar `access_token` e `refresh_token` para chamadas a API

#### 2.3 Servico Google Calendar
```typescript
// src/lib/google/calendar.ts
import { google } from 'googleapis';

export class GoogleCalendarService {
  private calendar;

  constructor(accessToken: string) {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    this.calendar = google.calendar({ version: 'v3', auth });
  }

  async listEvents(timeMin: string, timeMax: string): Promise<CalendarEvent[]>;
  async createEvent(event: CreateEventInput): Promise<string>; // returns google_event_id
  async updateEvent(eventId: string, event: UpdateEventInput): Promise<void>;
  async deleteEvent(eventId: string): Promise<void>;
}
```
- [ ] Implementar `GoogleCalendarService` com metodos CRUD
- [ ] Tratamento de erros: token expirado, sem permissao, API indisponivel
- [ ] Refresh automatico do token quando necessario

### 3. API Routes

- [ ] `GET /api/calendar` - Listar eventos do sistema para periodo (query: startDate, endDate)
- [ ] `POST /api/calendar` - Criar evento manual (validacao Zod)
- [ ] `PUT /api/calendar/[id]` - Atualizar evento
- [ ] `DELETE /api/calendar/[id]` - Excluir evento
- [ ] `GET /api/calendar/sync` - Sincronizar eventos do Google Calendar (leitura)
- [ ] `POST /api/calendar/sync` - Forcar sincronizacao bidirecional

#### Logica do endpoint GET /api/calendar
```
1. Buscar calendar_events no periodo solicitado
2. Buscar meetings no periodo solicitado (converter para formato de evento)
3. Buscar tasks com due_date no periodo solicitado (converter para formato de evento)
4. Mesclar tudo em uma lista unificada
5. Retornar ordenado por data
```

### 4. Schemas de Validacao (Zod)

- [ ] `calendarEventSchema` - Validacao de evento (titulo obrigatorio, start_at obrigatorio, type enum)
- [ ] `calendarQuerySchema` - Validacao dos parametros de consulta (startDate, endDate formato ISO)
- [ ] `calendarSyncSchema` - Validacao de parametros de sincronizacao

```typescript
// src/lib/validations/calendar.ts
const calendarEventSchema = z.object({
  title: z.string().min(1, 'Titulo obrigatorio').max(255),
  description: z.string().optional(),
  start_at: z.string().datetime(),
  end_at: z.string().datetime().optional(),
  type: z.enum(['meeting', 'task_due', 'launch', 'event']),
  project_id: z.string().uuid().optional(),
  sync_to_google: z.boolean().optional().default(false),
});
```

### 5. Pagina e Componentes

#### 5.1 Pagina `/calendar`
- [ ] Pagina principal com calendario
- [ ] Toolbar: navegacao (anterior/hoje/proximo), toggle mes/semana, botao novo evento, botao sincronizar
- [ ] Legenda de cores dos tipos de evento
- [ ] Integrar biblioteca de calendario (react-big-calendar ou similar)

#### 5.2 Componentes
- [ ] `CalendarView` - Componente principal do calendario (wrapper da biblioteca)
- [ ] `CalendarToolbar` - Toolbar customizada com navegacao e acoes
- [ ] `EventFormDialog` - Dialog para criar/editar evento
- [ ] `EventDetailPopover` - Popover ao clicar em evento (detalhes + links)
- [ ] `CalendarLegend` - Legenda de cores por tipo de evento
- [ ] `SyncButton` - Botao de sincronizacao com Google Calendar (com loading state)

#### 5.3 Biblioteca de Calendario
- [ ] Instalar `react-big-calendar` e `moment` (ou alternativa como `date-fns`)
- [ ] Configurar localizacao PT-BR (nomes de meses, dias da semana)
- [ ] Customizar estilos para combinar com shadcn/ui e dark mode
- [ ] Configurar views: month e week

```bash
npm install react-big-calendar moment
npm install -D @types/react-big-calendar
```

### 6. Mapeamento de Dados para Eventos

#### Reunioes -> Eventos
```typescript
// Converter meeting para evento de calendario
{
  id: meeting.id,
  title: meeting.title,
  start_at: meeting.date,
  end_at: addMinutes(meeting.date, meeting.duration || 60),
  type: 'meeting',
  source: 'meeting',
  sourceId: meeting.id,
  color: '#3b82f6'
}
```

#### Tarefas -> Eventos
```typescript
// Converter task com due_date para evento de calendario
{
  id: task.id,
  title: `Prazo: ${task.title}`,
  start_at: task.due_date,  // all-day event
  type: 'task_due',
  source: 'task',
  sourceId: task.id,
  color: '#ef4444'
}
```

#### Google Calendar -> Eventos
```typescript
// Converter evento do Google para formato interno
{
  id: generated_uuid,
  title: googleEvent.summary,
  description: googleEvent.description,
  start_at: googleEvent.start.dateTime || googleEvent.start.date,
  end_at: googleEvent.end.dateTime || googleEvent.end.date,
  type: 'event',
  source: 'google',
  google_event_id: googleEvent.id,
  color: '#8b5cf6'
}
```

### 7. Navegacao

- [ ] Adicionar link "Calendario" no sidebar/navbar principal
- [ ] Icone de calendario no menu (CalendarIcon do lucide-react)

---

## Regras de Negocio

1. **Eventos de reunioes e tarefas sao derivados** - Nao sao armazenados como duplicatas na tabela `calendar_events`. Sao buscados diretamente das tabelas `meetings` e `tasks` e convertidos para o formato de evento no momento da consulta.
2. **Apenas eventos manuais e do Google ficam na tabela `calendar_events`** - Para evitar duplicacao de dados.
3. **Sincronizacao com Google e por usuario** - Cada usuario ve seus proprios eventos do Google Calendar. Eventos compartilhados aparecem para todos.
4. **A sincronizacao de leitura nao persiste dados do Google** - Eventos do Google sao buscados em tempo real (com cache de curta duracao) para evitar dessincronizacao.
5. **A sincronizacao de escrita persiste o `google_event_id`** - Para evitar criacao duplicada.
6. **Horarios em UTC** - Todos os horarios sao armazenados em UTC e convertidos para o fuso do usuario (BRT/America/Sao_Paulo) na exibicao.
7. **Lancamentos** sao eventos especiais criados manualmente com tipo "launch" (ex: "Live de Lancamento Timo").
8. **Eventos all-day** - Prazos de tarefas sao mostrados como eventos de dia inteiro (sem hora especifica).

---

## Configuracao do Google Cloud Console

### Passos necessarios:
1. Acessar [Google Cloud Console](https://console.cloud.google.com)
2. Selecionar o projeto existente (mesmo usado para Google OAuth)
3. Ativar "Google Calendar API" em APIs & Services > Library
4. Adicionar scope `https://www.googleapis.com/auth/calendar` no OAuth consent screen
5. Atualizar o NextAuth config para solicitar o scope de calendario
6. Testar com uma conta de teste

### Scopes OAuth necessarios:
```
openid
email
profile
https://www.googleapis.com/auth/calendar        # Leitura e escrita
https://www.googleapis.com/auth/calendar.events  # Alternativa mais restrita
```

---

## Wireframe (Texto)

```
┌──────────────────────────────────────────────────────────────┐
│  Calendario                                                   │
├──────────────────────────────────────────────────────────────┤
│  [< Anterior]  Fevereiro 2026  [Proximo >]    [Hoje]         │
│  [Mes] [Semana]                    [Sincronizar] [+ Evento]  │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐               │
│  │ Seg │ Ter │ Qua │ Qui │ Sex │ Sab │ Dom │               │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤               │
│  │     │     │     │     │     │     │     │               │
│  │     │  🔵 │     │     │  🔴 │     │     │               │
│  │     │Reun │     │     │Prazo│     │     │               │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤               │
│  │     │     │  🟢 │     │     │     │     │               │
│  │     │     │Live │     │     │     │     │               │
│  │     │     │Timo │     │     │     │     │               │
│  ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤               │
│  │  🟣 │     │     │  🔵 │     │     │     │               │
│  │Event│     │     │Reun │     │     │     │               │
│  │     │     │     │     │     │     │     │               │
│  └─────┴─────┴─────┴─────┴─────┴─────┴─────┘               │
│                                                               │
│  Legenda: 🔵 Reuniao  🔴 Prazo  🟢 Lancamento  🟣 Evento    │
│                                                               │
├──────────────────────────────────────────────────────────────┤
│  POPOVER (ao clicar em evento):                               │
│  ┌─────────────────────────┐                                  │
│  │ Reuniao de Alinhamento  │                                  │
│  │ 15/02 - 14:00 as 15:00 │                                  │
│  │ Projeto: Marketing      │                                  │
│  │ [Ver Reuniao] [Editar]  │                                  │
│  └─────────────────────────┘                                  │
└──────────────────────────────────────────────────────────────┘
```

---

## Definicao de Pronto (DoD)

- [ ] Tabela `calendar_events` criada no Supabase com RLS
- [ ] Google Calendar API configurada e scope OAuth atualizado
- [ ] Pagina `/calendar` funcional com visualizacao mes e semana
- [ ] Reunioes e prazos de tarefas aparecendo no calendario
- [ ] Criar/editar/excluir evento manual funcionando
- [ ] Cores por tipo de evento aplicadas
- [ ] Sincronizacao de leitura do Google Calendar funcionando
- [ ] Sincronizacao de escrita para Google Calendar funcionando
- [ ] Clicar em evento mostra detalhes e link para recurso original
- [ ] Navegacao entre meses/semanas funcionando
- [ ] Calendario localizado em PT-BR
- [ ] Responsivo (semana em mobile, mes em desktop)
- [ ] Dark mode compativel
- [ ] Sem erros de lint (`npm run lint`)
- [ ] Sem erros de tipo (`npm run typecheck`)

---

## Lista de Arquivos

> Atualizar conforme implementacao

| Arquivo | Status | Descricao |
|---------|--------|-----------|
| `supabase/migrations/XXX_create_calendar_events.sql` | [ ] | Migration da tabela calendar_events |
| `src/app/calendar/page.tsx` | [ ] | Pagina principal do calendario |
| `src/app/api/calendar/route.ts` | [ ] | API CRUD eventos (GET, POST) |
| `src/app/api/calendar/[id]/route.ts` | [ ] | API evento individual (PUT, DELETE) |
| `src/app/api/calendar/sync/route.ts` | [ ] | API sincronizacao Google Calendar |
| `src/lib/google/calendar.ts` | [ ] | Servico Google Calendar API |
| `src/lib/validations/calendar.ts` | [ ] | Schemas Zod |
| `src/components/calendar/CalendarView.tsx` | [ ] | Componente principal do calendario |
| `src/components/calendar/CalendarToolbar.tsx` | [ ] | Toolbar de navegacao e acoes |
| `src/components/calendar/EventFormDialog.tsx` | [ ] | Dialog criar/editar evento |
| `src/components/calendar/EventDetailPopover.tsx` | [ ] | Popover de detalhes do evento |
| `src/components/calendar/CalendarLegend.tsx` | [ ] | Legenda de cores |
| `src/components/calendar/SyncButton.tsx` | [ ] | Botao de sincronizacao |
| `package.json` | [ ] | Adicionar react-big-calendar, googleapis |

---

*Story 2.3 - Calendario | Gestao Ignite | Fase 2*
