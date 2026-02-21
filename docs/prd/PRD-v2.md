# PRD - Gestao Ignite v2.0

> Product Requirements Document
> Data: 2026-02-15
> Status: Draft
> Autor: Equipe Ignite

---

## 1. Visao Geral

### 1.1 Problema
A Ignite e uma agencia de marketing com 3 pessoas que gerencia projetos, reunioes, tarefas e o lancamento de produtos digitais. Os processos atuais sao fragmentados entre WhatsApp, Google Drive, Notion e ferramentas avulsas, causando perda de informacao, falta de follow-up e dificuldade de medir resultados.

### 1.2 Solucao
**Gestao Ignite** e um sistema centralizado e inteligente de gestao do negocio que unifica:
- Gestao de projetos e tarefas (Kanban)
- Reunioes com transcricao automatica e extracao de tarefas via IA
- CRM para gestao de leads e seguidores
- Notificacoes e follow-up via WhatsApp
- Dashboard de metricas e relatorios
- Calendario e agenda integrados
- Atendimento automatizado

### 1.3 Usuarios

| Usuario | Perfil | Necessidades |
|---------|--------|-------------|
| Socio Tech | Admin do sistema | Visao completa, configuracoes, automacoes |
| Diego | Socio/Gestor | Tarefas, projetos, metricas, CRM |
| Dra. Carolina | Cliente/Parceira | Visualizar tarefas, aprovar conteudos, calendario |

### 1.4 Principios
1. **Simples primeiro** - 3 usuarios, nao precisa ser enterprise
2. **IA como assistente** - Automatizar o que for repetitivo
3. **WhatsApp como canal** - Onde a equipe ja esta
4. **Documentacao viva** - Tudo registrado e rastreavel
5. **Iterativo** - Entregar valor rapido, melhorar continuamente

---

## 2. Modulos do Sistema

### 2.1 Gestao de Projetos (EXISTENTE - MELHORAR)

**Status atual:** Criar e listar projetos. Sem editar/excluir/detalhe.

**Requisitos v2:**
- [ ] CRUD completo (criar, editar, arquivar, excluir)
- [ ] Pagina de detalhe do projeto com resumo, reunioes e tarefas associadas
- [ ] Status: rascunho, ativo, pausado, concluido, arquivado
- [ ] Datas de inicio e fim (previsto vs real)
- [ ] Associar membros da equipe ao projeto
- [ ] Tags/categorias (marketing, produto, administrativo)
- [ ] Progresso visual (barra baseada em tarefas concluidas)
- [ ] Filtros e busca

### 2.2 Gestao de Tarefas / Kanban (EXISTENTE - MELHORAR)

**Status atual:** Kanban funcional com drag-and-drop, CRUD, prioridades.

**Requisitos v2:**
- [ ] Subtarefas (checklist dentro da tarefa)
- [ ] Comentarios por tarefa (tabela ja existe, falta UI)
- [ ] Filtros: por projeto, responsavel, prioridade, data
- [ ] Busca por texto
- [ ] Visualizacao em lista alem do Kanban
- [ ] Labels/tags customizaveis
- [ ] Recorrencia (tarefas que se repetem)
- [ ] Dependencia entre tarefas (bloqueia/bloqueado por)
- [ ] Historico de alteracoes (log simples)
- [ ] Notificacao WhatsApp ao atribuir tarefa
- [ ] Lembrete de tarefas proximas do prazo

### 2.3 Reunioes e Transcricoes (EXISTENTE - MELHORAR)

**Status atual:** Upload de audio/texto, transcricao Whisper, extracao IA.

**Requisitos v2:**
- [ ] Integracao automatica com Taqtic (webhook ou API)
- [ ] Alternativa: integracao Google Meet Recording API
- [ ] Editar reuniao (titulo, data, projeto)
- [ ] Resumo automatico da reuniao via IA (alem das tarefas)
- [ ] Busca em transcricoes (full-text search)
- [ ] Timeline de reunioes por projeto
- [ ] Exportar ata formatada (PDF/Markdown)
- [ ] Notificacao WhatsApp com resumo pos-reuniao

### 2.4 CRM - Gestao de Leads e Audiencia (NOVO)

**Contexto:** Gerenciar seguidores, leads e engajamento da Dra. Carolina.

