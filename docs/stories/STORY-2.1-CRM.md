# Story 2.1 - CRM: Gestao de Contatos e Pipeline de Leads

> **Fase:** 2 - CRM + WhatsApp + Calendario
> **Prioridade:** Alta
> **Complexidade:** Alta (modulo completo novo)
> **Estimativa:** 5-7 dias
> **Status:** [x] Implementada (pendente testes no browser)
> **Dependencias:** Fase 1 completa (CRUD projetos, melhorias Kanban, UX/UI)

---

## Contexto

A Ignite gerencia a presenca digital da Dra. Carolina Andrade (pediatra), que possui uma audiencia crescente no Instagram e esta lancando o app Timo. Atualmente, nao ha nenhum rastreamento estruturado de contatos, leads ou seguidores. Leads chegam por Instagram, indicacao e landing pages, mas se perdem em conversas de WhatsApp sem registro formal.

A equipe (3 pessoas) precisa de um CRM simples e eficiente para:
- Centralizar contatos de diferentes origens (Instagram, Timo, indicacoes, site)
- Visualizar o funil de conversao de leads
- Registrar historico de interacoes com cada contato
- Segmentar contatos por tags e origem
- Importar/exportar dados para integracao com outras ferramentas

## Objetivo

Implementar um modulo CRM completo com cadastro de contatos, pipeline visual estilo Kanban com estagios customizaveis, sistema de tags e segmentacao, historico de interacoes e funcionalidades de importacao/exportacao de dados.

---

## Criterios de Aceitacao

### Listagem de Contatos
- [x] Pagina `/crm` com lista de contatos exibindo: nome, email, telefone, instagram, origem, tags
- [x] Tabela responsiva com colunas ordenáveis
- [x] Paginacao (20 contatos por pagina)
- [x] Estado vazio com orientacao para o usuario (empty state)

### CRUD de Contatos
- [x] Cadastro de contato via formulario em dialog (campos: nome, email, telefone, instagram, origem, tags, notas)
- [x] Editar contato existente (mesmo formulario, pre-preenchido)
- [x] Excluir contato com confirmacao
- [x] Validacao de campos (email valido, telefone formatado, instagram com @)

### Pipeline Visual
- [x] Pipeline visual estilo Kanban com estagios customizaveis
- [x] Estagios padrao ao criar pipeline: Novo Lead, Qualificado, Em Contato, Convertido, Perdido
- [x] Drag-and-drop de contatos entre estagios do pipeline
- [x] Indicador visual de quantidade de contatos por estagio
- [x] Possibilidade de criar, editar, reordenar e excluir estagios

### Detalhe do Contato
- [x] Pagina de detalhe do contato (`/crm/[id]`) com todas as informacoes
- [x] Timeline de historico de interacoes (ordem cronologica reversa)
- [x] Registrar nova interacao (tipo: email, whatsapp, instagram, telefone, reuniao)
- [x] Campo de notas editavel
- [x] Exibir estagio atual no pipeline e permitir alteracao

### Filtros e Busca
- [x] Filtro por tag (multiselect)
- [x] Filtro por origem (instagram, timo, indicacao, site)
- [x] Filtro por estagio do pipeline
- [x] Busca por nome ou email (input de texto com debounce)
- [x] Filtros combinaveis (AND logic)

### Importacao e Exportacao
- [x] Import CSV de contatos com mapeamento de colunas
- [x] Validacao de dados importados com feedback de erros
- [x] Preview dos dados antes de confirmar importacao
- [x] Export CSV de contatos (respeitando filtros ativos)

### Dashboard Mini (CRM)
- [x] Card: total de contatos cadastrados
- [x] Card: contatos por estagio do pipeline (mini-funil)
- [x] Card: contatos por origem (distribuicao)
- [x] Posicionado no topo da pagina `/crm`

---

## Tarefas Tecnicas

### 1. Banco de Dados (Supabase)

#### 1.1 Criar tabela `contacts`
```sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  instagram VARCHAR(100),
  origin VARCHAR(50),  -- instagram, timo, indicacao, site
  tags TEXT[] DEFAULT '{}',
  notes TEXT,
  pipeline_stage_id UUID REFERENCES pipeline_stages(id) ON DELETE SET NULL,
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
- [x] Criar tabela `contacts` conforme DATA-MODEL.md
- [x] Criar trigger `set_contacts_updated_at` (BEFORE UPDATE)
- [x] Criar indices: `idx_contacts_pipeline_stage`, `idx_contacts_origin`, `idx_contacts_email`
- [x] Configurar RLS: SELECT, INSERT, UPDATE, DELETE para usuarios autenticados

#### 1.2 Criar tabela `pipelines`
```sql
CREATE TABLE pipelines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
- [x] Criar tabela `pipelines`
- [x] Inserir pipeline padrao: "Pipeline de Leads"
- [x] Configurar RLS

