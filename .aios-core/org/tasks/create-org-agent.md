# Task: Create Org Agent

> **Task ID:** TASK-ORG-003
> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Owner Agent:** @squad-creator / @org-master
> **Department:** org (cross-department)
> **Elicit:** true
> **Estimated Duration:** 30-60 minutes per agent

---

## Purpose

Create a new organizational agent through a 9-phase process. This task produces a production-ready agent with complete operational infrastructure (commands, tasks, templates, checklist). Follows the same rigor as `.aios-core/development/tasks/create-agent.md` but adapted for organizational agents.

**Critical Principle:** "If the process of creation ALLOWS creating an incomplete agent, an incomplete agent will be created." Every phase has validation gates to prevent incomplete output.

---

## Prerequisites

- [ ] Target department exists in `department-definitions.md`
- [ ] Agent is listed in department's `new:` section
- [ ] `org/templates/org-agent-template.md` is available
- [ ] `org/templates/department-orchestrator-template.md` is available (if creating a director)
- [ ] `org/checklists/org-agent-quality-gate.md` is available
- [ ] Department directory exists: `org/departments/{dept}/agents/`

---

## Inputs

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| agent_id | department-definitions.md | Yes | New agent ID (e.g., "sales-strategist") |
| department_id | department-definitions.md | Yes | Target department |
| agent_role | department-definitions.md | Yes | Role description |
| agent_type | User or inference | Yes | "specialist" or "director" |
| domain_context | Research or user input | No | Additional domain knowledge |

---

## Phases

### Phase 0: Context Validation (< 1 min)

**Action:** Validate that the agent creation is authorized and consistent
**Agent:** @org-master

```
1. Verify agent_id exists in department-definitions.md (new: section)
2. Verify department exists and is active
3. Determine agent type:
   - IF agent_id matches "{dept}-director" pattern → type: director
   - ELSE → type: specialist
4. Load appropriate template:
   - director → org/templates/department-orchestrator-template.md
   - specialist → org/templates/org-agent-template.md
5. Check for conflicts (agent ID already used, duplicate role)
```

**Validation:** Agent creation authorized, no conflicts, correct template selected

---

### Phase 1: Domain Research (5-15 min)

**Action:** Research the domain this agent will operate in
**Agent:** @squad-creator / @org-master

```
1. Load department context:
   - mission, scope.owns, existing agents, kpi_examples
2. Identify domain gaps:
   - What does this agent do that no other agent does?
   - What processes from scope.owns need this agent?
3. Research domain best practices:
   - Check local knowledge (.aios-core/development/data/)
   - If insufficient, generate research prompt for deep research
4. Extract key frameworks:
   - Methodologies relevant to this agent's domain
   - Decision frameworks, mental models
   - Common tools and techniques
```

**Elicit:** "I've researched the {agent_role} domain. Review the key frameworks found:"
**Options:**
1. Approve frameworks and continue
2. Add additional frameworks
3. Restart research with different focus
**Default:** Option 1

**Validation:** At least 2 domain frameworks identified, no knowledge gaps blocking creation

---

### Phase 2: Framework Extraction (5-10 min)

**Action:** Extract and structure the operational framework for this agent
**Agent:** @squad-creator / @org-master

```
1. Define agent persona:
   - Name, archetype, communication style
   - Core expertise areas (3-5)
   - Decision-making frameworks
2. Define agent capabilities:
   - Primary commands (5-10)
   - Tasks this agent can execute
   - Templates this agent produces
3. Define agent boundaries:
   - What this agent does NOT do
   - Escalation triggers
   - Collaboration points with other agents
4. Define quality criteria:
   - Output standards
   - Review checkpoints
   - Success metrics
```

**Validation:** Persona + capabilities + boundaries + quality criteria defined

---

### Phase 3: Agent Creation (5-10 min)

**Action:** Generate the agent file from template + research + framework
**Agent:** @squad-creator / @org-master

```
1. Load template (org-agent-template.md or department-orchestrator-template.md)
2. Fill all sections:
   - Header (ID, role, department, tier)
   - Persona (name, archetype, voice)
   - Capabilities (commands, tasks, templates)
   - Frameworks (from Phase 2)
   - Boundaries (from Phase 2)
   - Quality criteria (from Phase 2)
   - Collaboration (handoffs, dependencies)
3. Apply organizational context:
   - Department-specific terminology
   - EOS alignment (Rocks, scorecards)
   - Cross-department collaboration patterns
4. Target: 200+ lines, 6+ sections minimum
```

**Validation:** Agent file has all required sections, 200+ lines

---

### Phase 4: Quality Gate (2-5 min)

**Action:** Run the org agent quality gate checklist
**Agent:** @org-master

```
Run org/checklists/org-agent-quality-gate.md:
  L0: Agent file exists and follows template structure
  L1: Persona is complete (name, archetype, voice)
  L2: At least 5 commands defined
  L3: Domain frameworks are actionable (not just listed)
  L4: Boundaries are explicit (does NOT do)
  L5: Collaboration points defined
  L6: EOS alignment (can contribute to scorecards)
  L7: Quality criteria are measurable
  L8: Escalation rules defined
  L9: Integration tested (at least 1 sample task execution)

Scoring:
  - Each level: 0.0-1.0
  - Total: sum(L0..L9) → 0.0-10.0
  - Threshold: >= 7.0 to pass
```

