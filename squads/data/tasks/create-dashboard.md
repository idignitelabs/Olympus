# Task: Create Executive Dashboard

**Task ID:** create-dashboard
**Version:** 1.0
**Purpose:** Design an action-oriented executive dashboard by identifying the right stakeholders, selecting metrics that pass the So What test, and defining a visualization layout with update cadence
**Specialist:** @avinash-kaushik
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `dashboard_audience` | string | Yes | Who will use this dashboard | "CEO and Board of Directors", "Head of Growth and CMO" |
| `business_context` | string | Yes | What decisions this dashboard should support | "Monthly business review: are we on track to hit ARR goals?" |
| `reporting_period` | enum | Yes | How often the dashboard is reviewed | daily, weekly, monthly, quarterly |
| `proposed_kpis` | list | No | Initial list of metrics the team wants to include | ["MRR", "Churn rate", "CAC", "NPS", "DAU"] |
| `data_sources` | list | No | Where the data comes from | ["Stripe", "Mixpanel", "HubSpot", "Google Analytics"] |
| `dashboard_tool` | string | No | Tool where the dashboard will be built | "Looker Studio", "Metabase", "PowerBI", "Notion" |
| `current_dashboard` | string | No | Link or description of existing dashboard to improve | "Google Sheet updated manually every Monday" |

---

## Steps

### Step 1: Stakeholder Identification
**Action:** Identify the primary audience for the dashboard and understand their decision-making context. Different stakeholders need fundamentally different dashboards.
```
Stakeholder Profiles:

  CEO / Board:
    - Question: "Are we growing? Are we healthy? Are we on track?"
    - Needs: 3–5 north star metrics, trend direction, exceptions only
    - Time available: 5 minutes
    - Action: Approve/adjust strategy, allocate resources

  Head of Growth / CMO:
    - Question: "What is working? Where should I shift budget?"
    - Needs: Channel performance, conversion funnel, experiment results
    - Time available: 30 minutes
    - Action: Reallocate budget, kill underperformers, double down on winners

  Head of Product:
    - Question: "Are users getting value? Where are they dropping off?"
    - Needs: Activation rate, feature adoption, retention cohorts, NPS
    - Time available: 30–60 minutes
    - Action: Reprioritize roadmap, fix onboarding, invest in retention

  CS / Success Team:
    - Question: "Which accounts need my attention today?"
    - Needs: Health scores, churn risk flags, renewal dates, usage signals
    - Time available: 15 minutes (operational)
    - Action: Intervene with at-risk accounts, pursue expansion
```
**Elicit:** Ask user to confirm primary audience and their core decision question. If multiple audiences, recommend separate dashboard views.
**Output:** Stakeholder profile: audience, core question, time budget, and required action.

### Step 2: KPI Selection
**Action:** Start from the stakeholder's core decision question and work backward to identify the minimum set of KPIs that directly support that decision.
```
KPI Selection Principles (Kaushik):
  - Fewer is better: 5–7 KPIs per audience maximum
  - Each KPI must link to a business objective (use DMMM if available)
  - Every KPI must have an owner (who is responsible for moving it?)
  - Every KPI must have a target (otherwise it cannot be evaluated)
  - KPIs are NOT operational metrics — they are strategic indicators

KPI Candidate Evaluation:
  For each proposed metric, ask:
    1. Which business objective does this serve?
    2. Who owns improving this metric?
    3. What is the current value and the target?
    4. If this number moves, what decision changes?
    5. Can it be calculated from available data?
```
**Elicit:** Present proposed_kpis list. Apply the 5 evaluation questions to each. Remove or reclassify metrics that fail.
**Output:** Approved KPI list with: metric name, definition, owner, current value, target, and data source.

### Step 3: So What Test Per Metric
**Action:** Apply Avinash Kaushik's "So What?" test to every KPI. Any metric that fails must be removed or redesigned before it appears in the dashboard.
```
The So What Test (applied per metric):

  Q1: "Does this change a decision?"
      → If this metric went up 20% or down 20%, would any stakeholder
        make a different decision as a result?
      → If no: the metric is decorative. Remove it.

  Q2: "Is the action clear?"
      → When this metric is RED (below target), is it immediately obvious
        who does what next? Can you name the specific action?
      → If not: the metric needs an action protocol or should be removed.

  Q3: "Does the stakeholder know the next step?"
      → After seeing this dashboard, does the audience know what to do?
        The dashboard should end with direction, not just data.
      → If not: add a recommended actions section or redesign the view.

Validation Table (create per metric):
  | Metric | Q1 Pass? | Q2 Pass? | Q3 Pass? | Decision |
  |--------|----------|----------|----------|----------|
  | MRR    | Yes      | Yes      | Yes      | Keep     |
  | Page Views | No  | No       | No       | Remove   |
```
**Output:** So What validation table with pass/fail per question per metric. Final approved metric list.
Full checklist: `checklists/so-what-validation.md`

