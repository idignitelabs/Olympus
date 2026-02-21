# Story 2.2 - WhatsApp: Notificacoes Automaticas para Equipe

> **Fase:** 2 - CRM + WhatsApp + Calendario
> **Prioridade:** Alta
> **Complexidade:** Media
> **Estimativa:** 3-4 dias
> **Status:** [~] Em Andamento (core implementado, falta infra Evolution API)
> **Dependencias:** Provedor de WhatsApp API definido e configurado (Evolution API ou Z-API)

---

## Contexto

A equipe da Ignite (3 pessoas) utiliza WhatsApp como principal canal de comunicacao diaria. Atualmente, decisoes tomadas em reunioes, atribuicao de tarefas e lembretes de prazo dependem inteiramente de comunicacao manual. Isso causa:

- Tarefas que caem no esquecimento por falta de follow-up
- Atrasos por falta de lembrete de prazos proximos
- Resumos de reuniao que nao chegam a toda equipe de forma estruturada
- Nenhum registro formal de notificacoes enviadas

**Importante:** Este modulo e exclusivamente para notificacoes internas da equipe (3 usuarios). NAO e um sistema de atendimento ao publico e nao envolve chatbot ou respostas automaticas para clientes.

## Objetivo

Implementar um sistema de notificacoes automaticas via WhatsApp para a equipe interna, cobrindo quatro cenarios principais: tarefa atribuida, prazo proximo (D-1), resumo pos-reuniao e resumo diario opcional. O sistema deve ser configuravel por usuario e manter log de todas as notificacoes enviadas.

---

## Criterios de Aceitacao

### Configuracao de Notificacoes
- [ ] Pagina `/settings` com tab/secao de notificacoes WhatsApp
- [ ] Cadastro de numero WhatsApp por usuario (com validacao de formato)
- [ ] Toggle individual por tipo de notificacao:
  - [ ] Tarefa atribuida a mim
  - [ ] Prazo proximo (D-1 do vencimento)
  - [ ] Resumo pos-reuniao (ata + tarefas extraidas)
  - [ ] Resumo diario de tarefas pendentes
- [ ] Salvar preferencias no banco de dados
- [ ] Feedback visual de confirmacao ao salvar

### Notificacao: Tarefa Atribuida
- [x] Enviar notificacao WhatsApp quando uma tarefa e atribuida a um usuario
- [x] Mensagem inclui: titulo da tarefa, projeto, prioridade, prazo (se houver), link para o sistema
- [x] Respeitar toggle do usuario (se desativou, nao envia)
- [ ] Registrar envio no log de notificacoes

### Notificacao: Prazo Proximo (D-1)
- [x] Enviar lembrete WhatsApp 1 dia antes do vencimento da tarefa
- [x] Mensagem inclui: titulo da tarefa, prazo, status atual, link para o sistema
- [x] Nao enviar se a tarefa ja esta concluida (status "done")
- [x] Respeitar toggle do usuario (via notification_preferences)
- [x] Executar via cron job diario (horario configuravel, padrao: 09:00)

### Notificacao: Resumo Pos-Reuniao
- [x] Enviar resumo automatico apos uma reuniao ser processada pela IA
- [x] Mensagem inclui: titulo da reuniao, resumo gerado pela IA, lista de tarefas extraidas, link para detalhes
- [x] Enviar para todos os membros que tenham esta notificacao ativa
- [x] Disparar automaticamente ao finalizar processamento de transcricao

### Notificacao: Resumo Diario (Opcional)
- [x] Enviar resumo diario de tarefas pendentes do usuario (via weekly-summary cron)
- [x] Mensagem inclui: quantidade de tarefas por status, tarefas com prazo hoje, tarefas atrasadas
- [x] Desativado por padrao (opt-in)
- [x] Executar via cron job diario (horario: 08:00)

