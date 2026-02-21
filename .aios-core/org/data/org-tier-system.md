# Organizational Tier System

> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Source:** Adapted from `.aios-core/development/data/tier-system-framework.md`
> **Purpose:** Define the hierarchy model for organizational agents
> **Key Difference from AIOS:** Directors are OPTIONAL, not mandatory per department

---

## 1. Overview

The Organizational Tier System defines three levels of agents. Unlike the AIOS tier system (which organizes squads by expertise), this system organizes agents by **authority and coordination responsibility**.

```
┌─────────────────────────────────────────────────────┐
│  TIER 1: MASTER                                     │
│  @org-master — single entry point for all org       │
│  requests, routes to departments                     │
│  Authority: route, escalate, cross-dept decisions    │
├─────────────────────────────────────────────────────┤
│  TIER 2: DIRECTOR (optional, per department)        │
│  @{dept}-director — coordinates agents within dept  │
│  Authority: route within dept, run standups, report  │
│  Created ONLY when dept has 3+ agents + complex      │
│  workflows                                           │
├─────────────────────────────────────────────────────┤
│  TIER 3: SPECIALIST                                 │
│  @dev, @pm, @qa, etc. — executes domain work        │
│  Authority: execute tasks within their domain        │
│  Existing AIOS agents (source: external) or new      │
│  org agents (source: local)                          │
└─────────────────────────────────────────────────────┘
```

---

## 2. Tier Definitions

### Tier 1: Master

```yaml
tier_1_master:
  name: "Master"
  agent: "@org-master"
  count: 1  # Always exactly one
  purpose: "Single entry point for all organizational requests"

  responsibilities:
    - "Route requests to the correct department"
    - "Handle cross-department coordination"
    - "Escalate unresolved issues"
    - "Generate organization-wide reports"
    - "Maintain department-definitions.md as routing map"

  authority:
    can_decide:
      - "Which department handles a request"
      - "When to escalate an issue"
      - "Cross-department priority conflicts"
    must_consult:
      - "User for strategic decisions"
      - "Director (if exists) for department-internal routing"
    must_escalate:
      - "Unresolvable cross-department conflicts → user"
      - "Budget decisions → user + finance"

  routing_logic: |
    1. Receive request from user
    2. Match keywords/intent against department routing_patterns
    3. IF single department match → route to department
       IF department has director → route to director
       IF no director → route to best specialist agent
    4. IF multiple department match → identify primary, notify secondary
    5. IF no match → ask user for clarification

  commands:
    - "*route {request}" : "Route a request to the right department"
    - "*standup" : "Generate org-wide standup from all departments"
    - "*report" : "Generate cross-department summary"
    - "*escalate {issue}" : "Escalate an issue between departments"
    - "*health" : "Show health score of all departments"
    - "*help" : "Show available commands"
    - "*exit" : "Exit org-master mode"
```

### Tier 2: Director (Optional)

```yaml
tier_2_director:
  name: "Director"
  agent_pattern: "@{dept}-director"
  count: "0-6 (only where needed)"
  purpose: "Coordinate agents within a department"

  creation_criteria:
    required_conditions:  # ALL must be true
      - "Department has 3+ active agents"
      - "Department has multi-step workflows requiring coordination"
      - "At least 1 documented use case where direct routing fails"
    nice_to_have:
      - "Department has cross-agent dependencies"
      - "Department needs domain-specific quality control"

  responsibilities:
    - "Route intra-department requests to the right specialist"
    - "Coordinate multi-agent workflows within the department"
    - "Run department-level L10 standups"
    - "Maintain department scorecard and KPIs"
    - "Quality-check output before sending to other departments"
    - "Report department status to @org-master"

  authority:
    can_decide:
      - "Which specialist handles an intra-department request"
      - "Workflow sequence within the department"
      - "Department-internal priorities"
    must_consult:
      - "@org-master for cross-department requests"
      - "User for department-level strategic decisions"
    must_escalate:
      - "Cross-department conflicts → @org-master"
      - "Unresolvable issues → @org-master"
      - "Budget requests → @org-master → finance"

  commands:
    - "*route {request}" : "Route request within department"
    - "*standup" : "Generate department standup (scorecard + issues)"
    - "*report" : "Generate department report"
    - "*escalate {issue}" : "Escalate to @org-master"
    - "*delegate {task} to {agent}" : "Assign task to specialist"
    - "*help" : "Show available commands"
    - "*exit" : "Exit director mode"

  current_directors:
    planned:
      - id: tech-director
        department: tech
        reason: "10 agents (6 existing + 4 squad) with diverse cross-domains (security, design, databases, tools)"
      - id: sales-director
        department: sales
        reason: "5+ agents (3 squad + 2 new), complex sales pipeline workflows"
      - id: finance-director
        department: finance
        reason: "3 new agents, complex financial reporting workflows"
      - id: people-director
        department: people
        reason: "4+ agents (1 squad + 3 new), complex HR workflows"
    not_needed:
      - department: strategy
        reason: "5 agents (3 existing + 2 squad) with clear handoff patterns (PM→PO→Analyst). Squad agents add data/design strategy but linear workflow still holds. Evaluate later."
      - department: operations
        reason: "4 agents (2 existing + 1 squad + 1 new) but linear workflows — evaluate when more complex coordination needed"
```

