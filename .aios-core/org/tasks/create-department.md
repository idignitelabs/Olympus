# Task: Create Department

> **Task ID:** TASK-ORG-004
> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Owner Agent:** @org-master
> **Department:** org (organizational)
> **Elicit:** true
> **Estimated Duration:** 1-3 hours (includes agent creation)

---

## Purpose

Create a fully operational department from its definition in `department-definitions.md`. This is the end-to-end task that sets up directory structure, creates agents, defines KPIs, configures routing, and validates readiness. Orchestrates sub-tasks: TASK-ORG-002 (Define KPIs) and TASK-ORG-003 (Create Org Agent).

---

## Prerequisites

- [ ] Department is defined in `org/data/department-definitions.md`
- [ ] `org/schemas/department-schema.yaml` is available
- [ ] `org/checklists/department-readiness-checklist.md` is available
- [ ] `org/org-config.yaml` exists
- [ ] All sub-tasks available: TASK-ORG-002, TASK-ORG-003

---

## Inputs

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| department_id | User or workflow | Yes | Department to create (e.g., "sales") |
| department_definition | org/data/department-definitions.md | Yes | Full department spec |
| department_schema | org/schemas/department-schema.yaml | Yes | Structure validation |
| readiness_checklist | org/checklists/department-readiness-checklist.md | Yes | Completion validation |

---

## Steps

### Step 1: Validate Definition

**Action:** Verify the department definition is complete and valid against the schema
**Agent:** @org-master

```
1. Load department from department-definitions.md
2. Validate against department-schema.yaml:
   - All required fields present (meta, scope, agents, routing)
   - No scope overlap with existing departments
   - Agent IDs are unique
   - Routing keywords don't significantly overlap
3. Check prerequisites:
   - External agents (existing/squad) actually exist at their locations
   - No circular dependencies

Report validation results:
  - PASS: All validations pass → continue
  - WARN: Non-blocking issues → continue with notes
  - BLOCK: Critical issues → halt and report
```

**Validation:** No BLOCK-level issues

---

### Step 2: Create Directory Structure

**Action:** Create the department's file system structure
**Agent:** @org-master

```
Create directory tree:
  org/departments/{dept_id}/
  ├── config.yaml           # Department configuration
  ├── scorecard.md          # KPI scorecard (created in Step 4)
  ├── agents/               # New agent files
  │   └── .gitkeep
  ├── processes/            # SOPs and task files
  │   └── .gitkeep
  └── templates/            # Output templates
      └── .gitkeep
```

**Validation:** All directories and placeholder files created

---

### Step 3: Generate config.yaml

**Action:** Create the department's configuration file from the schema
**Agent:** @org-master

```yaml
# org/departments/{dept_id}/config.yaml
department:
  id: "{dept_id}"
  name: "{dept_name}"
  mission: "{mission}"
  vision: "{vision}"
  status: bootstrapping
  created: "{today}"

  agents:
    existing: [{from definition}]
    squad: [{from definition}]
    new: [{from definition, status: planned}]
    director: {from definition}
    total_count: {computed}

  routing:
    keywords: [{from definition}]
    intents: [{from definition}]
    internal_routing:
      mode: "{direct | orchestrated}"
      fallback_agent: "{first existing or first new agent}"

  scorecard:
    file: "org/departments/{dept_id}/scorecard.md"
    status: pending

  collaboration: {from definition cross-dept matrix}
```

**Validation:** config.yaml created and validates against department-schema.yaml

---

### Step 4: Define KPIs (Delegates to TASK-ORG-002)

**Action:** Execute the Define KPIs task for this department
**Agent:** @org-master (delegates)

```
Execute TASK-ORG-002 (Define KPIs):
  Input: department_id = {dept_id}
  Output: org/departments/{dept_id}/scorecard.md

This is a sub-task delegation — @org-master invokes
TASK-ORG-002 and waits for completion.
```

**Elicit:** "Define KPIs for {department_name}? This will create the scorecard."
**Options:**
1. Yes, define KPIs now (Recommended)
2. Skip for now, define later
**Default:** Option 1

**Validation:** Scorecard file created (or skipped with documented reason)

---

### Step 5: Create Agents (Iterative, Delegates to TASK-ORG-003)

**Action:** Create each new agent defined for this department
**Agent:** @org-master (delegates to @squad-creator)

```
For each agent in department.agents.new (sorted by priority: high first):
  1. Execute TASK-ORG-003 (Create Org Agent):
     Input: agent_id, department_id, agent_role, agent_type
     Output: Agent file + operational infrastructure

  After all specialists are created:
  2. IF department.director.required == true:
     Execute TASK-ORG-003 for the director:
     Input: agent_id = "{dept}-director", type = "director"
     Output: Director agent file

Note: Director is created LAST because it needs to know
about all specialists to coordinate them.
```

