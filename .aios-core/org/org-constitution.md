# Ignite OS Organizational Constitution

> **Version:** 1.0.0 | **Ratified:** 2026-02-19 | **Last Amended:** 2026-02-19
> **Parent:** `.aios-core/constitution.md` (Synkra AIOS Constitution v1.0.0)

This document defines the non-negotiable principles for the Ignite OS organizational layer. All organizational agents, departments, tasks, and workflows MUST respect these principles. Violations are blocked by quality gates.

**Inheritance:** All 6 principles from the AIOS Constitution (CLI First, Agent Authority, Story-Driven Development, No Invention, Quality First, Absolute Imports) remain in effect. This constitution ADDS organizational principles that do not conflict with the parent.

---

## Organizational Principles

### I. Single Source of Truth per Domain (NON-NEGOTIABLE)

Each business domain has ONE department that owns it. No overlap, no ambiguity.

**Rules:**
- MUST: Every business process belongs to exactly ONE department
- MUST: When scope is unclear, `department-definitions.md` is the authority
- MUST: Cross-department work requires explicit handoff protocol
- MUST NOT: Two departments own the same process
- MUST NOT: An agent operate outside its department scope without delegation

**Boundary Examples:**

| Process | Owner | NOT Owner |
|---------|-------|-----------|
| Pricing strategy | sales | finance |
| Revenue reporting | finance | sales |
| Technical hiring | people + tech (collab) | people alone |
| Project timelines | operations | tech |

**Gate:** `org-agent-quality-gate.md` L7 — BLOCK if department assignment is missing or ambiguous

---

### II. Progressive Complexity (NON-NEGOTIABLE)

Start simple, add structure only when complexity demands it.

**Rules:**
- MUST: Departments start WITHOUT a director agent
- MUST: Directors are created ONLY when department has 3+ agents AND multi-step workflows AND at least 1 documented use case where direct routing fails
- MUST: @org-master routes directly to specialists when no director exists
- MUST: Every new layer of hierarchy must justify its existence with a documented use case
- MUST NOT: Create orchestrator agents "just in case"
- MUST NOT: Add bureaucracy before proving the need

**Complexity Thresholds:**

| Condition | Action |
|-----------|--------|
| Department has 1-2 agents | @org-master routes directly |
| Department has 3+ agents | Evaluate need for director |
| Department has 3+ agents + multi-step workflows | Create director |
| Department has 5+ agents + cross-agent dependencies | Director mandatory |

**Gate:** `department-readiness-checklist.md` — Director requirement adapts to department size

---

### III. Reuse Before Create (MUST)

Existing AIOS agents are battle-tested. Use them before building new ones.

**Rules:**
- MUST: Check if an existing AIOS agent covers the need before creating a new one
- MUST: Existing agents are referenced as `source: external` in department config
- MUST: New agents are created ONLY for domains not covered by existing AIOS agents
- SHOULD: Extend existing agent capabilities via org metadata, not by forking
- MUST NOT: Duplicate an existing agent's functionality in a new organizational agent
- MUST NOT: Modify files in `.aios-core/development/agents/` — org extensions live in `org/`

**Existing Agent Inventory:**

| AIOS Agent | Available for Departments |
|-----------|-------------------------|
| @dev, @architect, @data-engineer, @devops | tech |
| @qa | tech, operations |
| @pm, @po | strategy |
| @analyst | strategy |
| @sm | operations |
| @ux-design-expert | tech, strategy |
| @aios-master | org-master (meta) |
| @squad-creator | org infrastructure |

**Gate:** `create-org-agent.md` Phase 0 — BLOCK if equivalent agent exists and user hasn't confirmed CREATE

---

### IV. Accountability Through Metrics (MUST)

Every department and agent must have measurable outcomes. No accountability without numbers.

**Rules:**
- MUST: Every department has a KPI scorecard (EOS format)
- MUST: Every scorecard has Rocks (90-day goals) and weekly/monthly Metrics
- MUST: Health score is calculated with documented formula and thresholds
- MUST: Issues are tracked using IDS (Identify, Discuss, Solve) format
- SHOULD: Metrics are reviewed weekly in L10-format standups
- MUST NOT: A department exist without at least 3 defined KPIs

