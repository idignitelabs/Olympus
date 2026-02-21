# KPI Alignment Checklist

```yaml
checklist:
  id: kpi-alignment-checklist
  version: 1.0.0
  created: 2026-02-19
  purpose: "Validate that department KPIs are aligned with organizational vision, properly structured, and actionable"
  mode: blocking
  schema: "org/schemas/kpi-scorecard-schema.yaml"
  eos_reference: "org/data/eos-framework.md"
  used_by:
    - "org/tasks/define-kpis.md"
    - "org/tasks/create-department.md"
  constitution_ref: "Principle IV: Accountability Through Metrics"
```

---

## When to Run

- After creating or updating a department scorecard
- After quarterly Rock planning sessions
- After adding new agents to a department (new KPI assignments)
- During quarterly reviews
- When health score drops to YELLOW or RED

---

## Phase 1: Scorecard Structure

> Validates the scorecard file follows the schema and has required components.
> **Reference:** kpi-scorecard-schema.yaml Sections 1-3

```yaml
structure_checks:
  - id: STR-001
    check: "Scorecard meta fields are complete"
    type: blocking
    validation: |
      Required fields present:
        - department (valid ID)
        - department_name
        - quarter (Q{1-4} YYYY format)
        - owner (valid agent ID)
        - review_day (weekday)
        - created (YYYY-MM-DD)
        - version
        - last_updated

  - id: STR-002
    check: "Scorecard owner is valid"
    type: blocking
    validation: |
      IF department has director: owner == director agent ID
      ELSE: owner is a designated specialist from the department

  - id: STR-003
    check: "Scorecard quarter is current or future"
    type: recommended
    validation: "quarter is current quarter or next quarter"
    severity: WARN
    note: "Past quarter scorecards should be archived"
```

---

## Phase 2: Rocks Validation

> Validates quarterly goals meet EOS standards.
> **Reference:** kpi-scorecard-schema.yaml Section 2, eos-framework.md Section 3

```yaml
rocks_checks:
  # ═══════════════════════════════════════════════════════════════
  # COUNT AND OWNERSHIP
  # ═══════════════════════════════════════════════════════════════

  - id: ROK-001
    check: "Department has 3-7 Rocks per quarter"
    type: blocking
    validation: "3 <= count(rocks) <= 7"
    veto_if_fail: "Too few Rocks = no direction. Too many = no focus."

  - id: ROK-002
    check: "Each Rock has exactly ONE owner"
    type: blocking
    validation: |
      For each Rock:
        assert owner is exactly 1 agent ID (not a team, not multiple IDs)
    veto_if_fail: "Shared ownership = no accountability (EOS: single owner per Rock)"

  - id: ROK-003
    check: "Rock owners are valid agents in this department"
    type: blocking
    validation: |
      Each Rock owner must be an agent ID present in the
      department's agent roster (existing, new, or director)

  - id: ROK-004
    check: "No agent owns more than 3 Rocks"
    type: recommended
    validation: "max(count(rocks grouped by owner)) <= 3"
    severity: WARN
    note: "An agent with 4+ Rocks is likely overloaded"

  # ═══════════════════════════════════════════════════════════════
  # SMART FORMAT
  # ═══════════════════════════════════════════════════════════════

  - id: ROK-005
    check: "Each Rock has a measurable_target in SMART format"
    type: blocking
    validation: |
      measurable_target must contain at least 1 of:
        - A number (quantity or percentage)
        - A comparison (from X to Y, increase/decrease by)
        - A deadline reference
      Examples of VALID:
        - "Reduce churn from 8% to 5%"
        - "Launch 3 new product features"
        - "Hire 2 senior developers"
      Examples of INVALID:
        - "Improve customer satisfaction" (not measurable)
        - "Work on sales pipeline" (not specific)
    veto_if_fail: "Rock without measurable target is a wish, not a goal"

  - id: ROK-006
    check: "Each Rock has a due_date within the quarter"
    type: blocking
    validation: "due_date is between quarter start and quarter end"

  - id: ROK-007
    check: "Each Rock has a valid status"
    type: blocking
    validation: "status in: on_track, off_track, completed, dropped"

  # ═══════════════════════════════════════════════════════════════
  # MILESTONES
  # ═══════════════════════════════════════════════════════════════

  - id: ROK-008
    check: "Each Rock has milestones"
    type: recommended
    validation: "milestones has 2-4 entries"
    severity: WARN

  - id: ROK-009
    check: "Dropped Rocks have a documented reason"
    applies_to: "rocks with status == 'dropped'"
    type: blocking
    validation: "notes field is non-empty for dropped Rocks"
    veto_if_fail: "Dropping a Rock without reason erodes accountability"
```

---

## Phase 3: Metrics Validation

> Validates weekly and monthly metrics are properly defined.
> **Reference:** kpi-scorecard-schema.yaml Section 3