### Step 4: Visualization Design
**Action:** Design the dashboard layout, selecting the appropriate visualization type for each metric based on the decision it supports.
```
Visualization Principles:

  Show trend, not just snapshot:
    - Every KPI must show current value + trend (vs. last period)
    - Use arrows, sparklines, or trend charts — never isolated numbers

  Traffic light status:
    - Green: at or above target
    - Yellow: within 10% of target (watch zone)
    - Red: more than 10% below target (action required)
    - Status must be visible in 3 seconds without reading text

  Chart type selection:
    - Trend over time:     Line chart
    - Part of whole:       Donut or stacked bar (max 5 segments)
    - Comparison:          Bar chart (horizontal for many items)
    - Funnel:              Funnel visualization (not pie)
    - Geographic:          Map (only if geography is a decision variable)
    - Single number:       KPI tile with trend arrow + sparkline
    - Correlation:         Scatter plot (advanced audiences only)

  Layout structure (recommended):
    Section 1: Executive Summary (3–5 tiles, top of page)
      → North Star metric, Revenue, Health Signal
    Section 2: Performance by Channel/Segment
      → Breakdown of top metrics by relevant dimension
    Section 3: Trend Analysis
      → Last 12 months or relevant period
    Section 4: Action Items / Alerts
      → What needs attention this period? Red metrics only.
```
**Elicit:** Ask user to confirm sections and layout preferences. Validate against dashboard_tool constraints.
**Output:** Dashboard layout wireframe (described in text or structured format). Visualization type assigned to each metric.

### Step 5: Action-Oriented Layout
**Action:** Ensure the dashboard ends with a clear "So What?" section that guides the audience to the next action, not just the next metric.
```
Action-Oriented Elements:

  1. Insight Box (per dashboard section):
     "This week: CAC increased 18% while LTV held flat.
      CAC:LTV ratio moved from 1:4.2 to 1:3.5.
      Action: Review Google Ads spend — this channel's CPA rose 35%."

  2. Metrics in Danger (red zone summary):
     "3 metrics are below target this period: [list with owners]"

  3. Wins to Replicate:
     "Retention improved 4pp. Email re-engagement campaign drove recovery."

  4. Decision Prompt:
     "Based on this dashboard, the top decision for [stakeholder] this week is:
      [Specific, actionable recommendation]"

Every dashboard must have at least one action-oriented element per review section.
```
**Output:** Action-oriented copy for each dashboard section. Decision prompt drafted for primary audience.

### Step 6: Update Cadence & Data Freshness
**Action:** Define how and when the dashboard is updated, and set data freshness expectations per metric.
```
Update Cadence by Dashboard Type:

  Daily operational:
    Refresh: Automated, every 24 hours (or real-time if platform supports)
    Review meeting: Weekly standup / async async check
    Owner: Operations or Data Engineering team

  Weekly tactical:
    Refresh: Every Monday morning, auto-triggered
    Review meeting: Weekly leadership sync (< 30 min)
    Owner: Marketing or Product lead

  Monthly strategic:
    Refresh: 1st business day of month
    Review meeting: Monthly business review (MBR)
    Owner: CEO or Head of Growth

Data Freshness SLA per metric:
  | Metric       | Source       | Freshness  | Acceptable Lag |
  |--------------|--------------|------------|----------------|
  | MRR          | Stripe       | Daily      | < 24 hours     |
  | DAU          | Mixpanel     | Real-time  | < 1 hour       |
  | NPS          | Typeform     | Weekly     | < 7 days       |
  | CAC          | HubSpot+Ads  | Monthly    | < 3 days       |
```
**Output:** Update cadence configuration + Data freshness SLA table per metric.

---

## Veto Conditions

- **VETO:** Dashboard has more than 10 KPIs for executive audience → "Too many metrics dilute focus. Executives need 5–7 maximum. Reduce before proceeding."
- **VETO:** Any metric fails So What test and is kept → "Never report data for data's sake. All metrics must drive decisions. Remove failing metrics."
- **VETO:** No target defined for any KPI → "A metric without a target is noise. Define targets for all KPIs or replace with ratio/trend that has inherent direction."
- **VETO:** Dashboard has no action-oriented element → "Data without direction is decoration. Add at least one insight or decision prompt per dashboard section."

---

## Output Format

Reference: `templates/dashboard-brief-tmpl.md`
Full output: Stakeholder profile + KPI list + So What validation table + Layout design + Update cadence.

---

## Quality Criteria

- [ ] Primary audience identified with core decision question
- [ ] Maximum 7 KPIs approved for executive audience view
- [ ] Each KPI has: definition, owner, current value, and target
- [ ] So What test passed for every metric in the dashboard
- [ ] Metrics that failed So What test removed or redesigned
- [ ] Visualization type defined for each metric
- [ ] Dashboard shows trend (not just snapshot) for all KPIs
- [ ] Traffic light status applied (Green / Yellow / Red)
- [ ] At least one action-oriented element per dashboard section
- [ ] Update cadence and data freshness SLA documented per metric
- [ ] Dashboard brief completed using `templates/dashboard-brief-tmpl.md`

---

*Task Version: 1.0 — create-dashboard*
