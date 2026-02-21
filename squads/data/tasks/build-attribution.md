# Task: Build Attribution Model

**Task ID:** build-attribution
**Version:** 1.0
**Purpose:** Map customer touchpoints, select the appropriate attribution model, implement the DMMM framework, and validate all metrics with the So What test
**Specialist:** @avinash-kaushik
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `business_goal` | string | Yes | The business outcome attribution should explain | "Understand which channels drive qualified leads that convert to paid" |
| `channels` | list | Yes | Marketing channels to include in the model | ["Google Ads", "Instagram", "Email", "SEO", "Referral", "Webinars"] |
| `conversion_event` | string | Yes | The final conversion event to attribute | "Paid subscription signup", "Demo booked", "Purchase" |
| `data_sources` | list | Yes | Where channel data lives | ["Google Analytics 4", "Salesforce CRM", "HubSpot"] |
| `attribution_window` | string | No | Lookback window for touchpoints | "30 days", "90 days", "full customer journey" |
| `model_preference` | enum | No | Preferred starting model (overridden if data-driven is feasible) | last-click, first-click, linear, time-decay, data-driven |
| `budget_allocation` | string | No | Current channel budget distribution | "60% paid, 30% content, 10% events" |

---

## Steps

### Step 1: Touchpoint Mapping
**Action:** Map the complete customer journey from first awareness to conversion. Identify all digital and offline touchpoints a customer may encounter before converting.
```
Touchpoint Categories:

  Paid Channels:
    - Search ads (Google, Bing)
    - Social ads (Meta, LinkedIn, Instagram, TikTok)
    - Display and programmatic
    - Sponsored content / influencer

  Organic Channels:
    - SEO / organic search
    - Social organic (LinkedIn posts, Instagram, YouTube)
    - Email marketing (newsletters, drip sequences)
    - Referral / word of mouth

  Owned Channels:
    - Direct (brand recall)
    - Webinars and live events
    - Podcast appearances
    - Community (Discord, Circle, Slack)

  Offline Channels (if applicable):
    - In-person events, conferences
    - Outbound sales calls
    - Physical direct mail

Touchpoint Data Requirements per channel:
  - Impression / reach data
  - Click / visit data
  - Time and date of interaction
  - User identifier (anonymous ID, email, CRM ID)
  - Source / medium / campaign tags (UTM parameters)
```
**Elicit:** Ask user to list all active channels. Identify which have UTM tracking and which are unmeasured.
**Output:** Complete touchpoint map with: channel, category, tracking status (full / partial / none), data source.

### Step 2: Model Selection
**Action:** Evaluate attribution model options and select the most appropriate based on data availability, customer journey complexity, and business question.
```
Attribution Models — Comparison:

  Last-Click:
    - Logic: 100% credit to the last touchpoint before conversion
    - Pro: Simple, easy to implement
    - Con: Ignores all awareness and nurturing touchpoints
    - Use when: Short sales cycles, single-touchpoint journeys

  First-Click:
    - Logic: 100% credit to the first touchpoint
    - Pro: Highlights acquisition channels
    - Con: Ignores nurturing and closing channels
    - Use when: Brand awareness campaigns, top-of-funnel analysis

  Linear:
    - Logic: Equal credit distributed across all touchpoints
    - Pro: Fair representation of the journey
    - Con: Does not distinguish high-impact from low-impact touches
    - Use when: Long sales cycles with multiple meaningful touchpoints

  Time-Decay:
    - Logic: More credit to touchpoints closer to conversion
    - Pro: Reflects recency and closing power
    - Con: Undervalues early awareness work
    - Use when: Short sales cycles, direct-response marketing

  Data-Driven (algorithmic):
    - Logic: Machine learning assigns credit based on actual conversion patterns
    - Pro: Most accurate when data is sufficient
    - Con: Requires large conversion volume (typically >1,000 conversions)
    - Use when: High-volume, data-rich environments

  RECOMMENDATION (Kaushik principle):
    Use multi-model comparison as default:
    Run Last-Click + Linear + Time-Decay simultaneously.
    Where models agree → high confidence channels.
    Where models disagree → investigate the discrepancy.
```
**Elicit:** Present model options with tradeoffs. Ask user to confirm preferred starting model or accept the multi-model recommendation.
**Output:** Model selection with justification. Multi-model comparison table if applicable.