```yaml
metrics_checks:
  # ═══════════════════════════════════════════════════════════════
  # WEEKLY METRICS
  # ═══════════════════════════════════════════════════════════════

  - id: MET-001
    check: "Department has 3-15 weekly metrics"
    type: blocking
    validation: "3 <= count(weekly_metrics) <= 15"
    veto_if_fail: "Department without weekly metrics has no weekly pulse"

  - id: MET-002
    check: "Each weekly metric has an ID following format"
    type: blocking
    validation: "ID matches pattern: KPI-{dept}-W{number}"

  - id: MET-003
    check: "Each weekly metric has a single owner"
    type: blocking
    validation: "owner is exactly 1 valid agent ID"

  - id: MET-004
    check: "Each weekly metric has type, target, and direction"
    type: blocking
    validation: |
      type in: count, percentage, currency, ratio, boolean, duration
      target is a number
      direction in: higher_is_better, lower_is_better, target_range

  - id: MET-005
    check: "Each weekly metric has thresholds (green/yellow/red)"
    type: blocking
    validation: "thresholds.green, thresholds.yellow, thresholds.red all defined"

  - id: MET-006
    check: "Each weekly metric has a data_source"
    type: blocking
    validation: "data_source is non-empty string"
    veto_if_fail: "Metric without data source = no one knows where the number comes from"

  # ═══════════════════════════════════════════════════════════════
  # MONTHLY METRICS
  # ═══════════════════════════════════════════════════════════════

  - id: MET-007
    check: "Department has 2-10 monthly metrics"
    type: blocking
    validation: "2 <= count(monthly_metrics) <= 10"

  - id: MET-008
    check: "Each monthly metric has an ID following format"
    type: blocking
    validation: "ID matches pattern: KPI-{dept}-M{number}"

  - id: MET-009
    check: "Monthly metrics have same required fields as weekly"
    type: blocking
    validation: "Each has: id, name, owner, type, target, direction, thresholds, data_source"

  # ═══════════════════════════════════════════════════════════════
  # METRIC QUALITY
  # ═══════════════════════════════════════════════════════════════

  - id: MET-010
    check: "Metrics cover both leading and lagging indicators"
    type: recommended
    validation: |
      At least 1 metric should be activity-based (leading: things we DO)
      At least 1 metric should be result-based (lagging: things that HAPPEN)
      Example leading: "Outbound calls made per week"
      Example lagging: "New clients signed per month"
    severity: WARN

  - id: MET-011
    check: "No duplicate metric names"
    type: blocking
    validation: "All metric names are unique within the scorecard"

  - id: MET-012
    check: "Metric owners are distributed across agents"
    type: recommended
    validation: |
      No single agent owns more than 60% of all metrics.
      Concentration indicates missing agents or misaligned responsibilities.
    severity: WARN
```

---

## Phase 4: Issues Validation

> Validates the IDS (Identify, Discuss, Solve) section.
> **Reference:** kpi-scorecard-schema.yaml Section 4, eos-framework.md Section 6

```yaml
issues_checks:
  - id: ISS-001
    check: "Issues follow IDS format"
    type: blocking
    validation: |
      Each issue has: id, title, raised_by, raised_date, priority, status
      ID follows format: ISSUE-{dept}-{number}

  - id: ISS-002
    check: "Resolved issues have resolution and to_do"
    type: blocking
    validation: |
      For issues with status in [resolved, closed]:
        assert resolution is non-empty
        assert to_do has action, owner, and deadline

  - id: ISS-003
    check: "Escalated issues have escalated_to"
    type: blocking
    validation: |
      For issues with status == "escalated":
        assert escalated_to is a valid agent ID

  - id: ISS-004
    check: "Issue priorities are valid"
    type: blocking
    validation: "priority in: 1, 2, 3"

  - id: ISS-005
    check: "Open issues are reviewed within timeframe"
    type: recommended
    validation: |
      Issues open for > 4 weeks without status change = stale.
      Stale issues should be re-prioritized or closed.
    severity: WARN
```

---

## Phase 5: Health Score Validation

> Validates the health score calculation and thresholds.
> **Reference:** kpi-scorecard-schema.yaml Section 5

```yaml
health_score_checks:
  - id: HSC-001
    check: "Health score formula is defined"
    type: blocking
    validation: |
      Formula uses three components with correct weights:
        rocks_score * 0.35
        metrics_score * 0.40
        issues_score * 0.25

  - id: HSC-002
    check: "Health score thresholds are correct"
    type: blocking
    validation: |
      green: >= 7.0
      yellow: 5.0 - 6.9
      red: < 5.0

  - id: HSC-003
    check: "Health score is calculated (if department is operational)"
    type: recommended
    validation: "current_score is defined and within 0.0-10.0 range"

  - id: HSC-004
    check: "Health score trend is tracked"
    type: recommended
    validation: "history has at least 1 entry (after first week)"
```

---

## Phase 6: Alignment with Vision

> Validates that KPIs connect to organizational goals.
> **Reference:** eos-framework.md Sections 2-3 (V/TO, Rocks)

