# Org Agent Quality Gate Checklist

```yaml
checklist:
  id: org-agent-quality-gate
  version: 1.0.0
  created: 2026-02-19
  purpose: "Validate organizational agent definitions meet AIOS quality standard + org-specific requirements"
  mode: blocking  # Prevents agent activation if critical items fail
  extends: ".aios-core/development/checklists/agent-quality-gate.md v4.0.0"
  schema: "org/schemas/org-agent-schema.yaml"
  new_levels: "L7 (Organizational Structure), L8 (Business Domain), L9 (Communication Protocol)"
  applies_to: "All agents with source: local in org/departments/{dept}/agents/"
  note: "source: external agents (existing AIOS) do NOT go through this gate — their org metadata lives in department config.yaml"
```

---

## Inheritance from AIOS Quality Gate

Levels 0-6 and SC_AGT_004 (Operational Completeness) are **inherited** from the base AIOS agent quality gate. All checks from the base gate remain in effect. This document ADDS Levels 7-9 specific to organizational agents.

```yaml
inherited_levels:
  level_0: "Loader Configuration — activation-notice, IDE-FILE-RESOLUTION, command_loader"
  level_1: "Identity — agent.name, agent.id, persona.role/style/identity/focus"
  level_2: "Operational — core_principles (5-9), commands (5+ with *help, *exit)"
  level_3: "Voice DNA — vocabulary, sentence_starters, metaphors"
  level_4: "Quality — output_examples (3+), anti_patterns, completion_criteria"
  level_5: "Credibility — domain-specific (if applicable)"
  level_6: "Integration — tier_position, workflow_integration, handoffs"
  sc_agt_004: "Operational Completeness — task files, templates, checklists, maturity score"
```

**Important:** All inherited blocking checks must still pass. This gate adds requirements on top, it does not relax any existing ones.

---

## Level 7: Organizational Structure (NEW — BLOCKING)

> Validates that the agent is properly placed in the organizational hierarchy.
> **Schema reference:** org-agent-schema.yaml Section 2 (org_hierarchy)
> **Constitution reference:** Principle I (Single Source of Truth), Principle III (Reuse Before Create)

```yaml
org_structure_checks:
  # ═══════════════════════════════════════════════════════════════
  # DEPARTMENT ASSIGNMENT
  # ═══════════════════════════════════════════════════════════════

  - id: L7-001
    check: "org_hierarchy.department is defined and valid"
    type: blocking
    validation: "department value matches one of: tech, strategy, sales, operations, finance, people"
    veto_if_fail: "Agent without department = no routing, no accountability"
    reference: "department-definitions.md"

  - id: L7-002
    check: "Agent's department matches its domain of expertise"
    type: blocking
    validation: |
      Agent's persona.role and core_principles must align with
      the department's scope.owns in department-definitions.md.
      A sales agent cannot be in the tech department.
    veto_if_fail: "Misplaced agent breaks department scope boundaries (Constitution Principle I)"

  - id: L7-003
    check: "Agent does not duplicate an existing AIOS agent's functionality"
    type: blocking
    validation: |
      Compare agent's persona.role and responsibility_boundaries.owns against
      all existing AIOS agents in .aios-core/development/agents/*.md.
      No significant overlap allowed unless user explicitly approved.
    veto_if_fail: "Duplication violates Constitution Principle III (Reuse Before Create)"
    exception: "User explicitly confirmed creation after duplicate warning"

  # ═══════════════════════════════════════════════════════════════
  # HIERARCHY PLACEMENT
  # ═══════════════════════════════════════════════════════════════

  - id: L7-004
    check: "org_hierarchy.role_type is valid for this agent"
    type: blocking
    validation: "role_type is one of: master, director, specialist"
    rules:
      - "Only 1 master agent can exist (org-master)"
      - "Directors follow {dept}-director naming pattern"
      - "Most agents are specialists"

  - id: L7-005
    check: "org_hierarchy.reports_to is a valid agent ID"
    type: blocking
    validation: |
      IF role_type == specialist AND department has director:
        reports_to == "{dept}-director"
      IF role_type == specialist AND department has NO director:
        reports_to == "org-master"
      IF role_type == director:
        reports_to == "org-master"
      IF role_type == master:
        reports_to == "user"

  - id: L7-006
    check: "org_hierarchy.delegation_authority matches role_type"
    type: blocking
    validation: |
      master → cross_dept
      director → intra_dept
      specialist → none
    veto_if_fail: "Specialist with delegation authority breaks hierarchy"

  - id: L7-007
    check: "org_hierarchy.source is correct"
    type: blocking
    validation: |
      source: local → file is in org/departments/{dept}/agents/{id}.md
      source: external → file is in .aios-core/development/agents/{id}.md
    veto_if_fail: "Wrong source type breaks file resolution"

  # ═══════════════════════════════════════════════════════════════
  # DIRECTOR-SPECIFIC CHECKS
  # ═══════════════════════════════════════════════════════════════

  - id: L7-008
    check: "Director agents meet creation criteria"
    applies_to: "role_type == director"
    type: blocking
    validation: |
      ALL must be true:
        1. Department has 3+ active agents
        2. Department has multi-step workflows requiring coordination
        3. At least 1 documented use case where direct routing fails
    veto_if_fail: "Director without justification violates Constitution Principle II (Progressive Complexity)"

  - id: L7-009
    check: "Director has routing request_patterns (min 3)"
    applies_to: "role_type == director"
    type: blocking
    validation: "routing.request_patterns has >= 3 entries"

  - id: L7-010
    check: "Director has fallback_agent defined"
    applies_to: "role_type == director"
    type: blocking
    validation: "routing.fallback_agent is a valid specialist ID in the department"

  - id: L7-011
    check: "Director has all 5 required commands"
    applies_to: "role_type == director"
    type: blocking
    validation: "Commands include: *route, *standup, *report, *escalate, *delegate"
```

