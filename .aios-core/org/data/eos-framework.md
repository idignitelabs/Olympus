# EOS Framework Reference

> **Version:** 1.0.0
> **Source:** EOS (Entrepreneurial Operating System) by Gino Wickman — "Traction"
> **Purpose:** Reference document for organizational agents implementing EOS methodology
> **Used By:** KPI scorecards, department standups, issue resolution, quarterly planning

---

## 1. Overview

EOS (Entrepreneurial Operating System) is a practical methodology for running organizations with clarity, accountability, and traction. Ignite OS adopts its core tools adapted for AI-agent-driven departments.

### The 6 Key Components of EOS

```
1. VISION     — Where are we going? (shared by all)
2. PEOPLE     — Right people in right seats
3. DATA       — Metrics and scorecard
4. ISSUES     — Identify, Discuss, Solve
5. PROCESS    — Core processes documented
6. TRACTION   — Rocks + Meeting Pulse
```

---

## 2. Vision: V/TO (Vision/Traction Organizer)

The V/TO aligns the entire organization. Each department must connect its KPIs to the V/TO.

```yaml
vto:
  core_values:
    description: "3-7 fundamental values that define the culture"
    example:
      - "Quality over speed"
      - "Data-driven decisions"
      - "Transparency in all communications"

  core_focus:
    purpose: "Why we exist (beyond money)"
    niche: "What we do best, for whom"

  ten_year_target:
    description: "Big, hairy, audacious goal"
    example: "Become the #1 AI-driven management platform in LATAM"

  three_year_picture:
    revenue: "Target revenue"
    profit: "Target profit margin"
    measurables: "Key metrics at 3-year mark"

  one_year_plan:
    revenue: "This year's target"
    profit: "This year's margin"
    rocks: "3-7 most important goals for the year"

  quarterly_rocks:
    description: "3-7 specific, measurable goals for this quarter"
    format: "SMART: Specific, Measurable, Achievable, Relevant, Time-bound"
```

---

## 3. Rocks (90-Day Priorities)

Rocks are the 3-7 most important things that MUST get done this quarter. They create focus and accountability.

### Rock Definition Format

```yaml
rock:
  id: "ROCK-{dept}-{number}"
  title: "Clear, specific title"
  owner: "Single person/agent responsible"
  department: "Department ID"
  quarter: "Q1/Q2/Q3/Q4 YYYY"
  due_date: "YYYY-MM-DD"

  description: "What exactly needs to be accomplished"

  measurable_target: "How we know it's done"
  # Examples:
  #   - "Reduce churn from 8% to 5%"
  #   - "Launch 3 new product features"
  #   - "Hire 2 senior developers"

  status: "on_track | off_track | completed | dropped"

  milestones:
    - week: 1-4
      target: "First milestone"
    - week: 5-8
      target: "Second milestone"
    - week: 9-13
      target: "Final milestone / completion"

  dependencies:
    - "Other rocks or resources needed"

  review_cadence: "weekly"  # Reviewed in L10 meetings
```

### Rock Rules

1. **3-7 per department per quarter** — fewer is better
2. **Single owner** — one person/agent is accountable (not a team)
3. **SMART format** — must be measurable
4. **90-day horizon** — if it takes longer, break it down
5. **Reviewed weekly** — status updated in L10 meetings

---

## 4. Scorecard (Weekly Metrics)

The Scorecard tracks 5-15 weekly metrics that give a pulse of the department. It answers: "Did we have a good week?"

### Scorecard Format

```yaml
scorecard:
  department: "Department ID"
  period: "week | month"
  review_day: "Monday"  # When the scorecard is reviewed

  metrics:
    - id: "KPI-{dept}-{number}"
      name: "Metric name"
      owner: "Who is responsible"
      type: "count | percentage | currency | ratio | boolean"
      frequency: "weekly | monthly"
      target: "Goal value"
      direction: "higher_is_better | lower_is_better | target_range"

      thresholds:
        green: ">= target"
        yellow: ">= 80% of target"
        red: "< 80% of target"

      trailing_weeks: 13  # Show last 13 weeks for trend
      data_source: "Where the number comes from"

  # Example metrics:
  # - Revenue this week: R$ target
  # - New leads: count target
  # - Customer satisfaction: NPS target
  # - Tasks completed: count target
  # - Bug count: count (lower is better)
```

### Scorecard Rules

1. **5-15 metrics per department** — enough to see the full picture
2. **Activity-based, not result-based** — track inputs, not just outputs
3. **Weekly review** — stale metrics are useless
4. **Trailing 13 weeks** — shows quarterly trend
5. **Single owner per metric** — accountability is personal

---

## 5. L10 Meeting (Level 10 Meeting)

The L10 is a 90-minute weekly meeting that keeps departments on track. It follows a strict agenda.

### L10 Agenda

```yaml
l10_meeting:
  duration: 90  # minutes
  cadence: weekly
  day: "Monday"  # Or chosen day
  required: "All department agents"

  agenda:
    - segment: "Segue"
      duration: 5
      purpose: "Good news, personal and professional"

    - segment: "Scorecard Review"
      duration: 5
      purpose: "Review weekly metrics — is each on/off track?"
      action: "Any off-track metric drops to Issues List"

    - segment: "Rock Review"
      duration: 5
      purpose: "Review each Rock — on track or off track?"
      action: "Any off-track Rock drops to Issues List"

    - segment: "Customer/Employee Headlines"
      duration: 5
      purpose: "Quick updates on important news"
      action: "New issues drop to Issues List"

    - segment: "To-Do Review"
      duration: 5
      purpose: "Review last week's to-dos — done or not done?"
      action: "Not-done to-dos carry over or drop to Issues"

    - segment: "IDS (Identify, Discuss, Solve)"
      duration: 60
      purpose: "Solve the most important issues"
      action: "Prioritize issues, IDS the top 3-5"

    - segment: "Conclude"
      duration: 5
      purpose: "Recap to-dos, rate meeting 1-10, closing"
      action: "Distribute to-do list"
```