**Requisitos:**
- [ ] Cadastro de contatos (nome, email, telefone, instagram, origem)
- [ ] Pipeline de leads com estagios customizaveis
- [ ] Tags e segmentacao (seguidor, lead quente, cliente, parceiro)
- [ ] Historico de interacoes por contato
- [ ] Formulario de captura de leads (embeddable)
- [ ] Importacao de contatos (CSV)
- [ ] Exportacao de contatos
- [ ] Dashboard de funil
- [ ] Integracao com lancamento Timo (captura de lista de espera)
- [ ] Notas e anotacoes por contato

### 2.5 WhatsApp - Notificacoes para Equipe (EXISTENTE - IMPLEMENTAR)

**Contexto:** Notificacoes automaticas para os 3 membros da equipe. NAO e atendimento ao publico.

**Requisitos:**
- [ ] Definir provedor de API (Evolution API, Z-API, ou WhatsApp Business API)
- [ ] Notificacoes de tarefa atribuida
- [ ] Lembrete de tarefas proximas do prazo (D-1, D-0)
- [ ] Resumo diario de tarefas pendentes (opcional, configuravel)
- [ ] Resumo pos-reuniao com ata e tarefas extraidas
- [ ] Follow-up de tarefas atrasadas
- [ ] Configuracao por usuario (quais notificacoes receber)
- [ ] Cadastro de numeros da equipe no sistema

### 2.6 Dashboard e Metricas (EXISTENTE - EXPANDIR)

**Status atual:** Cards basicos (total tarefas, em progresso, atrasadas, reunioes).

**Requisitos v2:**
- [ ] Metricas de produtividade
  - Tarefas concluidas por semana/mes
  - Tempo medio de conclusao
  - Taxa de conclusao no prazo
  - Tarefas por responsavel
- [ ] Metricas de projetos
  - Progresso por projeto (% concluido)
  - Projetos ativos vs concluidos
  - Timeline de entregas
- [ ] Metricas de reunioes
  - Frequencia de reunioes
  - Tarefas geradas por reuniao
  - Tempo entre reuniao e acao
- [ ] Metricas de CRM
  - Leads capturados por periodo
  - Funil de conversao
  - Contatos por origem
- [ ] Graficos e visualizacoes (charts)
- [ ] Periodo selecionavel (7d, 30d, 90d, custom)
- [ ] Exportar relatorios (PDF/CSV)

### 2.7 Calendario e Agenda (NOVO)

**Requisitos:**
- [ ] Visualizacao de calendario (mes, semana, dia)
- [ ] Eventos: reunioes, prazos de tarefas, lancamentos, datas importantes
- [ ] Integracao bidirecional com Google Calendar
- [ ] Criar evento no sistema e sincronizar com Google Calendar
- [ ] Visualizar eventos do Google Calendar no sistema
- [ ] Cores por tipo de evento (reuniao, prazo, lancamento)
- [ ] Lembretes (push notification ou WhatsApp)

### 2.8 Atendimento Automatizado (NOVO - FASE FUTURA)

**Contexto:** Automatizar respostas para perguntas frequentes de seguidores da Dra. Carolina.

**Requisitos (Fase 2+):**
- [ ] Chatbot com respostas pre-configuradas (FAQ)
- [ ] Integracao com Instagram DM (via API oficial)
- [ ] Triagem automatica: responder ou encaminhar para humano
- [ ] Base de conhecimento editavel
- [ ] Metricas de atendimento (tempo de resposta, satisfacao)
- [ ] Escalacao para WhatsApp humano quando necessario

> **Nota:** Este modulo depende de APIs externas (Meta/Instagram) e deve ser planejado para fase posterior ao MVP.

---

## 3. Requisitos Nao-Funcionais

### 3.1 Performance
- Tempo de carregamento de pagina < 2s
- Transcricao de audio < 3 minutos para arquivos de 30min
- Extracao de tarefas via IA < 15 segundos
- Paginacao em todas as listagens (20 itens por pagina)

### 3.2 Seguranca
- Autenticacao obrigatoria (Google OAuth)
- RLS no Supabase para isolamento de dados
- Rate limiting nas APIs (10 req/min para IA, 60 req/min para CRUD)
- Logs de auditoria para acoes criticas
- Backups automaticos do banco de dados (Supabase)
- Variaveis sensiveis apenas em .env (nunca no codigo)

