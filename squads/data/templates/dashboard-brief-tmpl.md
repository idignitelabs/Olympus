# Dashboard Design Brief

**Brief ID:** DASH-[YYYY-MM-DD]
**Prepared By:** @avinash-kaushik / Data Intelligence Squad
**Date:** [YYYY-MM-DD]
**Dashboard Name:** [Dashboard Name]
**Version:** 1.0
**Status:** [ ] Draft / [ ] Under Review / [ ] Approved / [ ] Live

---

## 1. Overview

### 1.1 Purpose

> [1–2 sentences describing the single most important decision this dashboard is designed to support.]

**Business Question:** "[The core question this dashboard answers in one sentence]"

**Example:** "Are we growing faster than our cost structure, and which acquisition channels are driving the highest-quality customers?"

### 1.2 Primary Audience

| Audience | Role | Usage Pattern | Time Budget |
|----------|------|---------------|-------------|
| [Name / Title] | [Decision maker / Operator] | [Daily / Weekly / Monthly review] | [5 min / 30 min] |
| [Name / Title] | | | |

**Primary Decision Maker:** [Name and title of the person who acts on this dashboard most frequently]

---

## 2. KPIs

### 2.1 Approved KPI List

> All KPIs have passed the So What test. See Section 4 for validation details.

| # | Metric Name | Definition | Owner | Current Value | Target | Data Source | Update Freq |
|---|-------------|------------|-------|---------------|--------|-------------|-------------|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | (max 7 for exec) | | | | | | |

### 2.2 Metrics Removed (Failed So What)

> These metrics were proposed but removed because they failed the So What test.

| Metric | Reason Removed |
|--------|----------------|
| [Page Views] | [No clear action. Traffic without conversion context is decorative.] |
| [Social Followers] | [No decision changes based on follower count. Vanity metric.] |
| [Add others] | |

---

## 3. Data Sources

| Data Source | Metrics Served | Connection Method | Refresh Rate | Owner |
|-------------|---------------|------------------|-------------|-------|
| [Stripe] | [MRR, ARR, Churn Revenue] | [API / Connector] | [Daily] | [Finance] |
| [Mixpanel] | [DAU, Feature Adoption] | [API] | [Real-time] | [Product] |
| [HubSpot] | [Leads, CAC, Pipeline] | [Native connector] | [Daily] | [Marketing] |
| [Google Ads] | [Ad Spend, CPC, Impressions] | [API] | [Daily] | [Marketing] |
| [Typeform / Delighted] | [NPS, CSAT] | [Webhook] | [On submission] | [CS] |
| [Add sources] | | | | |

**Data Freshness SLA:**

| Metric | Source | Acceptable Lag | Alert if stale after |
|--------|--------|----------------|---------------------|
| MRR | Stripe | < 24 hours | 48 hours |
| DAU | Mixpanel | < 1 hour | 4 hours |
| NPS | Survey tool | < 7 days | 14 days |
| CAC | HubSpot + Ads | < 3 days | 7 days |
| [Add metrics] | | | |

---

## 4. So What Validation

> Every metric must answer all three questions. Metrics that fail are removed (see 2.2).

| Metric | Q1: Changes a decision? | Q2: Action is clear? | Q3: Next step known? | Pass/Fail |
|--------|------------------------|---------------------|---------------------|-----------|
| [MRR] | Yes — if off-track, we adjust sales targets | Yes — AE team accelerates pipeline | Yes — CEO adjusts hiring plan | PASS |
| [Churn Rate] | Yes — if > 5%, CS team activates at-risk playbook | Yes — CS Manager reviews Red accounts | Yes — CS launches intervention playbooks | PASS |
| [CAC] | Yes — if CAC rises, marketing reallocates budget | Yes — Pause underperforming channels | Yes — CMO shifts spend to best-ROAS channels | PASS |
| [Add all metrics] | | | | |

Full checklist: `checklists/so-what-validation.md`

---

## 5. Dashboard Layout

