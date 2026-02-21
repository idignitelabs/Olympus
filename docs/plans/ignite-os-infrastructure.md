# Plano: Infraestrutura Ignite OS - Sistema de Agentes Organizacionais

## Contexto

O projeto gestao-ignite precisa de uma estrutura organizacional completa gerida por agentes IA. Antes de criar qualquer agente, precisamos construir TODA a infraestrutura: schemas, templates, checklists, workflows, protocolos de comunicacao e quality gates.

A infraestrutura e baseada no AIOS v4.2.13 ja instalado, estendendo-o com um modulo organizacional (`org/`) que vive dentro de `.aios-core/`.

**Modelo de referencia:** EOS (Traction) + Holacracy + Amazon Two-Pizza Teams

---

## Estrutura de Arquivos Final

```
.aios-core/org/
├── README.md
├── org-config.yaml
├── org-constitution.md
│
├── schemas/
│   ├── org-agent-schema.yaml
│   ├── department-schema.yaml
│   └── kpi-scorecard-schema.yaml
│
├── templates/
│   ├── org-agent-template.md
│   ├── department-orchestrator-template.md
│   ├── kpi-scorecard-template.md
│   ├── task-workflow-template.md
│   └── process-sop-template.md
│
├── checklists/
│   ├── org-agent-quality-gate.md
│   ├── department-readiness-checklist.md
│   └── kpi-alignment-checklist.md
│
├── tasks/
│   ├── create-org-agent.md
│   ├── create-department.md
│   ├── define-kpis.md
│   └── route-request.md
│
├── data/
│   ├── department-definitions.md
│   ├── communication-protocols.md
│   ├── eos-framework.md
│   └── org-tier-system.md
│
├── workflows/
│   ├── department-creation-workflow.yaml
│   ├── org-request-routing.yaml
│   └── escalation-workflow.yaml
│
└── departments/           # Criados DEPOIS da infra
    ├── tech/
    ├── strategy/
    ├── sales/
    ├── operations/
    ├── finance/
    └── people/
```

---

## Execucao em 5 Partes

### PARTE 1 — Fundacao (Governance + Data)
> Estabelece as regras do jogo e o conhecimento base

**Arquivos:**
1. `.aios-core/org/README.md` — Visao geral do modulo org, como usar, principios
2. `.aios-core/org/org-constitution.md` — 6 principios inegociaveis adaptados para org
3. `.aios-core/org/data/eos-framework.md` — Referencia EOS (Rocks, Scorecard, L10, IDS)
4. `.aios-core/org/data/department-definitions.md` — 6 departamentos com escopo, missao, limites
5. `.aios-core/org/data/org-tier-system.md` — Hierarquia: Master > Orchestrator > Specialist
6. `.aios-core/org/data/communication-protocols.md` — Regras de comunicacao inter-departamento

**Criterio de conclusao:** Todos os arquivos criados e revisados. Estes sao pre-requisito para tudo que vem depois.

---

### PARTE 2 — Schemas (Contratos de Qualidade)
> Define a estrutura exata que todo agente e departamento deve seguir

**Arquivos:**
1. `.aios-core/org/schemas/org-agent-schema.yaml` — Schema estendido do v3 com:
   - `org_hierarchy` (department, reports_to, role_type, delegation_authority)
   - `accountability` (scorecard_ref, primary_kpis, reporting_frequency)
   - `communication` (receives_from, sends_to, escalation_path)
   - `decisions` (can_decide, must_consult, must_escalate)
2. `.aios-core/org/schemas/department-schema.yaml` — Schema para departamentos com:
   - `department_meta` (id, name, mission, vision)
   - `routing` (request_patterns, fallback_agent)
   - `agents` (lista com source: local/external)
3. `.aios-core/org/schemas/kpi-scorecard-schema.yaml` — Schema EOS com:
   - `rocks` (metas 90 dias)
   - `metrics` (KPIs semanais/mensais)
   - `issues` (lista IDS)
   - `health_score` (formula + thresholds)

**Criterio de conclusao:** Schemas validam estrutura. Templates na Parte 3 devem seguir estes schemas.

---

### PARTE 3 — Templates (Modelos de Criacao)
> Garante que todo agente criado segue um padrao de excelencia