### 3.3 Usabilidade
- Interface em portugues (PT-BR)
- Responsivo (mobile-first para consultas rapidas)
- Dark mode (next-themes ja instalado)
- Toast notifications para feedback imediato
- Loading states consistentes em todas as paginas
- Atalhos de teclado para acoes comuns (futuro)

### 3.4 Confiabilidade
- Fallback de IA: Gemini -> Claude -> erro gracioso
- Rollback automatico em uploads com falha
- Retry automatico para chamadas de API externas
- Monitoramento de erros (Sentry, futuro)

### 3.5 Escalabilidade
- Arquitetura preparada para mais clientes no futuro (multi-tenant)
- Mas NAO implementar multi-tenant agora (YAGNI)
- Manter schema flexivel para expansao

---

## 4. Stack Tecnica

### Mantida (sem mudancas)
| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 16 (App Router) + React 19 + TypeScript |
| Estilos | Tailwind CSS 4 + shadcn/ui |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Storage | Supabase Storage |
| Auth | NextAuth.js v5 (Google OAuth) |
| IA Transcricao | OpenAI Whisper |
| IA Extracao | Google Gemini (primary) + Claude (fallback) |
| Validacao | Zod |
| Forms | React Hook Form |

### Adicionar
| Camada | Tecnologia | Motivo |
|--------|-----------|--------|
| Charts | Recharts ou Tremor | Graficos no dashboard |
| Calendario | react-big-calendar ou FullCalendar | Visualizacao de agenda |
| Google Calendar | googleapis | Sincronizacao de calendario |
| WhatsApp API | Evolution API (self-hosted) ou Z-API | Notificacoes para equipe |
| Full-text search | Supabase pg_trgm | Busca em transcricoes |
| PDF export | @react-pdf/renderer ou jsPDF | Atas e relatorios |
| Cron/Scheduler | Vercel Cron ou Supabase pg_cron | Lembretes automaticos |
| Error tracking | Sentry | Monitoramento de erros (futuro) |

---

## 5. Integracao de Dados

### Google Calendar <-> Gestao Ignite
```
Google Calendar
    |
    v (API bidirecional)
Eventos no Sistema
    |
    +-> Reunioes agendadas
    +-> Prazos de tarefas
    +-> Datas de lancamento
```

### Fluxo de Transcricao Automatica (Target)
```
Google Meet (reuniao ao vivo)
    |
    v
Taqtic (transcricao automatica)
    |
    v (webhook ou polling)
Gestao Ignite (recebe transcricao)
    |
    v (automatico)
IA extrai tarefas + gera resumo
    |
    v (automatico)
WhatsApp: envia resumo para equipe
    |
    v
Tarefas aparecem no Kanban para revisao
```

### Fluxo CRM
```
Fontes de leads:
  Instagram -> Formulario -> CRM
  Landing Page Timo -> Formulario -> CRM
  Indicacao -> Cadastro manual -> CRM

Pipeline:
  Novo Lead -> Qualificado -> Em Contato -> Convertido/Perdido
```

---

## 6. Fora de Escopo (v2)

- App mobile nativo (usar PWA se necessario)
- Multi-tenancy / multiplos workspaces
- Integracao com ferramentas de pagamento
- Emissao de notas fiscais
- RH / ponto / ferias
- Chat interno (usar WhatsApp)
- Integracao com redes sociais para publicacao
- Edicao de video/imagem
- E-mail marketing

---

## 7. Riscos e Mitigacoes

| Risco | Impacto | Mitigacao |
|-------|---------|----------|
| API do Taqtic nao tem webhook | Alto | Implementar polling ou manter upload manual como fallback |
| WhatsApp API instavel | Medio | Usar provedor confiavel, ter fallback para email |
| Custo de APIs de IA | Baixo | Gemini free tier e generoso, Claude como fallback |
| Equipe pequena para manter | Medio | Manter simples, documentar tudo, usar IA para acelerar |
| Supabase free tier limitado | Baixo | Suficiente para equipe de 3, upgrade quando necessario |

---

## 8. Glossario

| Termo | Definicao |
|-------|----------|
| Ignite | Agencia de marketing digital |
| Timo | App de analise de produtos seguros para bebes |
| Taqtic | Servico de transcricao de reunioes Google Meet |
| Lead | Potencial seguidor/cliente capturado |
| Sprint | Periodo de 1-2 semanas de trabalho focado |
| Ata | Documento resumo de reuniao com decisoes e tarefas |