**Elicit:** "Create {count} agents for {department_name}? Order: {agent_list}"
**Options:**
1. Create all agents now (Recommended)
2. Create high-priority agents only
3. Skip agent creation (create later)
**Default:** Option 1

**Validation:** All created agents pass quality gate (score >= 7.0)

---

### Step 6: Configure Routing

**Action:** Set up internal routing rules for the department
**Agent:** @org-master

```
1. Update org/departments/{dept_id}/config.yaml with routing rules:
   - Map keywords to specific agents
   - Define intent → agent mappings
   - Set fallback agent
   - Configure director routing (if applicable)

2. Update org/org-config.yaml department registry:
   - status: bootstrapping → operational (if all agents active)
   - agent_count: update with actual count

3. Verify routing doesn't conflict with other departments:
   - Check keyword overlap
   - Validate unique intent coverage
```

**Validation:** Routing rules complete, no blocking conflicts

---

### Step 7: Validate Readiness

**Action:** Run the department readiness checklist
**Agent:** @org-master

```
Run org/checklists/department-readiness-checklist.md:
  Section 1: Definition Validation
  Section 2: Directory Structure
  Section 3: Agent Readiness
  Section 4: KPI/Scorecard
  Section 5: Routing Configuration
  Section 6: Collaboration Matrix
  Section 7: Process Documentation
  Section 8: Final Sign-off

Result:
  - All BLOCK items must pass
  - WARN items documented but don't block
  - Report overall readiness score
```

**Elicit:** "Department readiness check complete. Score: {score}. Review details?"
**Options:**
1. Accept and register department
2. Review failed items
3. Fix issues and re-validate
**Default:** Option 1 (if pass), Option 3 (if fail)

**Validation:** All BLOCK-level checklist items pass

---

### Step 8: Register in org-config

**Action:** Register the department as operational in org-config.yaml
**Agent:** @org-master

```
1. Update org/org-config.yaml:
   - Department registry status: planning → operational
   - Update agent counts
   - Update tier system counts

2. Update org/data/department-definitions.md if needed:
   - Agent statuses: planned → active
   - Director status: planned → active (if created)

3. Generate completion report:
   - Department: {dept_id}
   - Status: operational
   - Agents: {count} active
   - Director: {yes/no}
   - Scorecard: {defined/pending}
   - Readiness: {score}
```

**Validation:** Department registered in org-config, status = operational

---

## Outputs

| Output | Format | Location | Description |
|--------|--------|----------|-------------|
| config.yaml | YAML | org/departments/{dept}/config.yaml | Department configuration |
| scorecard.md | Markdown | org/departments/{dept}/scorecard.md | KPI scorecard |
| agent_files | Markdown | org/departments/{dept}/agents/*.md | New agent definitions |
| process_files | Markdown | org/departments/{dept}/processes/*.md | Agent task files |
| readiness_report | Checklist | In-memory | Readiness validation results |

---

## Error Handling

| Error Condition | Action | Escalate To |
|----------------|--------|-------------|
| Schema validation fails | Report specific field failures | User |
| Agent creation fails (quality < 7.0) | Retry with fixes, max 3 attempts | @org-master |
| KPI definition rejected | Allow user to redefine or skip | User |
| Readiness check has BLOCK failures | Fix items and re-run checklist | @org-master |
| 3 consecutive failures at any step | HALT entire department creation | User |

---

## Completion Criteria

- [ ] Department definition validated against schema
- [ ] Directory structure created
- [ ] config.yaml generated and valid
- [ ] Scorecard defined (or documented as deferred)
- [ ] All new agents created and pass quality gate
- [ ] Director created (if required)
- [ ] Routing configured and conflict-free
- [ ] Readiness checklist passes (no BLOCK items)
- [ ] Department registered in org-config.yaml

---

## Rollback

**Rollback Steps:**
1. Delete entire `org/departments/{dept_id}/` directory
2. Revert org-config.yaml changes
3. Revert department-definitions.md status changes

**Rollback Trigger:** User cancels department creation or unrecoverable errors

---

## Related

- **Depends On:** None (top-level task)
- **Blocks:** None
- **Delegates To:** TASK-ORG-002 (Define KPIs), TASK-ORG-003 (Create Org Agent)
- **Used By Agents:** @org-master
- **Checklist:** org/checklists/department-readiness-checklist.md
- **Template:** department-schema.yaml (structural validation)
- **Workflow:** org/workflows/department-creation-workflow.yaml

---

*Task: Create Department v1.0.0 — Ignite OS Organization*