### Configuracao do Provedor
- [ ] Secao de configuracao do provedor de API na pagina `/settings` (visivel apenas para admin)
- [ ] Suporte a Evolution API (self-hosted, gratuito) e Z-API (hosted, pago)
- [ ] Campos: URL da API, token/chave de autenticacao, instancia
- [ ] Botao de teste: enviar mensagem de teste para verificar configuracao
- [ ] Armazenar credenciais de forma segura (variaveis de ambiente)

### Log de Notificacoes
- [ ] Tabela de log com todas as notificacoes enviadas
- [ ] Campos: destinatario, tipo, conteudo resumido, status (enviado/falhou), timestamp
- [ ] Visualizacao do log na pagina `/settings` (tab historico)
- [ ] Retry automatico em caso de falha (maximo 3 tentativas)

---

## Tarefas Tecnicas

### 1. Banco de Dados (Supabase)

#### 1.1 Criar tabela `notifications_config`
```sql
CREATE TABLE notifications_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  whatsapp_number VARCHAR(20),
  notify_task_assigned BOOLEAN NOT NULL DEFAULT true,
  notify_task_due BOOLEAN NOT NULL DEFAULT true,
  notify_meeting_summary BOOLEAN NOT NULL DEFAULT true,
  notify_daily_digest BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);
```
- [ ] Criar tabela `notifications_config` conforme DATA-MODEL.md
- [ ] Criar trigger `set_notifications_config_updated_at`
- [ ] Configurar RLS: usuario so acessa sua propria configuracao
- [ ] Criar indice unico em `user_id`

#### 1.2 Criar tabela `notification_log`
```sql
CREATE TABLE notification_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  type VARCHAR(50) NOT NULL,  -- task_assigned, task_due, meeting_summary, daily_digest
  recipient_number VARCHAR(20) NOT NULL,
  content TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',  -- pending, sent, failed
  error_message TEXT,
  attempts INTEGER NOT NULL DEFAULT 0,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
- [ ] Criar tabela `notification_log`
- [ ] Criar indices: `idx_notification_log_user`, `idx_notification_log_type`, `idx_notification_log_status`
- [ ] Configurar RLS

### 2. Servico WhatsApp (Abstrato)

- [x] Criar interface `WhatsAppProvider` com metodo `sendMessage(number, message): Promise<boolean>`
- [x] Implementar `EvolutionApiProvider` (Evolution API)
- [ ] Implementar `ZApiProvider` (Z-API) - opcional, para flexibilidade
- [x] Factory function que retorna o provider configurado baseado em variavel de ambiente
- [x] Tratamento de erros e retry logic (3 tentativas com backoff exponencial)

```typescript
// src/lib/whatsapp/provider.ts
interface WhatsAppProvider {
  sendMessage(number: string, message: string): Promise<SendResult>;
  validateNumber(number: string): Promise<boolean>;
}

interface SendResult {
  success: boolean;
  messageId?: string;
  error?: string;
}
```

### 3. Templates de Mensagem

- [ ] Template: tarefa atribuida
- [ ] Template: lembrete de prazo (D-1)
- [ ] Template: resumo pos-reuniao
- [x] Template: resumo diario

```typescript
// src/lib/whatsapp/templates.ts