**Arquivos:**
1. `.aios-core/org/templates/org-agent-template.md` — Template completo para agentes especialistas:
   - Formato AIOS v3 (markdown + YAML embutido)
   - Todas secoes obrigatorias: agent, persona_profile, persona, core_principles, commands, dependencies
   - Secoes org: org_hierarchy, accountability, communication, decisions
   - Voice DNA, output_examples, anti_patterns, completion_criteria
2. `.aios-core/org/templates/department-orchestrator-template.md` — Template para orquestradores:
   - Tudo do agent template +
   - routing (request_patterns), department_workflows, department_meta
   - Comandos exclusivos: *route, *standup, *report, *escalate, *delegate
3. `.aios-core/org/templates/kpi-scorecard-template.md` — Template de scorecard EOS
4. `.aios-core/org/templates/task-workflow-template.md` — Template para tasks dos agentes
5. `.aios-core/org/templates/process-sop-template.md` — Template para SOPs de processos

**Criterio de conclusao:** Templates preenchidos com placeholders claros. Um agente pode ser criado seguindo o template sem ambiguidade.

---

### PARTE 4 — Quality Gates + Checklists
> Garante que nenhum agente de baixa qualidade entra no sistema

**Arquivos:**
1. `.aios-core/org/checklists/org-agent-quality-gate.md` — Quality gate adaptado com:
   - Levels 0-6 preservados do AIOS (identity, operational, voice, quality, integration)
   - Level 7 NOVO: Organizational Structure (hierarchy, department, reports_to)
   - Level 8 NOVO: Business Domain (processes, KPIs, targets)
   - Level 9 NOVO: Communication Protocol (channels, escalation, decisions)
   - Maturity scoring adaptado (max 10.0, threshold >= 7.0 para Nivel 3)
   - Veto conditions especificas para org
2. `.aios-core/org/checklists/department-readiness-checklist.md` — Checklist para departamento:
   - Orchestrator criado e validado?
   - Todos sub-agentes criados?
   - KPI scorecard definido?
   - Comunicacao inter-dept configurada?
   - Pelo menos 1 workflow operacional?
3. `.aios-core/org/checklists/kpi-alignment-checklist.md` — KPIs estao alinhados com visao?

**Criterio de conclusao:** Quality gates definem criterios blocking claros. Nenhum agente passa sem score >= 7.0.

---

### PARTE 5 — Tasks + Workflows + Config
> O processo passo-a-passo para criar agentes e departamentos

**Arquivos:**
1. `.aios-core/org/tasks/create-org-agent.md` — Processo de 8 fases adaptado:
   - Fase 0: Validacao de contexto (departamento, tipo de agente)
   - Fase 1: Pesquisa de dominio de negocio
   - Fase 2: Extracao de frameworks e classificacao
   - Fase 3: Criacao do agente (usando templates da Parte 3)
   - Fase 4: Quality gate (usando checklists da Parte 4)
   - Fase 5: Infraestrutura operacional (tasks, templates, checklists do agente)
   - Fase 6: Validacao operacional
   - Fase 7: KPIs e integracao (NOVA FASE)
   - Fase 8: Handoff
2. `.aios-core/org/tasks/create-department.md` — Criacao de departamento completo
3. `.aios-core/org/tasks/define-kpis.md` — Definicao de KPIs
4. `.aios-core/org/tasks/route-request.md` — Roteamento de requests
5. `.aios-core/org/workflows/department-creation-workflow.yaml` — Workflow end-to-end
6. `.aios-core/org/workflows/org-request-routing.yaml` — Fluxo de roteamento
7. `.aios-core/org/workflows/escalation-workflow.yaml` — Fluxo de escalacao
8. `.aios-core/org/org-config.yaml` — Configuracao global do modulo org

**Criterio de conclusao:** Processo completo documentado. Seguindo o create-org-agent.md, qualquer agente pode ser criado com qualidade Nivel 3+.

---

## Dependencias entre Partes