**Elicit:** "Quality gate score: {score}/10.0. {pass/fail}. Review details?"
**Options:**
1. Accept and continue
2. Review detailed scores per level
3. Fix issues and re-run gate
**Default:** Option 1 (if pass), Option 3 (if fail)

**Validation:** Score >= 7.0 (BLOCK if not)

---

### Phase 5: Operational Infrastructure (5-10 min)

**Action:** Create the operational files that make this agent deterministic
**Agent:** @squad-creator / @org-master

```
For each command defined in the agent:
  1. Create task file: org/departments/{dept}/processes/{command-name}.md
     - Follow org/templates/task-workflow-template.md
     - Include steps, validation, error handling
  2. Create template file (if command produces output):
     - Output template the agent fills when executing

Create operational checklist:
  - org/departments/{dept}/agents/{id}-checklist.md
  - Veto conditions (what MUST NOT happen)
  - Success criteria per command
```

**Validation:** At least 1 task file per primary command, operational checklist exists

---

### Phase 6: Operational Validation (2-5 min)

**Action:** Validate that all operational infrastructure is complete and linked
**Agent:** @org-master

```
1. Verify all task files exist and follow template
2. Verify all template files exist
3. Verify operational checklist exists
4. Verify agent file references correct task/template paths
5. Run a dry-run of 1 primary command:
   - Can the agent receive a sample request?
   - Can it follow the task steps?
   - Does it produce the expected output format?
```

**Validation:** All infrastructure files exist, dry-run succeeds

---

### Phase 7: KPIs & Integration (2-5 min)

**Action:** Define how this agent contributes to department KPIs and integrates with the team
**Agent:** @org-master

```
1. Map agent outputs to department scorecard metrics
2. Define handoff patterns:
   - Which agents hand off TO this agent? (inbound)
   - Which agents receive FROM this agent? (outbound)
3. Define collaboration patterns:
   - Cross-department touchpoints
   - Shared workflows
4. Update department routing rules:
   - Add keywords/intents that route to this agent
   - Update internal routing rules in department config
```

**Validation:** At least 1 KPI mapping, handoff patterns defined

---

### Phase 8: Handoff (< 1 min)

**Action:** Complete agent creation and present summary
**Agent:** @org-master

```
Summary:
  - Agent: @{agent_id}
  - Department: {dept_id}
  - Type: specialist | director
  - Quality Score: {score}/10.0
  - Files Created:
    - Agent: org/departments/{dept}/agents/{id}.md
    - Tasks: [list]
    - Templates: [list]
    - Checklist: org/departments/{dept}/agents/{id}-checklist.md
  - Next Steps:
    - [ ] Activate agent in department config (status: planned → active)
    - [ ] Run first real task to validate in production
    - [ ] Update department scorecard with agent's metrics
```

**Elicit:** "Agent @{agent_id} created successfully. Activate now?"
**Options:**
1. Activate agent (set status: active)
2. Keep as planned (activate later)
**Default:** Option 1

**Validation:** Summary delivered, user informed of next steps

---

## Outputs

| Output | Format | Location | Description |
|--------|--------|----------|-------------|
| agent_file | Markdown (200+ lines) | org/departments/{dept}/agents/{id}.md | Complete agent definition |
| task_files | Markdown (per command) | org/departments/{dept}/processes/ | Operational tasks |
| template_files | Markdown | org/departments/{dept}/templates/ | Output templates |
| checklist | Markdown | org/departments/{dept}/agents/{id}-checklist.md | Operational checklist |
| quality_report | Score + details | In-memory | Quality gate results |

---

## Error Handling

| Error Condition | Action | Escalate To |
|----------------|--------|-------------|
| Agent ID conflict | Rename or merge with existing | User |
| Quality score < 7.0 | Fix failing levels and re-run gate | @org-master |
| Template not found | Generate from scratch following schema | @org-master |
| Domain research insufficient | Request user input for domain expertise | User |
| 3 consecutive quality gate failures | HALT — agent concept may need redesign | User |

---

## Completion Criteria

- [ ] Agent file created with 200+ lines, all sections
- [ ] Quality gate passed with score >= 7.0
- [ ] Operational infrastructure complete (tasks, templates, checklist)
- [ ] Operational validation dry-run succeeded
- [ ] KPI mapping and handoff patterns defined
- [ ] Summary delivered to user

---

## Rollback

**Rollback Steps:**
1. Delete agent file and all operational infrastructure files
2. Remove agent from department routing rules
3. Revert department-definitions.md changes (if any)

**Rollback Trigger:** User rejects agent or fundamental design flaw discovered

---

## Related

- **Depends On:** TASK-ORG-004 (Create Department — must exist first)
- **Blocks:** None (agent creation is additive)
- **Used By Agents:** @squad-creator, @org-master
- **Checklist:** org/checklists/org-agent-quality-gate.md
- **Template:** org/templates/org-agent-template.md, org/templates/department-orchestrator-template.md
- **Pattern:** .aios-core/development/tasks/create-agent.md (source of the 9-phase pattern)

---

*Task: Create Org Agent v1.0.0 — Ignite OS Organization*
