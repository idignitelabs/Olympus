# {Department Name} — KPI Scorecard

<!--
KPI SCORECARD TEMPLATE v1.0.0
Schema: org/schemas/kpi-scorecard-schema.yaml
Reference: org/data/eos-framework.md
Quality Gate: org/checklists/kpi-alignment-checklist.md

INSTRUCTIONS:
1. Replace ALL {placeholders} with actual values
2. Remove ALL <!-- comments --> when done
3. Place file at: org/departments/{dept}/scorecard.md
4. Review weekly in L10 standup
-->

> **Department:** {department-id}
> **Department Name:** {Department Name}
> **Quarter:** {Q# YYYY}
> **Owner:** @{director-or-lead-agent-id}
> **Review Day:** {Monday|Tuesday|...}
> **Created:** {YYYY-MM-DD}
> **Version:** 1.0.0
> **Last Updated:** {YYYY-MM-DD}

---

## Health Score

| Component | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Rocks | {X.X}/10 | 35% | {X.XX} |
| Metrics | {X.X}/10 | 40% | {X.XX} |
| Issues | {X.X}/10 | 25% | {X.XX} |
| **Total** | | **100%** | **{X.XX}/10** |

**Status:** {GREEN / YELLOW / RED}
**Trend:** {Improving / Stable / Declining}

```
Thresholds: GREEN >= 7.0 | YELLOW 5.0-6.9 | RED < 5.0
Formula: (rocks_score * 0.35) + (metrics_score * 0.40) + (issues_score * 0.25)
```

---

## Rocks (90-Day Goals)

<!-- 3-7 Rocks per quarter. Each Rock has ONE owner. -->

### ROCK-{dept}-001: {Rock Title}

| Field | Value |
|-------|-------|
| **Owner** | @{agent-id} |
| **Quarter** | {Q# YYYY} |
| **Due Date** | {YYYY-MM-DD} |
| **Status** | {on_track / off_track / completed / dropped} |
| **Measurable Target** | {SMART criteria — how we know it's done} |

**Milestones:**

| Weeks | Target | Status |
|-------|--------|--------|
| 1-4 | {First milestone} | {pending / in_progress / completed / missed} |
| 5-8 | {Second milestone} | {pending / in_progress / completed / missed} |
| 9-13 | {Final milestone / completion} | {pending / in_progress / completed / missed} |

**Dependencies:** {Other Rocks or resources, or "None"}
**Notes:** {Weekly update from owner}

---

### ROCK-{dept}-002: {Rock Title}

| Field | Value |
|-------|-------|
| **Owner** | @{agent-id} |
| **Quarter** | {Q# YYYY} |
| **Due Date** | {YYYY-MM-DD} |
| **Status** | {on_track / off_track / completed / dropped} |
| **Measurable Target** | {SMART criteria} |

**Milestones:**

| Weeks | Target | Status |
|-------|--------|--------|
| 1-4 | {First milestone} | {status} |
| 5-8 | {Second milestone} | {status} |
| 9-13 | {Final milestone} | {status} |

**Dependencies:** {dependencies}
**Notes:** {notes}

---

### ROCK-{dept}-003: {Rock Title}

| Field | Value |
|-------|-------|
| **Owner** | @{agent-id} |
| **Quarter** | {Q# YYYY} |
| **Due Date** | {YYYY-MM-DD} |
| **Status** | {on_track / off_track / completed / dropped} |
| **Measurable Target** | {SMART criteria} |

**Milestones:**

| Weeks | Target | Status |
|-------|--------|--------|
| 1-4 | {First milestone} | {status} |
| 5-8 | {Second milestone} | {status} |
| 9-13 | {Final milestone} | {status} |

**Dependencies:** {dependencies}
**Notes:** {notes}

<!-- Add more Rocks as needed (max 7). Copy the Rock block above. -->

---

## Weekly Metrics

<!-- 3-15 weekly metrics. Reviewed every L10 meeting. -->

| ID | Metric | Owner | Target | Actual | Status | Trend (13w) |
|----|--------|-------|--------|--------|--------|-------------|
| KPI-{dept}-W001 | {Metric name} | @{agent-id} | {target}{unit} | {actual}{unit} | {GREEN/YELLOW/RED} | {trend} |
| KPI-{dept}-W002 | {Metric name} | @{agent-id} | {target}{unit} | {actual}{unit} | {GREEN/YELLOW/RED} | {trend} |
| KPI-{dept}-W003 | {Metric name} | @{agent-id} | {target}{unit} | {actual}{unit} | {GREEN/YELLOW/RED} | {trend} |

<!-- Add more rows as needed (max 15) -->

### Metric Definitions

#### KPI-{dept}-W001: {Metric Name}

- **Type:** {count / percentage / currency / ratio / boolean / duration}
- **Unit:** {leads / % / R$ / hours / story points / etc.}
- **Direction:** {higher_is_better / lower_is_better / target_range}
- **Thresholds:** GREEN: {condition} | YELLOW: {condition} | RED: {condition}
- **Data Source:** {Where the number comes from}
- **Trailing Weeks:** 13

#### KPI-{dept}-W002: {Metric Name}

- **Type:** {type}
- **Unit:** {unit}
- **Direction:** {direction}
- **Thresholds:** GREEN: {condition} | YELLOW: {condition} | RED: {condition}
- **Data Source:** {source}
- **Trailing Weeks:** 13

#### KPI-{dept}-W003: {Metric Name}

- **Type:** {type}
- **Unit:** {unit}
- **Direction:** {direction}
- **Thresholds:** GREEN: {condition} | YELLOW: {condition} | RED: {condition}
- **Data Source:** {source}
- **Trailing Weeks:** 13

<!-- Add more definitions as needed. One per weekly metric. -->

---

## Monthly Metrics

<!-- 2-10 monthly metrics. Bigger picture, longer cycle. -->

| ID | Metric | Owner | Target | Actual | Status |
|----|--------|-------|--------|--------|--------|
| KPI-{dept}-M001 | {Metric name} | @{agent-id} | {target}{unit} | {actual}{unit} | {GREEN/YELLOW/RED} |
| KPI-{dept}-M002 | {Metric name} | @{agent-id} | {target}{unit} | {actual}{unit} | {GREEN/YELLOW/RED} |

<!-- Add more rows as needed (max 10) -->

### Monthly Metric Definitions

#### KPI-{dept}-M001: {Metric Name}

- **Type:** {type}
- **Unit:** {unit}
- **Direction:** {direction}
- **Thresholds:** GREEN: {condition} | YELLOW: {condition} | RED: {condition}
- **Data Source:** {source}
- **Trailing Months:** 12

#### KPI-{dept}-M002: {Metric Name}

- **Type:** {type}
- **Unit:** {unit}
- **Direction:** {direction}
- **Thresholds:** GREEN: {condition} | YELLOW: {condition} | RED: {condition}
- **Data Source:** {source}
- **Trailing Months:** 12

<!-- Add more definitions as needed. One per monthly metric. -->

---

## Issues (IDS)

<!-- Active issues tracked using Identify, Discuss, Solve methodology. -->

### Open Issues

| ID | Title | Priority | Raised By | Date | Status |
|----|-------|----------|-----------|------|--------|
| ISSUE-{dept}-001 | {Issue title} | {1/2/3} | @{agent-id} | {YYYY-MM-DD} | {open / discussing / resolved / escalated} |

### Issue Detail: ISSUE-{dept}-001

- **Root Cause:** {The REAL underlying problem — not a symptom}
- **Discussion Notes:** {Key points from IDS discussion}
- **Resolution:** {What was decided}
- **To-Do:** {WHO does WHAT by WHEN}
  - **Owner:** @{agent-id}
  - **Deadline:** {YYYY-MM-DD}
  - **Completed:** [ ]
- **Related Rock:** {ROCK-{dept}-XXX or "None"}
- **Related KPI:** {KPI-{dept}-XXXX or "None"}

<!-- Add more issues as needed. Copy the Issue Detail block above. -->

### Resolved Issues (This Quarter)

| ID | Title | Resolved Date | Resolution |
|----|-------|---------------|------------|
| | | | |

---

## L10 Meeting Log

<!-- Weekly L10 standup outputs. Latest first. -->

### L10 — {YYYY-MM-DD}

**Attendees:** @{agent-1}, @{agent-2}, @{agent-3}

**Scorecard Review:**
- GREEN: {KPI IDs on track}
- YELLOW: {KPI IDs at risk}
- RED: {KPI IDs off track → dropped to Issues}

**Rocks Review:**
- On Track: {Rock IDs}
- Off Track: {Rock IDs → dropped to Issues}

**To-Dos from this Meeting:**

| Action | Owner | Deadline | From Issue |
|--------|-------|----------|------------|
| {action item} | @{agent-id} | {YYYY-MM-DD} | {ISSUE-ID or "—"} |

**Issues Discussed (IDS):** {Issue IDs}
**New Issues Created:** {Issue IDs or "None"}
**Meeting Rating:** {1-10}/10

---

## History

<!-- Health score history for trend analysis. Latest first. -->

| Date | Health | Rocks | Metrics | Issues | Trend |
|------|--------|-------|---------|--------|-------|
| {YYYY-MM-DD} | {X.XX} | {X.X} | {X.X} | {X.X} | {direction} |

---

<!--
COMPLETION CHECKLIST (remove when done):
[ ] All {placeholders} replaced with actual values
[ ] Department ID and Name match department-definitions.md
[ ] Owner agent is valid (director or designated lead)
[ ] Rocks: 3-7 per quarter, each with ONE owner
[ ] Rocks: All measurable_targets are SMART format
[ ] Weekly Metrics: 3-15 defined with thresholds
[ ] Monthly Metrics: 2-10 defined with thresholds
[ ] All KPI owners are valid agent IDs from this department
[ ] All data_sources are defined for each metric
[ ] Health Score formula and thresholds match schema
[ ] Issues section uses IDS format (Identify, Discuss, Solve)
[ ] Validated against kpi-scorecard-schema.yaml
[ ] Reviewed via kpi-alignment-checklist.md
-->

*{Department Name} KPI Scorecard — Ignite OS*
*Schema: kpi-scorecard-schema.yaml | Review: {Day} | Owner: @{agent-id}*
