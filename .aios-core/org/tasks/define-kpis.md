# Task: Define KPIs

> **Task ID:** TASK-ORG-002
> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Owner Agent:** @org-master
> **Department:** org (per-department execution)
> **Elicit:** true
> **Estimated Duration:** 10-20 minutes per department

---

## Purpose

Define the KPI scorecard for a department following EOS methodology. This includes quarterly Rocks, weekly metrics, monthly metrics, and health score calculation. Produces a scorecard file aligned with the `kpi-scorecard-schema.yaml`.

---

## Prerequisites

- [ ] Target department exists in `department-definitions.md`
- [ ] Department has at least 1 active agent
- [ ] `org/schemas/kpi-scorecard-schema.yaml` is available
- [ ] `org/templates/kpi-scorecard-template.md` is available
- [ ] `org/data/eos-framework.md` is loaded for EOS context

---

## Inputs

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| department_id | User or workflow | Yes | Which department to define KPIs for |
| department_definition | org/data/department-definitions.md | Yes | Department scope, mission, agents |
| eos_framework | org/data/eos-framework.md | Yes | EOS Rocks and scorecard methodology |
| kpi_schema | org/schemas/kpi-scorecard-schema.yaml | Yes | Schema for validation |
| kpi_template | org/templates/kpi-scorecard-template.md | Yes | Template for output |
| existing_kpi_examples | department_definition.kpi_examples | No | Suggested KPIs from definitions |

---

## Steps

### Step 1: Load Department Context

**Action:** Load and understand the target department's scope, mission, and agents
**Agent:** @org-master

```
1. Read department from department-definitions.md
2. Extract: mission, scope.owns, agents (all types), kpi_examples
3. Identify key business processes this department runs
4. Note any cross-department collaborations that need metrics
```

**Validation:** Department context loaded with at least mission + scope + agents

---

### Step 2: Define Rocks (Quarterly Goals)

**Action:** Define 3-7 quarterly Rocks following EOS methodology
**Agent:** @org-master

**Elicit:** "What are the top 3-7 quarterly priorities for the {department_name} department?"
**Options:**
1. Use suggested Rocks based on department mission
2. Define custom Rocks
3. Mix of suggested and custom
**Default:** Option 1

```
For each Rock:
  - name: Short, action-oriented title
  - description: What "done" looks like
  - owner: Agent responsible (@agent-id)
  - status: on_track | at_risk | off_track
  - due_date: End of current quarter
  - measurable_outcome: Specific, quantifiable target

Rules:
  - Min 3, Max 7 Rocks
  - Each Rock must have exactly 1 owner agent
  - Each Rock must have a measurable outcome
  - At least 1 Rock should align with the department's mission
```

**Validation:** 3-7 Rocks defined, each with owner and measurable outcome

---

### Step 3: Define Weekly Metrics

**Action:** Define 3-15 weekly KPI metrics for the L10 scorecard
**Agent:** @org-master

```
For each weekly metric:
  - name: Metric name
  - description: What it measures
  - owner: Agent responsible
  - target: Numeric target value
  - unit: %, count, days, score, etc.
  - frequency: weekly
  - data_source: Where the data comes from
  - threshold:
      green: ">= target"
      yellow: "within 10% of target"
      red: "< 90% of target"

Sources for metric ideas:
  1. department.kpi_examples from definitions
  2. EOS framework standard metrics
  3. Department scope.owns (each owned process should have a metric)
```

**Elicit:** "Review these weekly metrics for {department_name}. Adjust as needed."

**Validation:** 3-15 weekly metrics, each with target and thresholds

---

### Step 4: Define Monthly Metrics

**Action:** Define 2-10 monthly KPI metrics for deeper analysis
**Agent:** @org-master