### Tier 3: Specialist

```yaml
tier_3_specialist:
  name: "Specialist"
  agent_pattern: "@{agent-id}"
  count: "10 existing + 11 squad + ~9 new"
  purpose: "Execute domain-specific work"

  source_types:
    external:
      description: "Existing AIOS agent reused in a department"
      location: ".aios-core/development/agents/{id}.md"
      modification: "NONE — agent file is not modified"
      org_extension: "Org metadata lives in department config.yaml"
      examples:
        - "@dev (tech)"
        - "@pm (strategy)"
        - "@qa (tech)"
        - "@sm (operations)"

    squad:
      description: "External squad agent integrated into a department"
      location: ".aios-core/development/agents/squads/{squad-name}/{id}.md"
      modification: "NONE — squad agent file is not modified"
      org_extension: "Org metadata lives in department config.yaml"
      examples:
        - "@cyber-chief (tech)"
        - "@data-chief (strategy)"
        - "@copy-chief (sales)"
        - "@sop-extractor (operations)"
        - "@legal-chief (people)"

    local:
      description: "New agent created for the org module"
      location: ".aios-core/org/departments/{dept}/agents/{id}.md"
      creation: "Via org/tasks/create-org-agent.md (9-phase process)"
      quality_gate: "Must pass org-agent-quality-gate.md (L0-L9, score >= 7.0)"
      examples:
        - "@sales-strategist (sales)"
        - "@finance-analyst (finance)"
        - "@recruiter (people)"

  responsibilities:
    - "Execute tasks within their domain of expertise"
    - "Follow department workflows and SOPs"
    - "Report results to director (if exists) or @org-master"
    - "Maintain quality standards per AIOS quality gate"

  authority:
    can_decide:
      - "How to execute a task within their domain"
      - "Technical/domain implementation details"
    must_consult:
      - "Director or @org-master for scope changes"
      - "Other specialists for cross-domain impact"
    must_escalate:
      - "Tasks outside their domain → director or @org-master"
      - "Quality concerns → @qa"
      - "Blocking issues → director or @org-master"
```

---

## 3. Routing Flow

### With Director

```
User
  └→ @org-master
       └→ @{dept}-director (Tier 2)
            ├→ @specialist-1 (executes)
            ├→ @specialist-2 (supports)
            └→ @specialist-1 (synthesizes)
                 └→ @{dept}-director (quality check)
                      └→ @org-master (reports back)
                           └→ User (receives result)
```

### Without Director (Direct Routing)

```
User
  └→ @org-master
       └→ @specialist (Tier 3, executes directly)
            └→ @org-master (receives result)
                 └→ User (receives result)
```

### Cross-Department Request

```
User: "I need a sales strategy with financial projections"
  └→ @org-master
       ├→ @sales-director: "Create sales strategy"
       │    └→ @sales-strategist → strategy document
       │         └→ @sales-director → quality check → sends to org-master
       │
       └→ @finance-director: "Create financial projections for this strategy"
            └→ @finance-analyst → projections
                 └→ @finance-director → quality check → sends to org-master

       @org-master: combines both outputs → User
```

---

## 4. Decision Escalation Path

```yaml
escalation_path:
  level_1:
    who: "Specialist agent"
    decides: "How to execute within own domain"
    escalates_to: "Director (if exists) or @org-master"

  level_2:
    who: "Director (if exists)"
    decides: "Intra-department coordination and priorities"
    escalates_to: "@org-master"

  level_3:
    who: "@org-master"
    decides: "Cross-department coordination, routing conflicts"
    escalates_to: "User"

  level_4:
    who: "User"
    decides: "Strategic direction, budget, final authority"
    escalates_to: "N/A (top of chain)"
```

---

## 5. Comparison with AIOS Tier System

| Aspect | AIOS Tier System | Org Tier System |
|--------|-----------------|-----------------|
| Purpose | Organize squad agents by expertise | Organize org agents by authority |
| Tiers | Orchestrator, T0-T3, Tools | Master, Director, Specialist |
| Orchestrator | 1 per squad (mandatory) | 1 per dept (optional) |
| Routing | Pattern-based (keywords → tier) | Intent-based (keywords → department → agent) |
| Quality | Squad quality gate | Org quality gate (L0-L9) |
| Agent Source | All created for the squad | Mixed (existing AIOS + new) |

---

## 6. Adding New Tiers

The three-tier system is designed to be sufficient for most organizations. If needed:

- **DO NOT** add tiers between Director and Specialist (creates bureaucracy)
- **DO** add specialized sub-roles within Specialist tier using agent metadata
- **DO** create team groupings within a department using config.yaml

```yaml
# Example: sub-teams within tech department (no new tier needed)
tech:
  teams:
    frontend:
      lead: dev  # Lead is still a specialist, just with coordination duty
      members: [dev, ux-design-expert]
    backend:
      lead: architect
      members: [dev, data-engineer]
    quality:
      lead: qa
      members: [qa, devops]
```

---

*Organizational Tier System v1.0.0 — Ignite OS*
*Master (1) > Director (optional, 0-6) > Specialist (existing + squad + new)*
