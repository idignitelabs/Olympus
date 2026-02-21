# Task: {task-name}

<!--
TASK WORKFLOW TEMPLATE v1.0.0
Purpose: Standard format for agent-executable tasks within the org module
Schema Reference: org/schemas/org-agent-schema.yaml (dependencies.tasks)
Quality Gate: Task must be testable and produce a verifiable output

INSTRUCTIONS:
1. Replace ALL {placeholders} with actual values
2. Remove ALL <!-- comments --> when done
3. Place file at: org/departments/{dept}/processes/{task-name}.md
   OR at: org/tasks/{task-name}.md (for org-level tasks)
-->

> **Task ID:** TASK-{dept}-{number}
> **Version:** 1.0.0
> **Created:** {YYYY-MM-DD}
> **Owner Agent:** @{agent-id}
> **Department:** {department-id}
> **Elicit:** {true | false}
> **Estimated Duration:** {time estimate}

---

## Purpose

{Clear, 1-2 sentence description of what this task accomplishes and why it exists.}

---

## Prerequisites

<!-- What must be true BEFORE this task can start -->

- [ ] {Prerequisite 1 — e.g., "Department config.yaml exists"}
- [ ] {Prerequisite 2 — e.g., "Agent has been activated"}
- [ ] {Prerequisite 3 — e.g., "Input data is available"}

---

## Inputs

<!-- What information or artifacts this task needs -->

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| {input_1} | {where it comes from} | Yes | {what it is} |
| {input_2} | {where it comes from} | No | {what it is} |

---

## Steps

### Step 1: {Step Title}

**Action:** {What to do}
**Agent:** @{agent-id}

```
{Detailed instructions, commands, or code if applicable}
```

**Validation:** {How to verify this step completed correctly}

<!-- If elicit: true -->
**Elicit:** {Question to ask the user}
**Options:**
1. {Option 1}
2. {Option 2}
3. {Option 3}
**Default:** {default option}

---

### Step 2: {Step Title}

**Action:** {What to do}
**Agent:** @{agent-id}

```
{Detailed instructions}
```

**Validation:** {How to verify}

---

### Step 3: {Step Title}

**Action:** {What to do}
**Agent:** @{agent-id}

```
{Detailed instructions}
```

**Validation:** {How to verify}

---

<!-- Add more steps as needed. Each step should be atomic and verifiable. -->

## Outputs

<!-- What this task produces when complete -->

| Output | Format | Location | Description |
|--------|--------|----------|-------------|
| {output_1} | {file type or format} | {file path} | {what it is} |
| {output_2} | {file type or format} | {file path} | {what it is} |

---

## Error Handling

<!-- What to do when things go wrong -->

| Error Condition | Action | Escalate To |
|----------------|--------|-------------|
| {error_1} | {what to do} | {agent-id or "N/A"} |
| {error_2} | {what to do} | {agent-id or "N/A"} |
| {3 consecutive failures} | HALT and report to user | {director or org-master} |

---

## Completion Criteria

<!-- How to verify the task is truly done -->

- [ ] All steps completed and validated
- [ ] All outputs generated and accessible
- [ ] {Domain-specific criterion 1}
- [ ] {Domain-specific criterion 2}
- [ ] No blocking errors or warnings

---

## Rollback

<!-- How to undo this task if needed -->

**Rollback Steps:**
1. {Step to reverse the action}
2. {Step to restore previous state}

**Rollback Trigger:** {When to trigger rollback — e.g., "Quality gate fails", "User rejects output"}

---

## Related

- **Depends On:** {task-ids or "None"}
- **Blocks:** {task-ids or "None"}
- **Used By Agents:** @{agent-1}, @{agent-2}
- **Checklist:** {checklist-name.md or "None"}
- **Template:** {template-name.md or "None"}

---

<!--
COMPLETION CHECKLIST (remove when done):
[ ] All {placeholders} replaced with actual values
[ ] Task ID follows TASK-{dept}-{number} format
[ ] Owner agent is valid for this department
[ ] All prerequisites are verifiable conditions
[ ] Each step has a validation check
[ ] Elicitation points (if any) have options and defaults
[ ] Outputs have format, location, and description
[ ] Error handling covers at least 2 conditions
[ ] Completion criteria are measurable
[ ] Rollback steps are defined
[ ] Related tasks and checklists are linked
-->

*Task: {task-name} v1.0.0 — {Department Name} Department*
