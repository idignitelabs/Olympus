# Plano Estrutural: Mapeamento AIOS → Org Module

> Garantir que o modulo organizacional segue EXATAMENTE os mesmos padroes de qualidade e estrutura do AIOS v4.2.13.

## Principio: Espelhar, Nao Inventar

Cada componente do org/ deve ter um equivalente direto no AIOS. Se o AIOS faz de um jeito, o org/ faz igual.

---

## Mapeamento 1:1

### Governance
| AIOS (referencia) | Org (novo) | Funcao |
|-------------------|-----------|--------|
| `.aios-core/constitution.md` | `.aios-core/org/org-constitution.md` | Principios inegociaveis |
| `.aios-core/core-config.yaml` | `.aios-core/org/org-config.yaml` | Config global do modulo |
| `.aios-core/user-guide.md` | `.aios-core/org/README.md` | Guia de uso do modulo |

### Schemas (Contratos de Qualidade)
| AIOS | Org | Funcao |
|------|-----|--------|
| `schemas/agent-v3-schema.json` | `org/schemas/org-agent-schema.yaml` | Estrutura obrigatoria de agentes org |
| `schemas/squad-schema.json` | `org/schemas/department-schema.yaml` | Estrutura de departamentos (equiv. a squads) |
| _nao existe_ | `org/schemas/kpi-scorecard-schema.yaml` | NOVO: metricas EOS |

### Agents
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/agents/aios-master.md` | Reutilizado como meta-orchestrator | Coordena tudo |
| `development/agents/dev.md` | Referenciado como `source: external` em tech/ | Especialista reutilizado |
| `development/agents/*.md` (12 agentes) | Referenciados nos departments via config | Reutilizados, nao duplicados |
| _template:_ `development/templates/agent-template.md` | `org/templates/org-agent-template.md` | Template para agentes novos (sales, finance, people) |
| _nao existe_ | `org/templates/department-orchestrator-template.md` | Template para diretores (quando necessario) |

### Tasks
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/tasks/create-agent.md` (8 fases) | `org/tasks/create-org-agent.md` (9 fases) | Processo de criacao de agente |
| _nao existe_ | `org/tasks/create-department.md` | Criar departamento completo |
| _nao existe_ | `org/tasks/define-kpis.md` | Definir KPIs EOS |
| _nao existe_ | `org/tasks/route-request.md` | Logica de roteamento |

### Checklists / Quality Gates
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/checklists/agent-quality-gate.md` (L0-L5) | `org/checklists/org-agent-quality-gate.md` (L0-L9) | Validacao de agentes org |
| _nao existe_ | `org/checklists/department-readiness-checklist.md` | Departamento pronto? |
| _nao existe_ | `org/checklists/kpi-alignment-checklist.md` | KPIs alinhados? |

### Data (Knowledge Base)
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/data/tier-system-framework.md` | `org/data/org-tier-system.md` | Hierarquia adaptada |
| `development/data/quality-dimensions-framework.md` | Reutilizado via referencia | Mesmas dimensoes de qualidade |
| _nao existe_ | `org/data/eos-framework.md` | Framework EOS (Rocks, Scorecard, L10) |
| _nao existe_ | `org/data/department-definitions.md` | 6 departamentos definidos |
| _nao existe_ | `org/data/communication-protocols.md` | Regras inter-departamento |

### Workflows
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/workflows/greenfield-fullstack.yaml` | `org/workflows/department-creation-workflow.yaml` | Criar departamento do zero |
| _nao existe_ | `org/workflows/org-request-routing.yaml` | Fluxo de roteamento |
| _nao existe_ | `org/workflows/escalation-workflow.yaml` | Escalacao entre departamentos |

### Templates
| AIOS | Org | Funcao |
|------|-----|--------|
| `development/templates/agent-template.md` | `org/templates/org-agent-template.md` | Template agente org |
| `product/templates/story-tmpl.yaml` | _reutilizado_ | Mesmo formato de story |
| _nao existe_ | `org/templates/kpi-scorecard-template.md` | Scorecard EOS |
| _nao existe_ | `org/templates/task-workflow-template.md` | Task template org |
| _nao existe_ | `org/templates/process-sop-template.md` | SOP de processos |

---

## Padroes de Qualidade Espelhados

### Agentes (mesmo padrao AIOS)
- Formato: Markdown com YAML embutido (Hybrid Loader)
- Minimo: 800+ linhas
- Secoes obrigatorias: agent, persona_profile, persona, core_principles, commands, dependencies
- Secoes adicionais org: org_hierarchy, accountability, communication, decisions
- Quality gate: L0-L9, maturity score >= 7.0
- Voice DNA obrigatorio

### Tasks (mesmo padrao AIOS)
- Formato: Markdown com YAML frontmatter
- Campos: inputs, outputs, executionModes, steps
- Cada step: id, description, actions, validation, onFailure
- Modos: yolo, interactive, preflight

### Checklists (mesmo padrao AIOS)
- Formato: Markdown com blocos YAML
- Tipos: blocking (impede), recommended (alerta), info (reporta)
- Maturity scoring com formula documentada

### Workflows (mesmo padrao AIOS)
- Formato: YAML
- Campos: steps, handoffs, quality_gates, dependencies
- Integra com elicitation system

### Schemas (mesmo padrao AIOS)
- Formato: YAML (org usa YAML vs JSON do AIOS por legibilidade)
- Campos: required, optional, validation rules
- Referenciados por templates e quality gates

---

## Ordem de Execucao

```
PARTE 1: Fundacao (6 arquivos)
  README.md, org-constitution.md, 4x data/

PARTE 2: Schemas (3 arquivos)
  3x schemas/ — contratos de qualidade

PARTE 3: Templates (5 arquivos)
  5x templates/ — modelos de criacao

PARTE 4: Quality Gates (3 arquivos)
  3x checklists/ — validacao

PARTE 5: Tasks + Workflows + Config (8 arquivos)
  4x tasks/, 3x workflows/, org-config.yaml
```

Total: 25 arquivos, todos seguindo padroes AIOS.
