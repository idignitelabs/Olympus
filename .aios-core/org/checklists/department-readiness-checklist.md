# Department Readiness Checklist

```yaml
checklist:
  id: department-readiness-checklist
  version: 1.0.0
  created: 2026-02-19
  purpose: "Validate that a department is fully configured and ready for operation"
  mode: blocking
  schema: "org/schemas/department-schema.yaml"
  used_by:
    - "org/tasks/create-department.md"
    - "org/workflows/department-creation-workflow.yaml"
  constitution_refs:
    - "Principle I: Single Source of Truth per Domain"
    - "Principle II: Progressive Complexity"
    - "Principle VI: Department as Logical Grouping"
```

---

## When to Run

- After creating a new department (`org/tasks/create-department.md`)
- After adding agents to an existing department
- After creating or removing a director
- Before declaring a department "operational"
- As part of quarterly department reviews

---

## Phase 1: Directory Structure

> Validates the file system layout matches the expected template.
> **Reference:** department-schema.yaml Section 8 (directory)

```yaml
directory_checks:
  - id: DIR-001
    check: "Department directory exists"
    type: blocking
    validation: "org/departments/{dept}/ exists"
    veto_if_fail: "Department without directory is not a department"

  - id: DIR-002
    check: "config.yaml exists"
    type: blocking
    validation: "org/departments/{dept}/config.yaml exists"
    veto_if_fail: "Department without config has no identity"

  - id: DIR-003
    check: "scorecard.md exists"
    type: blocking
    validation: "org/departments/{dept}/scorecard.md exists"
    veto_if_fail: "Department without scorecard has no accountability (Constitution Principle IV)"

  - id: DIR-004
    check: "agents/ directory exists"
    type: blocking
    validation: "org/departments/{dept}/agents/ exists"

  - id: DIR-005
    check: "processes/ directory exists"
    type: blocking
    validation: "org/departments/{dept}/processes/ exists"
```

---

## Phase 2: Department Identity

> Validates the department configuration matches department-definitions.md.
> **Reference:** department-schema.yaml Sections 1-2 (department_meta, scope)

```yaml
identity_checks:
  - id: META-001
    check: "department_meta.id is valid"
    type: blocking
    validation: "id matches one of: tech, strategy, sales, operations, finance, people"
    reference: "department-definitions.md"

  - id: META-002
    check: "department_meta.name is defined"
    type: blocking
    validation: "name is non-empty string"

  - id: META-003
    check: "department_meta.mission is defined"
    type: blocking
    validation: "mission matches department-definitions.md"

  - id: META-004
    check: "department_meta.vision is defined"
    type: blocking
    validation: "vision is non-empty string"

  - id: META-005
    check: "department_meta.status is valid"
    type: blocking
    validation: "status is one of: planning, bootstrapping, operational, scaling"

  - id: SCOPE-001
    check: "scope.owns has 3+ items"
    type: blocking
    validation: "Array length >= 3"

  - id: SCOPE-002
    check: "scope.owns does not overlap with other departments"
    type: blocking
    validation: |
      Compare scope.owns against every other department's scope.owns
      in department-definitions.md. No item should appear in two
      departments' owns lists.
    veto_if_fail: "Scope overlap violates Constitution Principle I"

  - id: SCOPE-003
    check: "scope.does_not_own has 1+ items with owner specified"
    type: blocking
    validation: "Each item has process and owner fields"
```

---

## Phase 3: Agent Roster

> Validates the agent configuration is complete and consistent.
> **Reference:** department-schema.yaml Section 3 (agents)