```yaml
alignment_checks:
  - id: ALN-001
    check: "Rocks align with department mission"
    type: blocking
    validation: |
      Each Rock's title and measurable_target should relate to
      the department's mission and scope.owns as defined in
      department-definitions.md. A tech Rock about "hire sales reps"
      is misaligned.
    veto_if_fail: "Misaligned Rocks waste effort on wrong priorities"

  - id: ALN-002
    check: "Weekly metrics provide early warning for Rocks"
    type: recommended
    validation: |
      At least 1 weekly metric should serve as a leading indicator
      for each Rock. If a Rock is "Increase MRR to R$75k", there
      should be weekly metrics like "new leads" or "demos scheduled"
      that predict progress.
    severity: WARN

  - id: ALN-003
    check: "KPIs cover all major scope.owns areas"
    type: recommended
    validation: |
      Each item in the department's scope.owns should be
      measurable via at least 1 KPI. Unmeasured scope areas
      are accountability blind spots.
    severity: WARN

  - id: ALN-004
    check: "No orphan KPIs (metrics not connected to any scope area)"
    type: recommended
    validation: |
      Every KPI should relate to a scope.owns item or a Rock.
      A KPI that doesn't connect to the department's purpose
      may be measuring the wrong thing.
    severity: WARN
```

---

## Manual Validation Checklist

```markdown
## KPI Alignment: {department_name} ({department_id})

### Quarter: {Q# YYYY}
### Date: {YYYY-MM-DD}
### Evaluated By: @{agent-id}

---

### Phase 1: Scorecard Structure
- [ ] STR-001: Meta fields complete (dept, name, quarter, owner, review_day, created, version)
- [ ] STR-002: Owner is valid (director or designated lead)
- [ ] STR-003: Quarter is current or future (recommended)

### Phase 2: Rocks
- [ ] ROK-001: 3-7 Rocks defined
- [ ] ROK-002: Each Rock has exactly 1 owner
- [ ] ROK-003: Rock owners are valid department agents
- [ ] ROK-004: No agent owns more than 3 Rocks (recommended)
- [ ] ROK-005: Each Rock has SMART measurable_target
- [ ] ROK-006: Each Rock due_date is within the quarter
- [ ] ROK-007: Each Rock has valid status
- [ ] ROK-008: Each Rock has milestones (recommended)
- [ ] ROK-009: Dropped Rocks have documented reason

### Phase 3: Metrics
- [ ] MET-001: 3-15 weekly metrics
- [ ] MET-002: Weekly IDs follow KPI-{dept}-W{number}
- [ ] MET-003: Each weekly metric has single owner
- [ ] MET-004: Each has type, target, direction
- [ ] MET-005: Each has green/yellow/red thresholds
- [ ] MET-006: Each has data_source
- [ ] MET-007: 2-10 monthly metrics
- [ ] MET-008: Monthly IDs follow KPI-{dept}-M{number}
- [ ] MET-009: Monthly metrics have all required fields
- [ ] MET-010: Mix of leading and lagging indicators (recommended)
- [ ] MET-011: No duplicate metric names
- [ ] MET-012: Owners distributed across agents (recommended)

### Phase 4: Issues
- [ ] ISS-001: Issues follow IDS format
- [ ] ISS-002: Resolved issues have resolution + to_do
- [ ] ISS-003: Escalated issues have escalated_to
- [ ] ISS-004: Priorities are valid (1/2/3)
- [ ] ISS-005: No stale issues > 4 weeks (recommended)

### Phase 5: Health Score
- [ ] HSC-001: Formula defined (35/40/25 weights)
- [ ] HSC-002: Thresholds correct (7.0/5.0)
- [ ] HSC-003: Score calculated (recommended, if operational)
- [ ] HSC-004: Trend tracked (recommended)

### Phase 6: Alignment
- [ ] ALN-001: Rocks align with department mission
- [ ] ALN-002: Weekly metrics predict Rock progress (recommended)
- [ ] ALN-003: KPIs cover all scope.owns areas (recommended)
- [ ] ALN-004: No orphan KPIs (recommended)

---

### Results

| Phase | Blocking | Recommended | Result |
|-------|----------|-------------|--------|
| 1. Structure | ___/2 | ___/1 | |
| 2. Rocks | ___/7 | ___/2 | |
| 3. Metrics | ___/9 | ___/3 | |
| 4. Issues | ___/4 | ___/1 | |
| 5. Health Score | ___/2 | ___/2 | |
| 6. Alignment | ___/1 | ___/3 | |
| **TOTAL** | **___/25** | **___/12** | |

**Decision:** [ ] ALIGNED / [ ] NEEDS WORK (fix blocking items)
```

---

**Version:** 1.0.0
**Created:** 2026-02-19
**Schema:** `org/schemas/kpi-scorecard-schema.yaml`
**EOS Reference:** `org/data/eos-framework.md`
**Constitution:** `org/org-constitution.md` (Principle IV: Accountability Through Metrics)
