# SOP: {Process Name}

<!--
PROCESS SOP TEMPLATE v1.0.0
Purpose: Standard Operating Procedure for repeatable department processes
Schema Reference: org/schemas/department-schema.yaml (processes.sops)
EOS Reference: org/data/eos-framework.md (Section 7: Process Documentation)

INSTRUCTIONS:
1. Replace ALL {placeholders} with actual values
2. Remove ALL <!-- comments --> when done
3. Place file at: org/departments/{dept}/processes/{process-name}.md
-->

> **Process ID:** PROC-{dept}-{number}
> **Version:** 1.0.0
> **Department:** {department-id}
> **Owner:** @{agent-id}
> **Status:** {draft | active | deprecated}
> **Created:** {YYYY-MM-DD}
> **Last Reviewed:** {YYYY-MM-DD}
> **Review Cadence:** {monthly | quarterly}

---

## Purpose

{Why this process exists. What problem it solves. 1-3 sentences.}

---

## Scope

**Applies to:** {Who or what this SOP governs}
**Does NOT apply to:** {Explicit exclusions to avoid confusion}

---

## Trigger

{What event or condition starts this process.}

**Examples:**
- {Example trigger 1}
- {Example trigger 2}

---

## Inputs

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| {input_1} | {source} | Yes | {description} |
| {input_2} | {source} | No | {description} |

---

## Process Steps

### Step 1: {Step Title}

| Field | Value |
|-------|-------|
| **Responsible** | @{agent-id} |
| **Tools** | {tools used} |
| **Time** | {estimated time} |

**Action:**
{Detailed description of what happens in this step.}

**Output:** {What this step produces}

---

### Step 2: {Step Title}

| Field | Value |
|-------|-------|
| **Responsible** | @{agent-id} |
| **Tools** | {tools used} |
| **Time** | {estimated time} |

**Action:**
{Detailed description of what happens in this step.}

**Output:** {What this step produces}

---

### Step 3: {Step Title}

| Field | Value |
|-------|-------|
| **Responsible** | @{agent-id} |
| **Tools** | {tools used} |
| **Time** | {estimated time} |

**Action:**
{Detailed description of what happens in this step.}

**Output:** {What this step produces}

---

<!-- Add more steps as needed. Keep each step atomic. -->

## Output

| Deliverable | Format | Destination | Description |
|-------------|--------|-------------|-------------|
| {output_1} | {format} | {where it goes} | {what it is} |
| {output_2} | {format} | {where it goes} | {what it is} |

---

## Quality Check

{How to verify this process was executed correctly.}

**Checklist:**
- [ ] {Quality criterion 1}
- [ ] {Quality criterion 2}
- [ ] {Quality criterion 3}
- [ ] Output reviewed by {reviewer role/agent}

---

## Exceptions

<!-- What to do when the normal process doesn't apply -->

| Exception | Condition | Alternative Action |
|-----------|-----------|-------------------|
| {exception_1} | {when this happens} | {what to do instead} |
| {exception_2} | {when this happens} | {what to do instead} |

---

## Escalation

| Condition | Escalate To | Timeline |
|-----------|-------------|----------|
| Process blocked by external dependency | @{director or org-master} | Within {timeframe} |
| Quality check fails after {N} attempts | @{director or org-master} | Immediately |
| {domain-specific condition} | @{agent-id} | {timeframe} |

---

## Metrics

<!-- KPIs affected by this process -->

| KPI | Impact | Measurement |
|-----|--------|-------------|
| {KPI-dept-XXX} | {How this process affects this KPI} | {How to measure} |

---

## Handoffs

<!-- If this process involves passing work between agents -->

| From | To | Artifact | Trigger |
|------|----|----------|---------|
| @{agent-1} | @{agent-2} | {what is passed} | {when handoff happens} |

---

## Process Flow Diagram

```
{Trigger}
  │
  ▼
[Step 1: {title}] ──→ @{agent}
  │
  ▼
[Step 2: {title}] ──→ @{agent}
  │
  ▼
[Step 3: {title}] ──→ @{agent}
  │
  ▼
{Output delivered}
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | {YYYY-MM-DD} | @{agent-id} | Initial creation |

---

<!--
COMPLETION CHECKLIST (remove when done):
[ ] All {placeholders} replaced with actual values
[ ] Process ID follows PROC-{dept}-{number} format
[ ] Owner agent is valid for this department
[ ] Trigger is clearly defined with examples
[ ] Each step has Responsible agent, Tools, Time estimate
[ ] Quality check criteria are verifiable
[ ] Exceptions are documented with alternative actions
[ ] Escalation conditions and targets are defined
[ ] Metrics impacted by this process are listed
[ ] Handoffs (if any) specify From, To, Artifact, Trigger
[ ] Process flow diagram matches the steps
[ ] Review cadence is set (monthly or quarterly)
-->

*SOP: {Process Name} v1.0.0 — {Department Name} Department*
*Review: {cadence} | Owner: @{agent-id} | Status: {status}*