---

## Level 8: Business Domain (NEW — BLOCKING)

> Validates that the agent has measurable accountability and business context.
> **Schema reference:** org-agent-schema.yaml Section 3 (accountability)
> **Constitution reference:** Principle IV (Accountability Through Metrics)

```yaml
business_domain_checks:
  # ═══════════════════════════════════════════════════════════════
  # KPI ACCOUNTABILITY
  # ═══════════════════════════════════════════════════════════════

  - id: L8-001
    check: "accountability.scorecard_ref points to a valid path"
    type: blocking
    validation: "Path follows format: org/departments/{dept}/scorecard.md"

  - id: L8-002
    check: "accountability.primary_kpis has 1-5 KPIs"
    type: blocking
    validation: "Array length between 1 and 5"
    veto_if_fail: "Agent without KPIs = no accountability (Constitution Principle IV)"

  - id: L8-003
    check: "At least 1 KPI has owner: true"
    type: blocking
    validation: "primary_kpis.filter(kpi => kpi.owner == true).length >= 1"
    veto_if_fail: "Agent must own at least 1 KPI — no shared-only accountability"

  - id: L8-004
    check: "KPI IDs follow the correct format"
    type: blocking
    validation: "Each id matches pattern: KPI-{dept}-{W|M}{number}"
    reference: "kpi-scorecard-schema.yaml"

  - id: L8-005
    check: "KPI IDs reference valid metrics from the department scorecard"
    type: recommended
    validation: |
      Each KPI ID in primary_kpis should exist in the department
      scorecard (org/departments/{dept}/scorecard.md).
      WARN if scorecard doesn't exist yet (new department).
    note: "Becomes blocking once department scorecard is created"

  # ═══════════════════════════════════════════════════════════════
  # REPORTING
  # ═══════════════════════════════════════════════════════════════

  - id: L8-006
    check: "accountability.reporting_frequency is defined"
    type: blocking
    validation: "Value is one of: daily, weekly, monthly, quarterly"

  # ═══════════════════════════════════════════════════════════════
  # RESPONSIBILITY BOUNDARIES
  # ═══════════════════════════════════════════════════════════════

  - id: L8-007
    check: "persona.responsibility_boundaries is defined"
    type: blocking
    validation: "Has owns (1+), collaborates (0+), does_not_own (1+)"

  - id: L8-008
    check: "responsibility_boundaries.owns aligns with department scope"
    type: blocking
    validation: |
      Agent's owns must be a subset of its department's scope.owns
      from department-definitions.md. Agent cannot own processes
      outside its department.
    veto_if_fail: "Agent ownership exceeds department scope (Constitution Principle I)"

  - id: L8-009
    check: "responsibility_boundaries.does_not_own redirects correctly"
    type: recommended
    validation: |
      Each item in does_not_own should indicate which agent or
      department handles it (e.g., "Product roadmap → @pm")
```

---

## Level 9: Communication Protocol (NEW — BLOCKING)

> Validates that the agent's communication patterns are properly configured.
> **Schema reference:** org-agent-schema.yaml Section 4 (communication) and Section 5 (decisions)
> **Constitution reference:** Principle V (Structured Communication)
> **Data reference:** org/data/communication-protocols.md