### 5.1 Section Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  SECTION 1: EXECUTIVE SUMMARY (top of page)                     │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │ Metric 1│ │ Metric 2│ │ Metric 3│ │ Metric 4│ │ Metric 5│  │
│  │ [VALUE] │ │ [VALUE] │ │ [VALUE] │ │ [VALUE] │ │ [VALUE] │  │
│  │ ▲ +X%   │ │ ▼ -X%  │ │ ▲ +X%  │ │ → 0%   │ │ ▲ +X%  │  │
│  │  GREEN  │ │  RED   │ │  GREEN │ │ YELLOW │ │  GREEN │  │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
├─────────────────────────────────────────────────────────────────┤
│  SECTION 2: PERFORMANCE BY CHANNEL / SEGMENT                    │
│  ┌───────────────────────────┐  ┌───────────────────────────┐   │
│  │ [Bar chart: by channel]   │  │ [Table: by segment]       │   │
│  └───────────────────────────┘  └───────────────────────────┘   │
├─────────────────────────────────────────────────────────────────┤
│  SECTION 3: TRENDS (last 12 months)                             │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ [Line chart: primary KPI over time]                     │    │
│  └─────────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────────┤
│  SECTION 4: ACTION ITEMS & ALERTS                               │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Metrics in RED:  [list]                                 │    │
│  │ Insight:         [what it means]                        │    │
│  │ Decision:        [what to do next]                      │    │
│  └─────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2 Section Details

#### Section 1: Executive Summary

| Position | Metric | Visualization | Traffic Light Logic |
|----------|--------|---------------|---------------------|
| 1 (leftmost) | [e.g., MRR] | KPI tile + sparkline | Green ≥ target, Yellow within 10%, Red > 10% below |
| 2 | | KPI tile + trend arrow | |
| 3 | | KPI tile + trend arrow | |
| 4 | | KPI tile + trend arrow | |
| 5 | | KPI tile + sparkline | |

#### Section 2: Performance Breakdown

| Subsection | Breakdown Dimension | Chart Type | Metrics Shown |
|------------|---------------------|------------|---------------|
| 2A | [By channel] | Horizontal bar | [Revenue, CAC, ROAS] |
| 2B | [By customer segment] | Grouped bar | [MRR by tier] |
| 2C (optional) | [By geography] | Map | [Revenue by region] |

#### Section 3: Trend Analysis

| Chart | Metrics | Period | Chart Type |
|-------|---------|--------|------------|
| Growth Trend | [MRR + New MRR] | Last 12 months | Line chart |
| Retention Trend | [Churn rate + Net MRR Churn] | Last 12 months | Line chart |
| [Add others] | | | |

#### Section 4: Action Items

**Format:**
```
Insight: [What the data shows in one sentence]
So What: [Why it matters]
Action: [Who does what by when]
```

---

## 6. Visualization Standards

| Element | Standard |
|---------|----------|
| Status colors | Green: #22C55E / Yellow: #EAB308 / Red: #EF4444 |
| Trend up (positive) | Green arrow ▲ |
| Trend down (negative) | Red arrow ▼ |
| Trend neutral | Gray arrow → |
| Font for KPI numbers | Bold, 24–32px minimum |
| Chart title format | "Metric Name (vs. [period/target])" |
| Decimal places | 0 for large numbers, 1 for percentages, 2 for currency |
| Large number format | 1,234,567 or 1.2M |
| Currency format | R$ 1.2M / $1.2M |

---

## 7. Update Cadence

| Dashboard Type | Refresh Schedule | Review Meeting | Owner |
|---------------|-----------------|----------------|-------|
| [Daily operational] | Every 24h, automated | Weekly standup | [Owner] |
| [Weekly tactical] | Every Monday 7am | Weekly leadership sync | [Owner] |
| [Monthly strategic] | 1st business day of month | MBR | [CEO / Head of Growth] |

**Alert Notifications:**
| Condition | Notification Channel | Recipients |
|-----------|---------------------|------------|
| Any KPI goes RED | [Slack #alerts / Email] | [Dashboard owner + metric owner] |
| Data staleness > SLA | [Slack #data-alerts] | [Data team] |
| [Custom alert] | | |

---

## 8. Access & Permissions

| Role | Access Level | Dashboard URL / Location |
|------|-------------|--------------------------|
| Executive (CEO, CFO) | View only | [URL] |
| Team Leads | View only | [URL] |
| Data team | Edit | [URL] |
| [Public / External] | No access | — |

**Dashboard Tool:** [Looker Studio / Metabase / PowerBI / Notion / Other]
**Link:** [URL to live dashboard once built]

---

## 9. Approval & Sign-Off

| Role | Name | Approved? | Date |
|------|------|-----------|------|
| Primary Audience | [CEO / Head of Growth] | [ ] Yes / [ ] No | |
| Data Lead | [@avinash-kaushik] | [ ] Yes / [ ] No | |
| Metric Owners | [All KPI owners] | [ ] Yes / [ ] No | |

**Approval Notes:**
[Any conditions or changes required before dashboard goes live]

---

## 10. Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [YYYY-MM-DD] | [@specialist] | Initial design brief |

---

*Dashboard Brief Template v1.0 — Data Intelligence Squad*
*Generated using: tasks/create-dashboard.md*