// Exemplo - Tarefa Atribuida:
// ───────────────────────
// 📋 *Nova Tarefa Atribuida*
//
// *Tarefa:* Revisar conteudo do post sobre protetor solar
// *Projeto:* Conteudo Dra. Carolina
// *Prioridade:* Alta
// *Prazo:* 20/02/2026
//
// Acesse: https://gestao-ignite.vercel.app/kanban
// ───────────────────────
```

### 4. API Routes

- [ ] `GET /api/notifications/config` - Obter configuracao do usuario atual
- [ ] `PUT /api/notifications/config` - Atualizar configuracao (validacao Zod)
- [ ] `POST /api/notifications/whatsapp/send` - Enviar notificacao (uso interno)
- [ ] `POST /api/notifications/whatsapp/test` - Enviar mensagem de teste
- [ ] `GET /api/notifications/log` - Listar log de notificacoes (paginado)

### 5. Cron Jobs

#### 5.1 Lembrete D-1 (Prazo Proximo)
- [ ] Cron job executando diariamente as 09:00 (Vercel Cron ou Supabase pg_cron)
- [ ] Buscar tarefas com `due_date = tomorrow` e `status != 'done'`
- [ ] Para cada tarefa, verificar se o assignee tem notificacao ativa
- [ ] Enviar mensagem e registrar no log

```typescript
// src/app/api/cron/task-reminders/route.ts
// Vercel Cron: vercel.json -> { "crons": [{ "path": "/api/cron/task-reminders", "schedule": "0 12 * * *" }] }
```

#### 5.2 Resumo Diario
- [ ] Cron job executando diariamente as 08:00
- [ ] Buscar usuarios com `notify_daily_digest = true`
- [ ] Para cada usuario, compilar: tarefas pendentes, atrasadas, com prazo hoje
- [ ] Enviar resumo e registrar no log

### 6. Integracao com Fluxo Existente

#### 6.1 Trigger ao atribuir tarefa
- [ ] No endpoint `PUT /api/tasks/[id]` (ou similar), ao detectar mudanca de `assignee_id`:
  - Verificar se novo assignee tem notificacao ativa
  - Enviar notificacao WhatsApp
  - Registrar no log

#### 6.2 Trigger pos-reuniao
- [ ] No fluxo de processamento de reuniao (apos IA extrair tarefas):
  - Buscar todos os usuarios com `notify_meeting_summary = true`
  - Compilar resumo da reuniao + tarefas extraidas
  - Enviar para cada usuario
  - Registrar no log

### 7. Pagina de Configuracoes

- [ ] Pagina `/settings` (se nao existir, criar)
- [ ] Tab "Notificacoes" com formulario de configuracao
- [ ] Campo de numero WhatsApp com mascara de input (+55 XX XXXXX-XXXX)
- [ ] Toggles (switches) para cada tipo de notificacao
- [ ] Secao "Historico" com log de notificacoes recentes
- [ ] Secao "Provedor" (admin only) com configuracao da API

### 8. Schemas de Validacao (Zod)

- [ ] `notificationConfigSchema` - Validacao da configuracao (numero formato, booleans)
- [ ] `sendNotificationSchema` - Validacao do payload de envio
- [ ] `whatsappNumberSchema` - Validacao de numero brasileiro (+55XXXXXXXXXXX)

---

## Regras de Negocio

1. **Apenas equipe interna** - O sistema envia notificacoes apenas para os 3 membros da equipe cadastrados.
2. **Opt-out por tipo** - Cada usuario controla quais notificacoes deseja receber.
3. **Resumo diario e opt-in** - Desativado por padrao, usuario precisa ativar manualmente.
4. **Horarios dos cron jobs** sao fixos inicialmente (08:00 e 09:00 BRT), mas podem ser configuraveis no futuro.
5. **Falha silenciosa** - Se o envio falhar, registrar no log e tentar novamente (max 3x). Nao bloquear o fluxo principal.
6. **Sem leitura de respostas** - O sistema apenas envia mensagens, nao le respostas do WhatsApp.
7. **Credenciais do provedor** ficam em variaveis de ambiente (.env), nunca no banco de dados.
8. **Rate limiting** - Maximo de 60 mensagens por hora para evitar bloqueio pelo WhatsApp.

---

## Variaveis de Ambiente Necessarias

```env
# WhatsApp API Provider
WHATSAPP_PROVIDER=evolution  # evolution | zapi
WHATSAPP_API_URL=http://localhost:8080  # URL da API
WHATSAPP_API_KEY=your-api-key
WHATSAPP_INSTANCE=gestao-ignite  # Nome da instancia