### Step 3: DMMM Framework Application
**Action:** Apply the Digital Marketing & Measurement Model (DMMM) framework to structure the entire attribution effort around business goals, not data availability.
```
DMMM — Five-Step Framework:

  Step 1: Business Objectives
    "What business outcome must marketing achieve?"
    → Define 1–3 macro business objectives (quantified)
    Example: "Grow MRR by 40% in 12 months through digital acquisition"

  Step 2: Goals
    "What specific digital marketing goals serve these objectives?"
    → Translate each objective into 2–3 measurable digital goals
    Example: "Increase qualified demo requests from 50/month to 85/month"

  Step 3: KPIs
    "What metrics tell us if we're achieving each goal?"
    → Assign 1–2 KPIs per goal with targets
    Example: Demo request rate, Cost per qualified demo

  Step 4: Targets
    "What is the specific number we aim to hit?"
    → Quantify every KPI with a time-bound target
    Example: "CPL < R$350, Demo-to-Paid conversion > 22% by Q2 2026"

  Step 5: Segments
    "Which audience segments are we measuring separately?"
    → Define segments by channel, geography, cohort, or product line
    Example: "Measure separately: SMB vs. Mid-Market acquisition"
```
**Output:** Completed DMMM document: objectives → goals → KPIs → targets → segments.

### Step 4: Implementation
**Action:** Create the technical implementation plan to collect, join, and report attribution data.
```
Implementation Checklist:

  Tracking Setup:
  - [ ] UTM parameter convention defined and documented
    Standard: utm_source | utm_medium | utm_campaign | utm_content | utm_term
  - [ ] UTM applied consistently to all paid and email links
  - [ ] GA4 (or equivalent) collecting all sessions with source data
  - [ ] CRM receiving lead source from web analytics (server-side or form hidden field)
  - [ ] Cross-device tracking considered (user ID linking if possible)

  Data Integration:
  - [ ] Channel cost data imported per platform
  - [ ] Revenue/conversion data from CRM joined with session data
  - [ ] Attribution window configured in analytics platform
  - [ ] Customer journey data available (multi-touch session history)

  Reporting Layer:
  - [ ] Attribution report view created in analytics tool
  - [ ] ROAS (Return on Ad Spend) calculated per channel
  - [ ] CPA (Cost per Acquisition) calculated per channel
  - [ ] Multi-model comparison report configured
```
**Output:** Implementation checklist with status (done / in progress / not started) and owner for each item.

### Step 5: So What Validation
**Action:** Apply Avinash Kaushik's "So What?" test to every metric in the attribution model. If a metric cannot answer the So What, it must be removed or reframed.
```
The So What Test (three questions):

  Q1: "Does this change a decision?"
      → If the attribution data showed channel X is 30% less efficient than believed,
        would we move budget? If not, the metric is decorative.

  Q2: "Is the action clear?"
      → Who does what, specifically, if this metric moves up or down?
        No clear action = no useful metric.

  Q3: "Does the stakeholder know the next step?"
      → After seeing this report, does the CMO or CEO know what to do next?
        If yes, the metric passes. If not, redesign the metric.

Apply to ALL metrics in the attribution model.
Document pass/fail per metric.
Remove or reframe failing metrics before finalizing the report.
```
**Output:** So What validation table: metric, Q1 answer, Q2 answer, Q3 answer, pass/fail, action taken.
Full checklist: `checklists/so-what-validation.md`

---

## Veto Conditions

- **VETO:** No UTM tracking on any paid channels → "Attribution is impossible without source tracking. Implement UTM parameters on all paid links before building the model."
- **VETO:** Business objective is undefined → "Cannot build a DMMM without a business objective. Attribution must serve a business goal, not just report data."
- **VETO:** Fewer than 100 conversions in the attribution window → "Insufficient conversion volume for meaningful attribution. Either extend the window or use a simpler heuristic model."
- **VETO:** Any metric fails the So What test AND is kept in the report → "All metrics must pass the So What test. Remove or reframe failing metrics. Never report data for data's sake."

---

## Output Format

Reference: Templates are derived from `templates/dashboard-brief-tmpl.md` for the reporting section.
Full output: Touchpoint Map + Model Selection + DMMM Document + Implementation Checklist + So What Validation Table.

---

## Quality Criteria

- [ ] All active marketing channels mapped with tracking status
- [ ] Attribution model selected with documented rationale
- [ ] Multi-model comparison configured (Last-Click + Linear + Time-Decay minimum)
- [ ] DMMM document completed: objectives, goals, KPIs, targets, segments
- [ ] UTM convention documented and applied to all channels
- [ ] CRM and web analytics data join confirmed
- [ ] So What test applied to every metric in the report
- [ ] No metric kept in report after failing So What test
- [ ] Implementation checklist complete with owners and statuses
- [ ] Data quality gate checklist passed (`checklists/data-quality-gate.md`)

---

*Task Version: 1.0 — build-attribution*