### L10 Outputs

```yaml
l10_outputs:
  - to_do_list: "Action items with owner and deadline (7 days)"
  - issues_resolved: "Issues that were IDSed and solved"
  - issues_remaining: "Issues for next week"
  - scorecard_updates: "Any metric adjustments"
  - rock_status: "Updated on/off track for each Rock"
```

---

## 6. IDS (Identify, Discuss, Solve)

IDS is the problem-solving framework used in L10 meetings. It prevents circular discussions.

### IDS Process

```yaml
ids:
  step_1_identify:
    action: "State the REAL issue clearly in one sentence"
    rule: "Dig to the root cause. The stated issue is often a symptom."
    question: "What is the REAL issue here?"
    output: "One clear issue statement"

  step_2_discuss:
    action: "Everyone shares their perspective"
    rules:
      - "No tangents — stay on THIS issue"
      - "No repeating — say it once"
      - "No politics — be direct"
      - "Time-boxed: 10-15 minutes max"
    question: "What do we think about this?"
    output: "Shared understanding of the issue"

  step_3_solve:
    action: "Agree on a solution and create a to-do"
    rules:
      - "Solution must be actionable"
      - "Single owner assigned"
      - "Deadline set (usually 7 days)"
      - "If can't solve in 15 min, it becomes a Rock"
    output: "To-do item: WHO does WHAT by WHEN"
```

### Issue Tracking Format

```yaml
issue:
  id: "ISSUE-{dept}-{number}"
  title: "Clear description of the issue"
  raised_by: "Agent/person who identified it"
  raised_date: "YYYY-MM-DD"
  department: "Department ID"
  priority: "1 | 2 | 3"  # 1 = most important

  status: "open | discussing | resolved | escalated"

  root_cause: "The REAL underlying problem"
  resolution: "What was decided"
  to_do: "Action item from resolution"
  owner: "Who is responsible for the to-do"
  deadline: "YYYY-MM-DD"
```

---

## 7. Process Documentation

EOS requires documenting the 6-10 core processes of the organization. Each process has a simplified SOP.

### Process Documentation Format

```yaml
process:
  id: "PROC-{dept}-{number}"
  name: "Process name"
  department: "Owner department"
  purpose: "Why this process exists"
  owner: "Process owner"

  trigger: "What starts this process"
  output: "What this process produces"

  steps:
    - step: 1
      action: "What happens"
      responsible: "Who does it"
      tools: "What tools are used"
      time: "How long it takes"

  quality_check: "How we know the process was done right"
  exceptions: "What to do when the process doesn't apply"
  review_cadence: "How often this SOP is reviewed"
```

---

## 8. People: Right People, Right Seats

EOS uses the "GWC" test to ensure people (or agents) are in the right roles.

### GWC Test

```yaml
gwc:
  get_it:
    question: "Does this agent truly understand the role?"
    validation: "Agent persona matches department needs"

  want_it:
    question: "Does this agent genuinely want to do this work?"
    validation: "Agent's core_principles align with department mission"

  capacity:
    question: "Does this agent have the ability to do it well?"
    validation: "Agent passes quality gate L0-L9 with score >= 7.0"
```

### Accountability Chart

```yaml
accountability_chart:
  purpose: "Who owns what — no shared accountability"
  rule: "Every function has exactly ONE owner"

  format:
    role: "Role name"
    owner: "Agent ID"
    accountabilities:
      - "Specific responsibility 1"
      - "Specific responsibility 2"
      - "Specific responsibility 3 (max 5)"
```

---

## 9. Meeting Pulse

EOS defines a rhythm of meetings that keep the organization healthy.

```yaml
meeting_pulse:
  daily:
    name: "Daily Huddle"
    duration: 15
    purpose: "Quick sync — priorities, stuck, updates"
    applicable: "Large departments (5+ agents)"

  weekly:
    name: "L10 Meeting"
    duration: 90
    purpose: "Scorecard, Rocks, IDS"
    applicable: "All departments"

  quarterly:
    name: "Quarterly Planning"
    duration: "1 day"
    purpose: "Review Rocks, set new Rocks, update V/TO"
    applicable: "All departments + cross-department"

  annual:
    name: "Annual Planning"
    duration: "2 days"
    purpose: "Review year, set 1-year plan, 3-year picture"
    applicable: "Organization-wide"
```

---

## 10. Applying EOS to AI Agents

### Adaptations for Ignite OS

| EOS Concept | Human Organization | Ignite OS Adaptation |
|------------|-------------------|---------------------|
| Rocks | Personal quarterly goals | Agent task priorities for the quarter |
| Scorecard | Weekly team metrics | Automated KPI tracking per department |
| L10 Meeting | 90-min weekly meeting | *standup command generating scorecard + issues report |
| IDS | Group problem solving | Structured issue resolution with @org-master routing |
| Accountability Chart | Org chart with roles | `department-definitions.md` + agent config |
| Core Processes | 6-10 documented SOPs | `processes/` directory per department |
| GWC Test | Hiring/role fit | Agent quality gate L7-L9 |

---

## References

- Wickman, Gino. "Traction: Get a Grip on Your Business." (2012)
- Wickman, Gino. "Rocket Fuel." (2015)
- EOS Worldwide: https://www.eosworldwide.com/
- EOS Toolbox: V/TO, Scorecard, L10 Agenda, IDS, Rocks, Accountability Chart

---

*EOS Framework Reference v1.0.0 — Adapted for Ignite OS*