# Cron Secret (Vercel)
CRON_SECRET=your-cron-secret
```

---

## Decisoes Tecnicas Pendentes

| Decisao | Opcoes | Recomendacao |
|---------|--------|-------------|
| Provedor WhatsApp | Evolution API (gratis, self-hosted) vs Z-API (pago, hosted) | Evolution API para comecar (custo zero) |
| Hospedagem cron | Vercel Cron (gratis, limitado) vs Supabase pg_cron | Vercel Cron (mais simples) |
| Formato numero | Internacional (+5511...) vs Nacional (11...) | Internacional com +55 |

---

## Fluxo de Notificacao (Diagrama)

```
Evento no Sistema (tarefa atribuida, prazo D-1, reuniao processada)
    │
    v
Verificar: usuario tem notificacao ativa para este tipo?
    │
    ├── NAO -> Fim (nao envia)
    │
    └── SIM -> Buscar numero WhatsApp do usuario
                │
                v
              Renderizar template de mensagem
                │
                v
              Chamar WhatsApp Provider (Evolution API / Z-API)
                │
                ├── SUCESSO -> Registrar no log (status: sent)
                │
                └── FALHA -> Registrar no log (status: failed)
                             │
                             v
                           Retry (max 3x com backoff)
                             │
                             ├── SUCESSO -> Atualizar log (sent)
                             └── FALHA -> Log final (failed, error_message)
```

---

## Definicao de Pronto (DoD)

- [ ] Tabelas `notifications_config` e `notification_log` criadas no Supabase
- [ ] Pagina `/settings` com configuracao de notificacoes funcionando
- [ ] Pelo menos 1 provedor WhatsApp implementado (Evolution API)
- [ ] Notificacao de tarefa atribuida funcionando end-to-end
- [ ] Notificacao de prazo D-1 funcionando via cron
- [ ] Notificacao de resumo pos-reuniao funcionando
- [ ] Resumo diario implementado (opt-in)
- [ ] Log de notificacoes visivel na interface
- [ ] Templates de mensagem formatados e legiveis
- [ ] Tratamento de erros com retry
- [ ] Testes para servico de notificacao
- [ ] Sem erros de lint (`npm run lint`)
- [ ] Sem erros de tipo (`npm run typecheck`)

---

## Lista de Arquivos

> Atualizar conforme implementacao

| Arquivo | Status | Descricao |
|---------|--------|-----------|
| `supabase/migrations/XXX_create_notification_tables.sql` | [ ] | Migration das tabelas de notificacao |
| `src/app/settings/page.tsx` | [ ] | Pagina de configuracoes |
| `src/app/api/notifications/config/route.ts` | [ ] | API configuracao de notificacoes |
| `src/app/api/notifications/whatsapp/send/route.ts` | [ ] | API envio de notificacao |
| `src/app/api/notifications/whatsapp/test/route.ts` | [ ] | API teste de envio |
| `src/app/api/notifications/log/route.ts` | [ ] | API log de notificacoes |
| `src/app/api/cron/task-reminders/route.ts` | [x] | Cron: lembretes D-1 + WhatsApp |
| `src/app/api/cron/daily-digest/route.ts` | [ ] | Cron: resumo diario |
| `lib/api-clients/whatsapp.ts` | [x] | Client Evolution API (sendWhatsAppMessage, formatDailyDigest, graceful fallback) |
| `src/lib/whatsapp/provider.ts` | [ ] | Interface e factory do provider |
| `src/lib/whatsapp/evolution-api.ts` | [ ] | Implementacao Evolution API |
| `src/lib/whatsapp/z-api.ts` | [ ] | Implementacao Z-API (opcional) |
| `src/lib/whatsapp/templates.ts` | [ ] | Templates de mensagem |
| `src/lib/validations/notification.ts` | [ ] | Schemas Zod |
| `src/components/settings/NotificationConfig.tsx` | [ ] | Formulario de configuracao |
| `src/components/settings/NotificationLog.tsx` | [ ] | Visualizacao do log |

---

*Story 2.2 - WhatsApp | Gestao Ignite | Fase 2*
