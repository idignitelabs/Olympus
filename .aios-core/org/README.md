# Ignite OS — Organizational Module

> **Module:** `org/`
> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Parent:** `.aios-core/` (Synkra AIOS v4.2.13)
> **Purpose:** Extend AIOS with organizational structure, departmental agents, KPIs, and business process management

---

## Overview

The Organizational Module (`org/`) extends the Synkra AIOS framework with a complete organizational layer. It provides the infrastructure to create, manage, and coordinate AI agents organized by business departments.

**Reference Models:** EOS (Traction) + Holacracy + Amazon Two-Pizza Teams

### What This Module Does

1. **Defines organizational structure** — 6 departments with clear scope, mission, and boundaries
2. **Extends agent schema** — Adds hierarchy, accountability, communication, and decision fields to AIOS agents
3. **Provides creation workflows** — Step-by-step processes to create organizational agents and departments
4. **Enforces quality** — Extended quality gates (L0-L9) ensure every agent meets organizational standards
5. **Enables KPI tracking** — EOS-based scorecard system with Rocks, Metrics, and Health Scores

### What This Module Does NOT Do

- Does NOT replace AIOS core agents — it references them as `source: external`
- Does NOT modify existing agent files — extensions live in the org module
- Does NOT require all departments to have orchestrators — progressive model
- Does NOT create agents — it provides the infrastructure to create them

---

## Architecture

### Relationship to AIOS

```
.aios-core/
├── core/            # Runtime engine (unchanged)
├── development/     # 12 agents, 115+ tasks (unchanged)
├── product/         # Templates, checklists (unchanged)
├── infrastructure/  # Base layer (unchanged)
├── schemas/         # V3 schemas (unchanged)
│
└── org/             # NEW: Organizational module
    ├── schemas/     # Org-specific schemas (extends agent-v3)
    ├── templates/   # Org agent & department templates
    ├── checklists/  # Org quality gates
    ├── tasks/       # Org creation workflows
    ├── data/        # Org knowledge base
    ├── workflows/   # Org multi-step workflows
    └── departments/ # Created departments (populated later)
```

### Progressive Organizational Model

```
Phase 1 (Infrastructure):
  User → @org-master → existing AIOS agents
                        (direct routing, no intermediaries)

Phase 2 (New Departments with 3+ agents):
  User → @org-master
           ├→ @sales-director → sales specialists
           ├→ @finance-director → finance specialists
           ├→ @people-director → people specialists
           ├→ @dev, @architect, @qa...     [tech - no director]
           ├→ @pm, @po, @analyst           [strategy - no director]
           └→ @sm + ops agents             [operations - no director]
```

**Rule:** Directors are created ONLY when a department has 3+ agents and complex multi-step workflows.

---

## Module Structure

```
org/
├── README.md                              # This file
├── org-config.yaml                        # Module configuration
├── org-constitution.md                    # 6 organizational principles
│
├── schemas/
│   ├── org-agent-schema.yaml              # Extended agent schema
│   ├── department-schema.yaml             # Department structure
│   └── kpi-scorecard-schema.yaml          # EOS scorecard schema
│
├── templates/
│   ├── org-agent-template.md              # Specialist agent template
│   ├── department-orchestrator-template.md # Director template (optional)
│   ├── kpi-scorecard-template.md          # EOS scorecard template
│   ├── task-workflow-template.md          # Task template for org agents
│   └── process-sop-template.md            # Standard Operating Procedure
│
├── checklists/
│   ├── org-agent-quality-gate.md          # L0-L9 quality gate
│   ├── department-readiness-checklist.md  # Department launch checklist
│   └── kpi-alignment-checklist.md         # KPI validation
│
├── tasks/
│   ├── create-org-agent.md                # 9-phase agent creation
│   ├── create-department.md               # Department setup
│   ├── define-kpis.md                     # KPI definition workflow
│   └── route-request.md                   # Request routing logic
│
├── data/
│   ├── eos-framework.md                   # EOS reference (Rocks, L10, IDS)
│   ├── department-definitions.md          # 6 departments defined
│   ├── org-tier-system.md                 # Master > Director > Specialist
│   └── communication-protocols.md         # Inter-department rules
│
├── workflows/
│   ├── department-creation-workflow.yaml   # End-to-end department creation
│   ├── org-request-routing.yaml           # Request routing flow
│   └── escalation-workflow.yaml           # Escalation flow
│
└── departments/                           # Populated after infrastructure
    ├── tech/
    ├── strategy/
    ├── sales/
    ├── operations/
    ├── finance/
    └── people/
```

---

## Departments

| ID | Name | Existing AIOS Agents | Director Required |
|----|------|---------------------|-------------------|
| `tech` | Technology | @dev, @architect, @data-engineer, @devops, @qa, @ux-design-expert | No |
| `strategy` | Strategy | @pm, @po, @analyst | No |
| `sales` | Sales | none | Yes (new domain) |
| `operations` | Operations | @sm | No |
| `finance` | Finance | none | Yes (new domain) |
| `people` | People | none | Yes (new domain) |

---

## Quality Standards

All components follow AIOS v4.2.13 quality standards:

| Component | AIOS Pattern | Org Equivalent |
|-----------|-------------|----------------|
| Agents | Markdown + embedded YAML, 800+ lines, Voice DNA | Same + org_hierarchy, accountability |
| Tasks | YAML frontmatter, inputs/outputs/steps, 3 execution modes | Same structure |
| Checklists | YAML blocks, blocking/recommended/info, maturity scoring | Same + L7-L9 org levels |
| Schemas | JSON Schema with required/optional fields | YAML format, same validation rules |
| Workflows | YAML with steps, handoffs, quality gates | Same structure |
| Templates | Markdown/YAML with clear placeholders | Same pattern |

---

## Getting Started

### Creating a New Organizational Agent

```bash
# Follow the 9-phase process
# See: org/tasks/create-org-agent.md
```

### Creating a New Department

```bash
# Follow the department creation workflow
# See: org/tasks/create-department.md
```

### Defining KPIs

```bash
# Follow the EOS scorecard process
# See: org/tasks/define-kpis.md
```

---

## References

| Document | Purpose |
|----------|---------|
| `org-constitution.md` | Non-negotiable organizational principles |
| `data/eos-framework.md` | EOS methodology reference |
| `data/department-definitions.md` | Complete department specifications |
| `data/org-tier-system.md` | Hierarchy model |
| `data/communication-protocols.md` | Inter-department communication rules |
| `.aios-core/constitution.md` | Parent AIOS constitution (inherited) |
| `.aios-core/user-guide.md` | AIOS user guide |

---

*Ignite OS Organizational Module v1.0.0*
*Follows AIOS v4.2.13 structural patterns*