```yaml
communication_checks:
  # ═══════════════════════════════════════════════════════════════
  # COMMUNICATION CHANNELS
  # ═══════════════════════════════════════════════════════════════

  - id: L9-001
    check: "communication.receives_from has 1+ entries"
    type: blocking
    validation: "Array length >= 1"
    veto_if_fail: "Agent that receives nothing is isolated from the system"

  - id: L9-002
    check: "communication.sends_to has 1+ entries"
    type: blocking
    validation: "Array length >= 1"
    veto_if_fail: "Agent that sends nothing produces no value"

  - id: L9-003
    check: "Communication is symmetric"
    type: recommended
    validation: |
      For each entry in sends_to(agent=X, type=Y):
        Agent X should have receives_from(agent=this_agent, type compatible)
      NOTE: This is cross-agent validation, may require checking other agent files.
    severity: WARN

  - id: L9-004
    check: "All referenced agent IDs in communication are valid"
    type: blocking
    validation: |
      Every agent ID in receives_from and sends_to must be either:
        - An existing AIOS agent in .aios-core/development/agents/
        - A planned org agent in department-definitions.md
        - "org-master" or "user"

  # ═══════════════════════════════════════════════════════════════
  # ESCALATION PATH
  # ═══════════════════════════════════════════════════════════════

  - id: L9-005
    check: "escalation_path is defined and ends at 'user'"
    type: blocking
    validation: "escalation_path[-1] == 'user'"
    veto_if_fail: "Escalation path that doesn't reach user = issues get lost"

  - id: L9-006
    check: "escalation_path follows correct tier progression"
    type: blocking
    validation: |
      Specialist with director: ["{dept}-director", "org-master", "user"]
      Specialist without director: ["org-master", "user"]
      Director: ["org-master", "user"]
      Master: ["user"]
    veto_if_fail: "Skipping tiers in escalation breaks hierarchy"

  - id: L9-007
    check: "escalation_path has no duplicates"
    type: blocking
    validation: "len(set(escalation_path)) == len(escalation_path)"

  # ═══════════════════════════════════════════════════════════════
  # DECISION AUTHORITY
  # ═══════════════════════════════════════════════════════════════

  - id: L9-008
    check: "decisions.can_decide has 1+ entries"
    type: blocking
    validation: "Array length >= 1"
    veto_if_fail: "Agent without decision authority is just a messenger"

  - id: L9-009
    check: "decisions.must_consult has 1+ entries"
    type: blocking
    validation: "Array length >= 1 with valid who/when structure"

  - id: L9-010
    check: "decisions.must_escalate has 1+ entries"
    type: blocking
    validation: "Array length >= 1 with valid what/to/condition structure"

  - id: L9-011
    check: "can_decide does NOT overlap with must_escalate"
    type: blocking
    validation: |
      No decision topic should appear in both can_decide and must_escalate.
      An agent cannot both decide autonomously AND be required to escalate
      the same type of decision.
    veto_if_fail: "Contradictory decision authority creates confusion"

  - id: L9-012
    check: "must_escalate targets are in escalation_path"
    type: recommended
    validation: |
      Each must_escalate.to value should be an agent ID present
      in the escalation_path.
    severity: WARN

  # ═══════════════════════════════════════════════════════════════
  # HANDOFF PATTERNS (if defined)
  # ═══════════════════════════════════════════════════════════════

  - id: L9-013
    check: "Handoff patterns have required fields"
    applies_to: "handoff_patterns.length > 0"
    type: recommended
    validation: |
      Each handoff pattern must have:
        - from (agent ID)
        - to (agent ID)
        - trigger (what starts the handoff)
        - artifact (what is handed off)
```

---

## Org Veto Conditions

> These are absolute blockers. If ANY veto condition is triggered, the agent CANNOT be activated.
> Veto conditions aggregate the most critical checks from L7-L9.