**EOS Scorecard Requirements:**

| Component | Minimum |
|-----------|---------|
| Rocks (90-day goals) | 3 per department per quarter |
| Weekly metrics | 3 per department |
| Monthly metrics | 2 per department |
| Health score threshold | Green >= 7.0, Yellow 5.0-6.9, Red < 5.0 |

**Gate:** `kpi-alignment-checklist.md` — WARN if scorecard incomplete, BLOCK if no KPIs defined

---

### V. Structured Communication (MUST)

Inter-department communication follows documented protocols. No ad-hoc routing.

**Rules:**
- MUST: Requests between departments use the routing workflow
- MUST: Escalations follow the defined escalation path
- MUST: Every request has a clear requester, receiver, expected output, and deadline
- MUST: Cross-department decisions are logged with rationale
- SHOULD: Department-internal communication is the agent's responsibility
- MUST NOT: Bypass the routing system for cross-department requests

**Communication Channels:**

| Type | Channel | Example |
|------|---------|---------|
| Request | Routing workflow | "Tech needs pricing from Sales" |
| Escalation | Escalation workflow | "Unresolved issue between departments" |
| Report | KPI scorecard | "Weekly metrics from Finance" |
| Decision | Decision log | "Chose vendor X for reason Y" |

**Gate:** `org-agent-quality-gate.md` L9 — BLOCK if communication protocol not defined

---

### VI. Department as Logical Grouping (MUST)

Departments organize agents by business domain. They are configuration, not agents.

**Rules:**
- MUST: A department is a directory under `org/departments/{name}/`
- MUST: A department has a `config.yaml` listing its agents and configuration
- MUST: Agents can belong to one primary department and collaborate with others
- SHOULD: Department config references agents by ID, not by file path
- MUST NOT: Treat a department as an agent (unless it has a director)
- MUST NOT: Require a director for a department to be functional

**Department Directory Structure:**

```
departments/{name}/
├── config.yaml           # Department configuration
├── scorecard.md          # KPI scorecard (EOS format)
├── agents/               # NEW agents (source: local) only
│   └── {agent-name}.md
└── processes/            # SOPs and workflows
    └── {process-name}.md
```

**Gate:** `department-readiness-checklist.md` — Validates directory structure and config

---

## Governance

### Amendment Process

1. Proposed change documented with justification
2. Review by @org-master and stakeholder
3. Approval requires explicit user consent
4. Change implemented with version update
5. Propagation to dependent templates, tasks, and checklists

### Versioning

- **MAJOR:** Removal or incompatible redefinition of a principle
- **MINOR:** New principle or significant expansion
- **PATCH:** Clarifications, text corrections, refinements

### Compliance

- Org quality gates BLOCK violations of NON-NEGOTIABLE principles
- Org quality gates WARN on violations of MUST principles
- SHOULD violations are reported but do not block

### Gate Severity Levels

| Severity | Behavior | Used For |
|----------|----------|----------|
| BLOCK | Prevents execution, requires correction | NON-NEGOTIABLE, critical MUST |
| WARN | Allows continuation with alert | Non-critical MUST |
| INFO | Report only | SHOULD |

---

## Relationship to AIOS Constitution

| AIOS Principle | Org Impact |
|---------------|------------|
| I. CLI First | Org agents operate via CLI. No UI dependency. |
| II. Agent Authority | Org agents inherit authority rules. Directors get routing authority. |
| III. Story-Driven Dev | Org agents creating code features must follow story workflow. |
| IV. No Invention | Org agents derive processes from documented business requirements. |
| V. Quality First | Org agents pass extended quality gate (L0-L9). |
| VI. Absolute Imports | Applies to any code generated by org agents. |

---

## References

- **Parent Constitution:** `.aios-core/constitution.md`
- **Quality Gate:** `org/checklists/org-agent-quality-gate.md`
- **Department Definitions:** `org/data/department-definitions.md`
- **Communication Protocols:** `org/data/communication-protocols.md`
- **EOS Framework:** `org/data/eos-framework.md`

---

*Ignite OS Organizational Constitution v1.0.0*
*Progressive Complexity | Reuse Before Create | Accountability Through Metrics*