```yaml
agent_roster_checks:
  # ═══════════════════════════════════════════════════════════════
  # EXISTING AGENTS (source: external)
  # ═══════════════════════════════════════════════════════════════

  - id: AGT-001
    check: "Existing agents reference valid AIOS agent IDs"
    type: blocking
    validation: |
      For each agent in agents.existing:
        assert file_exists(".aios-core/development/agents/{id}.md")
    veto_if_fail: "Referencing non-existent AIOS agent"

  - id: AGT-002
    check: "Existing agents have source: external"
    type: blocking
    validation: "All agents in existing[] have source == 'external'"

  - id: AGT-003
    check: "Existing agent files are NOT modified"
    type: blocking
    validation: |
      Files in .aios-core/development/agents/ should not be modified
      for org purposes. Org metadata lives in department config.yaml.
    veto_if_fail: "Constitution Principle III: Do not modify external agent files"

  # ═══════════════════════════════════════════════════════════════
  # NEW AGENTS (source: local)
  # ═══════════════════════════════════════════════════════════════

  - id: AGT-004
    check: "New agents with status:active have definition files"
    type: blocking
    validation: |
      For each agent in agents.new where status == "active":
        assert file_exists("org/departments/{dept}/agents/{id}.md")

  - id: AGT-005
    check: "Active new agents passed quality gate"
    type: blocking
    validation: |
      For each agent in agents.new where status == "active":
        assert quality_score >= 7.0
    reference: "org-agent-quality-gate.md"
    veto_if_fail: "Agent below quality threshold cannot be active"

  - id: AGT-006
    check: "New agents have required fields"
    type: blocking
    validation: "Each new agent has: id, role, source, location, priority, status"

  # ═══════════════════════════════════════════════════════════════
  # DIRECTOR
  # ═══════════════════════════════════════════════════════════════

  - id: AGT-007
    check: "Director requirement is correctly assessed"
    type: blocking
    validation: |
      total_agents = len(existing) + len(new)
      IF total_agents >= 3 AND complex_workflows_exist:
        director.required SHOULD be true (evaluate)
      IF total_agents < 3:
        director.required MUST be false
      IF director.required == true:
        director.reason must be non-empty

  - id: AGT-008
    check: "Director agent file exists (if required and active)"
    applies_to: "director.required == true AND director.status == 'active'"
    type: blocking
    validation: "org/departments/{dept}/agents/{dept}-director.md exists"

  - id: AGT-009
    check: "Director passed quality gate (if active)"
    applies_to: "director.status == 'active'"
    type: blocking
    validation: "director.quality_score >= 7.0"

  - id: AGT-010
    check: "total_count is accurate"
    type: blocking
    validation: "total_count == len(existing) + len(new) + (1 if director.required else 0)"
```

---

## Phase 4: Routing

> Validates the routing configuration for this department.
> **Reference:** department-schema.yaml Section 4 (routing)

```yaml
routing_checks:
  - id: RTG-001
    check: "routing.keywords has 5+ entries"
    type: blocking
    validation: "Array length >= 5"

  - id: RTG-002
    check: "routing.intents has 3+ entries"
    type: blocking
    validation: "Array length >= 3"

  - id: RTG-003
    check: "routing.keywords don't significantly overlap with other departments"
    type: recommended
    validation: |
      Compare keywords against other departments in department-definitions.md.
      Overlap of 2+ keywords = WARN.
      Overlap of 5+ keywords = investigate and disambiguate.
    severity: WARN

  - id: RTG-004
    check: "internal_routing.mode matches director existence"
    type: blocking
    validation: |
      IF director.required == true AND director.status == "active":
        mode == "orchestrated"
      ELSE:
        mode == "direct"

  - id: RTG-005
    check: "internal_routing.fallback_agent is a valid agent in this department"
    type: blocking
    validation: "fallback_agent ID exists in existing[] or new[]"

  - id: RTG-006
    check: "Internal routing rules cover all agents"
    type: recommended
    validation: |
      Every active agent in the department should be routable
      via at least 1 routing rule or as fallback.
    severity: WARN
```

---

## Phase 5: Scorecard

> Validates the KPI scorecard exists and meets minimum requirements.
> **Reference:** department-schema.yaml Section 5, kpi-scorecard-schema.yaml

```yaml
scorecard_checks:
  - id: KPI-001
    check: "Scorecard file exists and is not empty"
    type: blocking
    validation: "org/departments/{dept}/scorecard.md exists and has content"

  - id: KPI-002
    check: "Scorecard has 3-7 Rocks"
    type: blocking
    validation: "rocks_count between 3 and 7"
    reference: "kpi-scorecard-schema.yaml"

  - id: KPI-003
    check: "Scorecard has 3-15 weekly metrics"
    type: blocking
    validation: "weekly_metrics_count between 3 and 15"

  - id: KPI-004
    check: "Scorecard has 2-10 monthly metrics"
    type: blocking
    validation: "monthly_metrics_count between 2 and 10"

  - id: KPI-005
    check: "Health score thresholds are defined"
    type: blocking
    validation: "Green >= 7.0, Yellow 5.0-6.9, Red < 5.0"

  - id: KPI-006
    check: "Every Rock has a single owner"
    type: blocking
    validation: "All Rock entries have exactly 1 owner agent ID"

  - id: KPI-007
    check: "KPI owners are valid agents in this department"
    type: blocking
    validation: |
      Every KPI owner must be an agent ID present in
      agents.existing[] or agents.new[] or director.
    veto_if_fail: "KPI owned by agent outside department"
```

---

## Phase 6: Collaboration

> Validates cross-department integration.
> **Reference:** department-schema.yaml Section 7 (collaboration)

```yaml
collaboration_checks:
  - id: COL-001
    check: "Inbound handoffs are defined (if department receives from others)"
    type: recommended
    validation: "inbound_handoffs defined for departments that send to this one"

  - id: COL-002
    check: "Outbound handoffs are defined (if department sends to others)"
    type: recommended
    validation: "outbound_handoffs defined for departments this one sends to"

  - id: COL-003
    check: "Collaboration matrix covers departments in scope.collaborates"
    type: recommended
    validation: |
      Every department mentioned in scope.collaborates should
      have an entry in collaboration_matrix.
```