```yaml
veto_conditions:
  - id: VETO-ORG-001
    condition: "Agent has no department assignment"
    checks: [L7-001]
    message: "BLOCKED: Every org agent must belong to a department"

  - id: VETO-ORG-002
    condition: "Agent duplicates existing AIOS agent functionality"
    checks: [L7-003]
    message: "BLOCKED: Use existing agent or get user approval to create new"

  - id: VETO-ORG-003
    condition: "Director created without meeting criteria (3+ agents, workflows, use case)"
    checks: [L7-008]
    message: "BLOCKED: Director creation violates Progressive Complexity principle"

  - id: VETO-ORG-004
    condition: "Agent has zero KPIs"
    checks: [L8-002, L8-003]
    message: "BLOCKED: No accountability = no value measurement"

  - id: VETO-ORG-005
    condition: "Agent ownership exceeds department scope"
    checks: [L8-008]
    message: "BLOCKED: Agent cannot own processes outside its department"

  - id: VETO-ORG-006
    condition: "Escalation path does not reach user"
    checks: [L9-005]
    message: "BLOCKED: Issues must be able to reach the user"

  - id: VETO-ORG-007
    condition: "Decision authority contradicts escalation requirements"
    checks: [L9-011]
    message: "BLOCKED: Agent cannot both decide and be forced to escalate on the same topic"

  - id: VETO-ORG-008
    condition: "Specialist agent has delegation authority"
    checks: [L7-006]
    message: "BLOCKED: Only directors and master can delegate"
```

---

## Org Maturity Scoring

> Extends the AIOS maturity score (max 10.0) with org-specific components.
> The org score replaces the base score for org agents.

```yaml
org_maturity_score:
  formula: |
    score = (
      (identity_score × 0.8) +          # L1: agent.name, id, persona (max 0.8)
      (operational_score × 1.0) +         # L2: core_principles, commands (max 1.0)
      (voice_score × 0.7) +              # L3: voice_dna, vocabulary (max 0.7)
      (quality_score × 1.0) +            # L4: output_examples, anti_patterns (max 1.0)
      (integration_score × 0.5) +         # L6: tier_position, handoffs (max 0.5)
      (org_structure_score × 2.0) +       # L7: department, hierarchy, reports_to (max 2.0)
      (business_domain_score × 2.0) +     # L8: KPIs, accountability, boundaries (max 2.0)
      (communication_score × 2.0)         # L9: channels, escalation, decisions (max 2.0)
    )
    Max = 10.0

  component_scoring:
    identity_score:
      max: 0.8
      checks: "L1 blocking checks (all must pass for full score)"
      partial: "0.4 if persona incomplete"

    operational_score:
      max: 1.0
      checks: "L2 blocking checks"
      partial: "0.5 if commands < 5"

    voice_score:
      max: 0.7
      checks: "L3 blocking + recommended checks"
      partial: "0.3 if only vocabulary defined, no sentence_starters"

    quality_score:
      max: 1.0
      checks: "L4 blocking checks"
      partial: "0.5 if output_examples < 3"

    integration_score:
      max: 0.5
      checks: "L6 blocking checks"
      partial: "0.25 if handoff_to missing"

    org_structure_score:
      max: 2.0
      checks: "L7 all checks"
      breakdown:
        department_valid: 0.5
        hierarchy_correct: 0.5
        no_duplication: 0.5
        director_criteria_met: 0.5  # Only for directors; specialists get auto 0.5

    business_domain_score:
      max: 2.0
      checks: "L8 all checks"
      breakdown:
        kpis_defined: 0.5
        kpi_ownership: 0.5
        reporting_frequency: 0.5
        boundaries_aligned: 0.5

    communication_score:
      max: 2.0
      checks: "L9 all checks"
      breakdown:
        channels_defined: 0.5
        escalation_valid: 0.5
        decisions_defined: 0.5
        no_contradictions: 0.5

  thresholds:
    "0.0-3.9": "Nivel 1 — Incomplete (FAIL: missing org integration)"
    "4.0-6.9": "Nivel 2 — Partial (CONDITIONAL: some org gaps)"
    "7.0-8.9": "Nivel 3 — Complete (PASS: ready for activation)"
    "9.0-10.0": "Nivel 3+ — Excellent (PASS: fully integrated)"

  minimum_for_activation: 7.0
  minimum_level: "Nivel 3"
```

---

## Manual Validation Checklist

Copy and fill in for each new org agent:

```markdown
## Org Agent Quality Gate: {agent_name} (@{agent_id})

### Department: {department_id}
### Role Type: {specialist | director}
### Date: {YYYY-MM-DD}

---

### Inherited (L0-L6 + SC_AGT_004)
Run base AIOS quality gate first. Result: [ ] PASS / [ ] FAIL

---

### Level 7: Organizational Structure

- [ ] L7-001: department is valid (tech/strategy/sales/operations/finance/people)
- [ ] L7-002: Agent domain aligns with department scope
- [ ] L7-003: No duplication of existing AIOS agents
- [ ] L7-004: role_type is correct (master/director/specialist)
- [ ] L7-005: reports_to is valid and follows hierarchy rules
- [ ] L7-006: delegation_authority matches role_type
- [ ] L7-007: source type matches file location

**Director only:**
- [ ] L7-008: Department has 3+ agents + workflows + documented use case
- [ ] L7-009: routing.request_patterns has 3+ entries
- [ ] L7-010: routing.fallback_agent is valid
- [ ] L7-011: Has all 5 director commands (*route, *standup, *report, *escalate, *delegate)

**L7 Result:** ___/{7 or 11} passed

---

### Level 8: Business Domain

- [ ] L8-001: scorecard_ref path is valid
- [ ] L8-002: primary_kpis has 1-5 entries
- [ ] L8-003: At least 1 KPI with owner: true
- [ ] L8-004: KPI IDs follow KPI-{dept}-{W|M}{number} format
- [ ] L8-005: KPI IDs reference valid scorecard metrics (recommended)
- [ ] L8-006: reporting_frequency is defined
- [ ] L8-007: responsibility_boundaries has owns + does_not_own
- [ ] L8-008: owns aligns with department scope
- [ ] L8-009: does_not_own has redirects (recommended)

**L8 Result:** ___/9 passed

---

### Level 9: Communication Protocol

- [ ] L9-001: receives_from has 1+ entries
- [ ] L9-002: sends_to has 1+ entries
- [ ] L9-003: Communication is symmetric (recommended)
- [ ] L9-004: All referenced agent IDs are valid
- [ ] L9-005: escalation_path ends at "user"
- [ ] L9-006: escalation_path follows tier progression
- [ ] L9-007: escalation_path has no duplicates
- [ ] L9-008: can_decide has 1+ entries
- [ ] L9-009: must_consult has 1+ entries
- [ ] L9-010: must_escalate has 1+ entries
- [ ] L9-011: can_decide does NOT overlap with must_escalate
- [ ] L9-012: must_escalate targets are in escalation_path (recommended)
- [ ] L9-013: Handoff patterns have required fields (if applicable)

**L9 Result:** ___/13 passed

---

### Veto Check

- [ ] No VETO conditions triggered (VETO-ORG-001 through VETO-ORG-008)

---

### Org Maturity Score

| Component | Score | Max |
|-----------|-------|-----|
| Identity (L1) | ___/0.8 | 0.8 |
| Operational (L2) | ___/1.0 | 1.0 |
| Voice (L3) | ___/0.7 | 0.7 |
| Quality (L4) | ___/1.0 | 1.0 |
| Integration (L6) | ___/0.5 | 0.5 |
| Org Structure (L7) | ___/2.0 | 2.0 |
| Business Domain (L8) | ___/2.0 | 2.0 |
| Communication (L9) | ___/2.0 | 2.0 |
| **TOTAL** | **___/10.0** | **10.0** |

**Maturity Level:** Nivel ___
**Decision:** [ ] PASS (>= 7.0) / [ ] CONDITIONAL (4.0-6.9) / [ ] FAIL (< 4.0)
```

---

## Integration with Workflow

```
org/tasks/create-org-agent.md workflow:
    ↓
[Phase 0: Context Validation]
[Phase 1: Domain Research]
[Phase 2: Framework Extraction]
[Phase 3: Agent Creation (using org-agent-template.md)]
    ↓
[Phase 4: QUALITY GATE] ← THIS CHECKLIST
    ↓
    ├── PASS (>= 7.0) → Continue to Phase 5 (Operational Infrastructure)
    ├── CONDITIONAL (4.0-6.9) → Fix gaps, re-validate
    └── FAIL (< 4.0) → Loop back to Phase 3
    ↓
[Phase 5: Operational Infrastructure]
[Phase 6: Operational Validation]
[Phase 7: KPIs and Integration]
[Phase 8: Handoff]
```

---

## Scoring Summary

| Score Range | Result | Action |
|-------------|--------|--------|
| 100% blocking + 80%+ recommended | EXCELLENT | Activate agent |
| 100% blocking + 50-79% recommended | GOOD | Activate with improvement notes |
| 100% blocking + <50% recommended | CONDITIONAL | Document gaps, activate with monitoring |
| <100% blocking OR any VETO triggered | FAIL | Fix before activation |

---

**Version:** 1.0.0
**Created:** 2026-02-19
**Extends:** `.aios-core/development/checklists/agent-quality-gate.md` v4.0.0
**Schema:** `org/schemas/org-agent-schema.yaml`
**Constitution:** `org/org-constitution.md`