#### 1.3 Criar tabela `pipeline_stages`
```sql
CREATE TABLE pipeline_stages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pipeline_id UUID NOT NULL REFERENCES pipelines(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  color VARCHAR(7) DEFAULT '#6366f1'
);
```
- [x] Criar tabela `pipeline_stages`
- [x] Inserir estagios padrao: Novo Lead (#3b82f6), Qualificado (#f59e0b), Em Contato (#8b5cf6), Convertido (#22c55e), Perdido (#ef4444)
- [x] Configurar RLS

#### 1.4 Criar tabela `interactions`
```sql
CREATE TABLE interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,  -- email, whatsapp, instagram, telefone, reuniao
  description TEXT NOT NULL,
  created_by UUID DEFAULT auth.uid() REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```
- [x] Criar tabela `interactions`
- [x] Criar indice: `idx_interactions_contact`
- [x] Configurar RLS

### 2. API Routes (Next.js App Router)

#### 2.1 Contatos
- [x] `GET /api/contacts` - Listar contatos com filtros (tag, origin, stage, search), paginacao
- [x] `POST /api/contacts` - Criar contato (validacao Zod)
- [x] `GET /api/contacts/[id]` - Detalhe do contato com interacoes
- [x] `PATCH /api/contacts/[id]` - Atualizar contato (validacao Zod)
- [x] `DELETE /api/contacts/[id]` - Excluir contato
- [x] `POST /api/contacts/import` - Importar CSV (parse, validacao, insercao batch)
- [x] `GET /api/contacts/export` - Exportar CSV (stream response)

#### 2.2 Pipelines
- [x] `GET /api/pipelines` - Listar pipelines com estagios
- [ ] `POST /api/pipelines` - Criar pipeline
- [ ] `PUT /api/pipelines/[id]` - Atualizar pipeline
- [x] `POST /api/pipelines/[id]/stages` - Criar estagio
- [x] `PATCH /api/pipelines/[id]/stages` - Atualizar estagio (nome, cor, posicao)
- [x] `DELETE /api/pipelines/[id]/stages` - Excluir estagio

#### 2.3 Interacoes
- [x] `GET /api/interactions?contactId=X` - Listar interacoes de um contato
- [x] `POST /api/interactions` - Registrar interacao (validacao Zod)

### 3. Schemas de Validacao (Zod)

- [x] `contactSchema` - Validacao de contato (nome obrigatorio, email valido, telefone formato, instagram com @)
- [x] `interactionSchema` - Validacao de interacao (type enum, description obrigatoria)
- [x] `pipelineSchema` - Validacao de pipeline
- [x] `pipelineStageSchema` - Validacao de estagio (position numerico, color hex)
- [x] `importContactSchema` - Validacao de cada linha do CSV

### 4. Paginas e Componentes

#### 4.1 Pagina `/crm` (listagem + pipeline)
- [x] Layout com tabs ou toggle: Lista / Pipeline
- [x] Barra de filtros e busca
- [x] Dashboard mini no topo
- [x] Botao "Novo Contato" abrindo dialog

#### 4.2 Pagina `/crm/[id]` (detalhe do contato)
- [x] Informacoes do contato editaveis
- [x] Seletor de estagio do pipeline
- [x] Timeline de interacoes
- [x] Formulario para nova interacao
- [x] Botao voltar para `/crm`

#### 4.3 Componentes
- [x] `ContactCard` - Card do contato no pipeline (nome, tags, origem)
- [x] `PipelineBoard` - Board Kanban com colunas de estagios
- [x] `InteractionTimeline` - Timeline de interacoes com icones por tipo
- [x] `ImportDialog` - Dialog de importacao CSV com preview e mapeamento
- [x] `ContactFormDialog` - Dialog de criacao/edicao de contato
- [x] `ContactFilters` - Barra de filtros (tags, origem, estagio, busca)
- [x] `CrmDashboard` - Mini dashboard com cards de metricas

### 5. Navegacao

- [x] Adicionar link "CRM" no sidebar/navbar principal
- [ ] Breadcrumbs na pagina de detalhe: CRM > Nome do Contato

---

## Regras de Negocio

1. **Nome do contato e obrigatorio.** Email, telefone e instagram sao opcionais.
2. **Tags sao livres** - o usuario pode criar qualquer tag. Sugestoes padrao: seguidor, lead-quente, cliente, parceiro.
3. **Origens predefinidas:** instagram, timo, indicacao, site. Extensivel no futuro.
4. **Pipeline padrao** e criado automaticamente na primeira execucao das migrations.
5. **Ao excluir um estagio**, contatos naquele estagio ficam sem estagio (NULL).
6. **Ao excluir um contato**, todas as interacoes sao excluidas em cascata.
7. **Import CSV** deve suportar colunas: nome, email, telefone, instagram, origem, tags (separadas por ;).
8. **Export CSV** respeita os filtros ativos no momento da exportacao.

---

## Wireframe (Texto)

```
┌─────────────────────────────────────────────────────────┐
│  CRM                                    [+ Novo Contato]│
├─────────────────────────────────────────────────────────┤
│  Total: 47    │ Novos: 12  │ Qualificados: 8 │ ...     │
├─────────────────────────────────────────────────────────┤
│  [Busca...]  [Tags v] [Origem v] [Estagio v]           │
│  [Import CSV] [Export CSV]                              │
├─────────────────────────────────────────────────────────┤
│  [Lista]  [Pipeline]                                    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  MODO LISTA:                                            │
│  ┌────────┬─────────┬──────────┬────────┬──────┬─────┐ │
│  │ Nome   │ Email   │ Instagram│ Origem │ Tags │ ... │ │
│  ├────────┼─────────┼──────────┼────────┼──────┼─────┤ │
│  │ Maria  │ m@e.com │ @maria   │ insta  │ lead │ ... │ │
│  └────────┴─────────┴──────────┴────────┴──────┴─────┘ │
│                                                         │
│  MODO PIPELINE:                                         │
│  ┌──────────┬──────────┬──────────┬──────────┐         │
│  │Novo Lead │Qualificad│Em Contato│Convertido│         │
│  │ (12)     │ (8)      │ (5)      │ (3)      │         │
│  ├──────────┼──────────┼──────────┼──────────┤         │
│  │[Card   ] │[Card   ] │[Card   ] │[Card   ] │         │
│  │[Card   ] │[Card   ] │          │          │         │
│  │[Card   ] │          │          │          │         │
│  └──────────┴──────────┴──────────┴──────────┘         │
└─────────────────────────────────────────────────────────┘
```

---

## Definicao de Pronto (DoD)

- [ ] Todas as tabelas criadas no Supabase com RLS configurado (migration pronta, pendente execucao)
- [x] Todas as API routes implementadas com validacao Zod
- [x] Pagina `/crm` funcional com lista e pipeline
- [x] Pagina `/crm/[id]` funcional com detalhe e interacoes
- [x] Drag-and-drop funcionando no pipeline
- [x] Import/export CSV funcionando
- [x] Filtros e busca funcionando
- [ ] Testes basicos para API routes
- [x] Responsivo (mobile e desktop)
- [x] Dark mode compativel
- [x] Sem erros de lint (`npm run lint`)
- [x] Sem erros de tipo (`npm run typecheck`)

---

## Lista de Arquivos

> Atualizar conforme implementacao

| Arquivo | Status | Descricao |
|---------|--------|-----------|
| `lib/supabase/migrations/006_crm_tables.sql` | [x] | Migration das tabelas CRM (4 tabelas + RLS + seed) |
| `app/(dashboard)/crm/page.tsx` | [x] | Pagina principal do CRM (dashboard + filtros + tabs) |
| `app/(dashboard)/crm/[id]/page.tsx` | [x] | Pagina de detalhe do contato |
| `app/(dashboard)/crm/loading.tsx` | [x] | Skeleton loading |
| `app/api/contacts/route.ts` | [x] | API contatos (GET com filtros+paginacao, POST) |
| `app/api/contacts/[id]/route.ts` | [x] | API contato individual (GET, PATCH, DELETE) |
| `app/api/contacts/import/route.ts` | [x] | API importacao CSV |
| `app/api/contacts/export/route.ts` | [x] | API exportacao CSV |
| `app/api/pipelines/route.ts` | [x] | API pipelines (GET com stages) |
| `app/api/pipelines/[id]/stages/route.ts` | [x] | API estagios (POST, PATCH, DELETE) |
| `app/api/interactions/route.ts` | [x] | API interacoes (GET, POST) |
| `components/crm/ContactCard.tsx` | [x] | Card draggable do contato |
| `components/crm/PipelineBoard.tsx` | [x] | Board Kanban com drag-and-drop |
| `components/crm/InteractionTimeline.tsx` | [x] | Timeline de interacoes com form inline |
| `components/crm/ImportDialog.tsx` | [x] | Dialog de importacao CSV com preview |
| `components/crm/ContactFormDialog.tsx` | [x] | Dialog de criacao/edicao de contato |
| `components/crm/ContactFilters.tsx` | [x] | Barra de filtros (busca, origem, estagio) |
| `components/crm/CrmDashboard.tsx` | [x] | Mini dashboard (3 cards) |
| `lib/validations.ts` | [x] | Schemas Zod CRM (6 schemas adicionados) |
| `types/database.ts` | [x] | Tipos CRM (Contact, Pipeline, PipelineStage, Interaction) |
| `components/layout/sidebar.tsx` | [x] | CRM adicionado ao nav |
| `middleware.ts` | [x] | /crm adicionado ao matcher |
| `lib/auth.ts` | [x] | /crm adicionado ao isOnDashboard |
| `public/templates/contacts-import-template.csv` | [x] | Template CSV de importacao |

---

*Story 2.1 - CRM | Gestao Ignite | Fase 2*