```
For each monthly metric:
  - name: Metric name
  - description: What it measures
  - owner: Agent responsible
  - target: Numeric target value
  - unit: %, count, days, score, etc.
  - frequency: monthly
  - data_source: Where the data comes from
  - trend: Track month-over-month trend

Monthly metrics differ from weekly:
  - More strategic, less operational
  - Focus on trends and outcomes rather than activities
  - May aggregate weekly metrics
```

**Validation:** 2-10 monthly metrics defined

---

### Step 5: Calculate Health Score Formula

**Action:** Define the health score formula for this department
**Agent:** @org-master

```yaml
health_score:
  formula: "weighted_average(rock_completion, weekly_metric_health, monthly_trend)"
  weights:
    rock_completion: 0.4    # Are we hitting our Rocks?
    weekly_metrics: 0.4     # Are weekly numbers on target?
    monthly_trends: 0.2     # Are we improving month-over-month?

  calculation:
    rock_completion: "count(on_track) / total_rocks * 10"
    weekly_metrics: "count(green) / total_weekly_metrics * 10"
    monthly_trends: "count(improving) / total_monthly_metrics * 10"

  thresholds:
    green: ">= 7.0"
    yellow: "5.0 - 6.9"
    red: "< 5.0"
```

**Validation:** Formula produces a score between 0.0 and 10.0

---

### Step 6: Generate Scorecard

**Action:** Produce the scorecard file from the KPI template
**Agent:** @org-master

```
1. Load org/templates/kpi-scorecard-template.md
2. Fill in all sections:
   - Department meta (id, name, mission)
   - Rocks (from Step 2)
   - Weekly metrics (from Step 3)
   - Monthly metrics (from Step 4)
   - Health score formula (from Step 5)
3. Save to: org/departments/{dept_id}/scorecard.md
```

**Validation:** Scorecard file created and all sections populated

---

### Step 7: Validate Against Checklist

**Action:** Run the KPI alignment checklist to validate the scorecard
**Agent:** @org-master

```
Run org/checklists/kpi-alignment-checklist.md:
  - [ ] Rock count within 3-7 range
  - [ ] Each Rock has owner and measurable outcome
  - [ ] Weekly metrics within 3-15 range
  - [ ] Monthly metrics within 2-10 range
  - [ ] All metrics have targets and thresholds
  - [ ] Health score formula is valid
  - [ ] At least 1 metric per scope.owns process
  - [ ] No duplicate metrics
```

**Validation:** All checklist items pass (or documented exceptions)

---

## Outputs

| Output | Format | Location | Description |
|--------|--------|----------|-------------|
| scorecard | Markdown | org/departments/{dept}/scorecard.md | Complete KPI scorecard |
| health_score | Number (0-10) | In scorecard | Initial health score |
| validation_report | Checklist | In-memory | KPI alignment checklist results |

---

## Error Handling

| Error Condition | Action | Escalate To |
|----------------|--------|-------------|
| Department not found | Verify department-definitions.md is current | User |
| No KPI examples available | Generate from department scope.owns | @org-master |
| Scorecard fails validation | Review and fix failing items | @org-master |
| 3 consecutive validation failures | HALT and report to user | User |

---

## Completion Criteria

- [ ] 3-7 Rocks defined with owners and measurable outcomes
- [ ] 3-15 weekly metrics with targets and thresholds
- [ ] 2-10 monthly metrics with targets
- [ ] Health score formula defined and valid
- [ ] Scorecard file generated from template
- [ ] KPI alignment checklist passes

---

## Rollback

**Rollback Steps:**
1. Delete generated scorecard file
2. Remove scorecard reference from department config

**Rollback Trigger:** User rejects scorecard or fundamental misalignment with department mission

---

## Related

- **Depends On:** TASK-ORG-004 (Create Department — optional, can run standalone)
- **Blocks:** None
- **Used By Agents:** @org-master, @{dept}-director
- **Checklist:** org/checklists/kpi-alignment-checklist.md
- **Template:** org/templates/kpi-scorecard-template.md

---

*Task: Define KPIs v1.0.0 — Ignite OS Organization*
