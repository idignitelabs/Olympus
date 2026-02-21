# CLV Analysis Report

**Report ID:** CLV-[YYYY-MM-DD]
**Prepared By:** @peter-fader / Data Intelligence Squad
**Date:** [YYYY-MM-DD]
**Business:** [Business or Product Name]
**Analysis Period:** [Start Date] to [End Date]
**Time Horizon:** [12m / 24m / 36m / Lifetime]

---

## 1. Executive Summary

> One paragraph (3–5 sentences) summarizing the key CLV findings, the most important segment insight, and the top recommended action.

**Key Findings:**
- Total customer base analyzed: [N] customers
- Average CLV ([time_horizon]): [R$ / $ VALUE]
- Top 20% of customers account for [X]% of projected lifetime revenue
- Highest-risk segment: [Segment Name] ([N] customers, [%] of base)
- Recommended immediate action: [Action]

---

## 2. Methodology

### 2.1 Data Overview

| Field | Value |
|-------|-------|
| Data Source | [Source name and type] |
| Total Records | [N transactions] |
| Unique Customers | [N] |
| Date Range | [First transaction] to [Last transaction] |
| Data Completeness | [X]% complete (see gaps below) |

**Data Quality Notes:**
- [Any missing fields, exclusions, or data caveats]
- [Test accounts removed: N]
- [Transactions excluded (negative values, refunds): N]

### 2.2 Model Selected

**Model:** [BG/NBD / Pareto/NBD / Simple Average CLV]

**Rationale:**
[2–3 sentences explaining why this model was selected for this dataset and business context]

**Model Parameters:**
- Observation window: [N months]
- Discount rate applied: [X% / None]
- Currency: [BRL / USD / EUR]

---

## 3. RFM Summary

| Metric | Mean | Median | P25 | P75 | P95 |
|--------|------|--------|-----|-----|-----|
| Recency (days since last purchase) | | | | | |
| Frequency (# of transactions) | | | | | |
| Monetary (total spend) | | | | | |
| Customer Age (days since first purchase) | | | | | |

---

## 4. CLV Results

### 4.1 Distribution Overview

| Metric | Value |
|--------|-------|
| Mean CLV ([horizon]) | [R$ VALUE] |
| Median CLV ([horizon]) | [R$ VALUE] |
| Total Projected Revenue ([horizon]) | [R$ VALUE] |
| Customers with CLV > [threshold] | [N] ([X]%) |
| Customers with CLV < [threshold] | [N] ([X]%) |

### 4.2 Pareto Analysis

> The top [X]% of customers account for [Y]% of total projected lifetime revenue.

| Percentile | # Customers | % of Base | Projected Revenue | % of Total Revenue |
|------------|-------------|-----------|-------------------|--------------------|
| Top 10% | | | | |
| Top 20% | | | | |
| Top 50% | | | | |
| Bottom 50% | | | | |

---

## 5. Customer Segments

### 5.1 Value Tier Definitions

| Tier | Label | CLV Range | # Customers | % of Base | % of Revenue |
|------|-------|-----------|-------------|-----------|--------------|
| 1 | Champions | > R$ [X] | | | |
| 2 | High Value | R$ [X] – [Y] | | | |
| 3 | Mid Value | R$ [X] – [Y] | | | |
| 4 | Low Value | R$ [X] – [Y] | | | |
| 5 | At Risk / Dormant | < R$ [X] or churn prob > 70% | | | |

### 5.2 Segment Profiles

#### Tier 1: Champions
- **Average CLV:** R$ [X]
- **Average Recency:** [N] days
- **Average Frequency:** [N] purchases
- **Average Order Value:** R$ [X]
- **Churn Probability:** [X]%
- **Behavioral Profile:** [1–2 sentences describing who these customers are]

#### Tier 2: High Value
[Repeat structure above]

#### Tier 3: Mid Value
[Repeat structure above]

#### Tier 4: Low Value
[Repeat structure above]

#### Tier 5: At Risk / Dormant
[Repeat structure above]

---

## 6. Projections

### 6.1 Revenue Projection by Segment

| Segment | Current Customers | Projected Revenue ([horizon]) | Action Scenario Revenue |
|---------|-------------------|-------------------------------|------------------------|
| Champions | | | |
| High Value | | | |
| Mid Value | | | |
| Low Value | | | |
| At Risk | | | |
| **Total** | | | |

**Action Scenario Assumptions:**
[Describe what change in behavior / retention rate was assumed for the "Action Scenario" column]

---

## 7. Recommendations

### 7.1 Per-Segment Action Plan

#### Champions — Protect and Reward
- **Objective:** Retain and maximize referral value
- **Actions:**
  - [ ] [Specific action 1 with owner and deadline]
  - [ ] [Specific action 2]
  - [ ] [Specific action 3]
- **Max Investment per Customer:** R$ [X] (based on CLV)
- **Success Metric:** [Metric and target]

#### High Value — Develop and Retain
- **Objective:** Prevent downgrade, identify upsell opportunity
- **Actions:**
  - [ ] [Specific action]
  - [ ] [Specific action]
- **Max Investment per Customer:** R$ [X]
- **Success Metric:** [Metric and target]

#### Mid Value — Grow and Engage
- **Objective:** Move to High Value tier
- **Actions:**
  - [ ] [Specific action]
  - [ ] [Specific action]
- **Success Metric:** [Metric and target]

#### Low Value — Monitor
- **Objective:** Prevent further drop, low-cost engagement
- **Actions:**
  - [ ] [Specific action]
- **Success Metric:** [Metric and target]

#### At Risk / Dormant — Reactivate or Release
- **Objective:** Re-activate with targeted campaign; exclude from expensive channels if unresponsive
- **Actions:**
  - [ ] Win-back campaign: [Description]
  - [ ] If no response in [N] days: remove from active marketing
- **Success Metric:** [X]% reactivation rate within [N] days

### 7.2 Top 3 Priority Actions

| Priority | Action | Segment | Owner | Deadline | Expected Impact |
|----------|--------|---------|-------|----------|----------------|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |

---

## 8. Data Quality Notes

- **Completeness:** [X]% of required fields present
- **Freshness:** Data current as of [date]
- **Exclusions:** [List any data removed and reason]
- **Caveats:** [Any limitations that affect interpretation]

---

## 9. Next Steps

- [ ] Share report with [stakeholder] by [date]
- [ ] Implement Tier 1 retention campaign by [date]
- [ ] Schedule CLV re-analysis in [N months]
- [ ] Implement at-risk reactivation campaign by [date]

---

*CLV Report Template v1.0 — Data Intelligence Squad*
*Generated using: tasks/calculate-clv.md*