```
PARTE 1 (Fundacao)
  └──> PARTE 2 (Schemas) — precisa das definicoes de departamento e tier
        └──> PARTE 3 (Templates) — precisa dos schemas para estruturar
              └──> PARTE 4 (Quality Gates) — precisa dos templates para validar
                    └──> PARTE 5 (Tasks/Workflows) — precisa de tudo anterior
```

## Decisao Arquitetural: Modelo Progressivo

**Decidido em:** 2026-02-19
**Modelo:** Progressivo (sem diretores iniciais, adicionados conforme necessidade)

### Fase 1 (com a infraestrutura):
```
Usuario → @org-master → agentes existentes do AIOS
                         (roteamento direto, sem intermediarios)
```
- Departamentos sao **agrupamentos logicos**, nao agentes
- `@org-master` roteia usando `department-definitions.md` como mapa
- Agentes existentes (@dev, @pm, @qa, etc.) sao referenciados como `source: external`

### Fase 2 (ao criar departamentos novos com 3+ agentes):
```
Usuario → @org-master
            ├→ @sales-director → sales agents (novos)
            ├→ @finance-director → finance agents (novos)
            ├→ @people-director → people agents (novos)
            ├→ @dev, @architect, @qa, @devops, @data-engineer  [tech]
            ├→ @pm, @po, @analyst                               [strategy]
            └→ @sm + ops agents                                 [operations]
```
- Diretores criados APENAS quando departamento tem 3+ agentes e workflows complexos
- tech, strategy, operations operam SEM diretor (agentes ja se conhecem)
- sales, finance, people GANHAM diretor (dominios novos, agentes novos)

### Reutilizacao de Agentes Existentes

| Department | Agentes AIOS reutilizados (source: external) | Agentes novos |
|------------|----------------------------------------------|---------------|
| tech | @dev, @architect, @data-engineer, @devops, @qa | nenhum |
| strategy | @pm, @po, @analyst | nenhum |
| sales | nenhum | director + specialists |
| operations | @sm | project-manager (novo) |
| finance | nenhum | director + specialists |
| people | nenhum | director + specialists |

### Impacto na Infraestrutura
- `department-orchestrator-template.md` continua existindo como **template opcional**
- `org-tier-system.md` documenta que diretores sao **opcionais, nao obrigatorios**
- `department-schema.yaml` suporta departamentos com e sem orchestrator
- `department-readiness-checklist.md` adapta criterios: orchestrator e obrigatorio SO se dept tem 3+ agentes

---

## Apos a Infraestrutura (Fora deste plano)

Com a infraestrutura completa, criamos departamentos nesta ordem:
1. **tech** — piloto, reutiliza 5 agentes existentes, SEM director
2. **strategy** — segundo piloto, reutiliza 3 agentes, SEM director
3. **sales** — primeiro 100% novo, COM director + specialists
4. **operations** — reutiliza @sm, adiciona project-manager, SEM director
5. **finance** — todos novos, COM director + specialists
6. **people** — todos novos, COM director + specialists

---

## Arquivos Existentes de Referencia

| Arquivo | Uso |
|---------|-----|
| `.aios-core/schemas/agent-v3-schema.json` | Base para org-agent-schema |
| `.aios-core/development/tasks/create-agent.md` | Base para create-org-agent |
| `.aios-core/development/checklists/agent-quality-gate.md` | Base para org-agent-quality-gate |
| `.aios-core/development/agents/aios-master.md` | Referencia de agente orquestrador |
| `.aios-core/development/agents/dev.md` | Referencia de agente especialista |
| `.aios-core/constitution.md` | Base para org-constitution |
| `.aios-core/core-config.yaml` | Referencia para org-config |

## Verificacao

Apos cada Parte:
- Revisar todos os arquivos criados
- Garantir que seguem os schemas (Parte 2+)
- Validar que templates sao auto-explicativos
- Confirmar que quality gates sao blocking onde necessario
- Testar o processo com um agente ficticio (dry-run na Parte 5)

## Total de Arquivos

| Parte | Arquivos | Tipo |
|-------|----------|------|
| 1 | 6 | Governance + Data |
| 2 | 3 | Schemas |
| 3 | 5 | Templates |
| 4 | 3 | Checklists |
| 5 | 8 | Tasks + Workflows + Config |
| **Total** | **25** | **Infraestrutura completa** |