---

## Phase 7: Operational Readiness

> Final checks before declaring the department operational.

```yaml
operational_checks:
  - id: OPS-001
    check: "At least 1 active agent (existing or new)"
    type: blocking
    validation: |
      Count of agents with status == "active" (or source == "external") >= 1

  - id: OPS-002
    check: "At least 1 process/SOP defined"
    type: recommended
    validation: "processes/ directory has at least 1 .md file"
    severity: WARN
    note: "Becomes blocking after department is 'operational' for 1 month"

  - id: OPS-003
    check: "Department can receive and route requests"
    type: blocking
    validation: |
      IF director exists and is active:
        Director has routing.request_patterns
      ELSE:
        Department has routing.keywords for @org-master routing

  - id: OPS-004
    check: "Department status reflects actual state"
    type: recommended
    validation: |
      planning: config exists, no active agents
      bootstrapping: some agents active, scorecard in progress
      operational: all agents active, scorecard complete, 1+ process
      scaling: adding new agents or expanding scope
```

---

## Manual Validation Checklist

```markdown
## Department Readiness: {department_name} ({department_id})

### Date: {YYYY-MM-DD}
### Evaluated By: @{agent-id}

---

### Phase 1: Directory Structure
- [ ] DIR-001: Department directory exists
- [ ] DIR-002: config.yaml exists
- [ ] DIR-003: scorecard.md exists
- [ ] DIR-004: agents/ directory exists
- [ ] DIR-005: processes/ directory exists

### Phase 2: Department Identity
- [ ] META-001: ID is valid
- [ ] META-002: Name is defined
- [ ] META-003: Mission matches department-definitions.md
- [ ] META-004: Vision is defined
- [ ] META-005: Status is valid
- [ ] SCOPE-001: owns has 3+ items
- [ ] SCOPE-002: No scope overlap with other departments
- [ ] SCOPE-003: does_not_own has redirects

### Phase 3: Agent Roster
- [ ] AGT-001: Existing agents reference valid AIOS agents
- [ ] AGT-002: Existing agents have source: external
- [ ] AGT-003: No modification of external agent files
- [ ] AGT-004: Active new agents have definition files
- [ ] AGT-005: Active new agents passed quality gate (>= 7.0)
- [ ] AGT-006: New agents have required fields
- [ ] AGT-007: Director requirement correctly assessed
- [ ] AGT-008: Director file exists (if required + active)
- [ ] AGT-009: Director passed quality gate (if active)
- [ ] AGT-010: total_count is accurate

### Phase 4: Routing
- [ ] RTG-001: keywords has 5+ entries
- [ ] RTG-002: intents has 3+ entries
- [ ] RTG-003: No significant keyword overlap (recommended)
- [ ] RTG-004: internal_routing.mode matches director existence
- [ ] RTG-005: fallback_agent is valid
- [ ] RTG-006: All agents routable (recommended)

### Phase 5: Scorecard
- [ ] KPI-001: Scorecard file exists
- [ ] KPI-002: 3-7 Rocks defined
- [ ] KPI-003: 3-15 weekly metrics
- [ ] KPI-004: 2-10 monthly metrics
- [ ] KPI-005: Health score thresholds defined
- [ ] KPI-006: Every Rock has single owner
- [ ] KPI-007: KPI owners are valid department agents

### Phase 6: Collaboration
- [ ] COL-001: Inbound handoffs defined (recommended)
- [ ] COL-002: Outbound handoffs defined (recommended)
- [ ] COL-003: Collaboration matrix covers collaborating departments (recommended)

### Phase 7: Operational Readiness
- [ ] OPS-001: At least 1 active agent
- [ ] OPS-002: At least 1 process/SOP (recommended)
- [ ] OPS-003: Department can receive and route requests
- [ ] OPS-004: Status reflects actual state (recommended)

---

### Results

| Phase | Blocking | Recommended | Result |
|-------|----------|-------------|--------|
| 1. Directory | ___/5 | 0 | |
| 2. Identity | ___/8 | 0 | |
| 3. Agents | ___/10 | 0 | |
| 4. Routing | ___/4 | ___/2 | |
| 5. Scorecard | ___/7 | 0 | |
| 6. Collaboration | 0 | ___/3 | |
| 7. Operational | ___/2 | ___/2 | |
| **TOTAL** | **___/36** | **___/7** | |

**Decision:** [ ] READY / [ ] NOT READY (fix blocking items)
```

---

**Version:** 1.0.0
**Created:** 2026-02-19
**Schema:** `org/schemas/department-schema.yaml`
**Constitution:** `org/org-constitution.md` (Principles I, II, IV, VI)
