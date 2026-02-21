# Customer Health Score Design Document

**Document ID:** HEALTH-[YYYY-MM-DD]
**Prepared By:** @nick-mehta / Data Intelligence Squad
**Date:** [YYYY-MM-DD]
**Product:** [Product or Service Name]
**Customer Segment:** [Enterprise / Mid-Market / SMB / All]
**Version:** 1.0

---

## 1. Overview

### 1.1 Purpose

> [1–2 sentences describing why this health score exists and what problem it solves for the CS team.]

**Business Goal:** [e.g., "Identify accounts at risk of churn 60+ days before renewal to enable proactive intervention"]

**Primary Audience:** [e.g., "Customer Success Managers, CS Manager, VP of Customer Success"]

### 1.2 Score Format

| Format | Range | Zones |
|--------|-------|-------|
| [0–100 / RAG / Letter] | [0–100] | Red: 0–39 / Yellow: 40–69 / Green: 70–100 |

---

## 2. DEAR Framework Mapping

### 2.1 Framework Summary

| Dimension | Weight | Description |
|-----------|--------|-------------|
| D — Disposition | [X]% | Customer sentiment and relationship quality |
| E — Engagement | [X]% | Interaction depth and frequency |
| A — Adoption | [X]% | Feature and workflow usage breadth |
| R — ROI | [X]% | Evidence of measurable business value |
| **Total** | **100%** | |

### 2.2 Signal Inventory by Dimension

#### D — Disposition ([X]% of total score)

| Signal | Weight within D | Data Source | Update Frequency | Notes |
|--------|----------------|-------------|-----------------|-------|
| NPS Score | [X]% | [Source] | [Frequency] | |
| CSAT (support interactions) | [X]% | [Source] | [Frequency] | |
| Executive engagement | [X]% | [CRM] | [Frequency] | |
| Payment status | [X]% | [Billing system] | [Frequency] | |
| Champion presence | [X]% | [CRM] | [Frequency] | |
| **Subtotal** | **100%** | | | |

#### E — Engagement ([X]% of total score)

| Signal | Weight within E | Data Source | Update Frequency | Notes |
|--------|----------------|-------------|-----------------|-------|
| Login frequency (DAU/WAU) | [X]% | [Product analytics] | [Frequency] | |
| Response to CSM outreach | [X]% | [CRM] | [Frequency] | |
| Support contact rate | [X]% | [Support tool] | [Frequency] | |
| Training/webinar attendance | [X]% | [Event platform] | [Frequency] | |
| **Subtotal** | **100%** | | | |

#### A — Adoption ([X]% of total score)

| Signal | Weight within A | Data Source | Update Frequency | Notes |
|--------|----------------|-------------|-----------------|-------|
| Feature adoption breadth | [X]% | [Product analytics] | [Frequency] | |
| Core workflow completion rate | [X]% | [Product analytics] | [Frequency] | |
| Seat utilization | [X]% | [CRM / License mgmt] | [Frequency] | |
| API usage volume | [X]% | [API gateway] | [Frequency] | |
| **Subtotal** | **100%** | | | |

#### R — ROI ([X]% of total score)

| Signal | Weight within R | Data Source | Update Frequency | Notes |
|--------|----------------|-------------|-----------------|-------|
| Stated ROI from QBR | [X]% | [CRM notes] | [Frequency] | |
| Reporting feature usage | [X]% | [Product analytics] | [Frequency] | |
| Business outcome tracked | [X]% | [Success plan] | [Frequency] | |
| Case study eligibility | [X]% | [CS Manager assessment] | [Frequency] | |
| **Subtotal** | **100%** | | | |

---

## 3. Scoring Model

### 3.1 Signal Normalization Rules

For each signal, define how raw values are converted to a 0–100 score:

| Signal | Raw Value Type | Normalization Rule | Score 0 | Score 50 | Score 100 |
|--------|----------------|-------------------|---------|---------|---------|
| NPS Score | 0–10 | NPS < 7 = 20, 7–8 = 60, 9–10 = 100 | NPS < 5 | NPS 7 | NPS 9–10 |
| Login frequency | Count/week | (logins / target_logins) × 100, cap at 100 | 0 logins | [X] logins | >= [X] logins |
| Seat utilization | % | Raw percentage used directly | 0% | 50% | 100% |
| Payment status | Categorical | On-time = 100, < 15 days late = 60, > 15 days = 0 | > 30 days | < 15 days | On-time |
| [Add all signals] | | | | | |

### 3.2 Composite Score Formula

```
Health_Score =
  (D_Score × D_Weight) +
  (E_Score × E_Weight) +
  (A_Score × A_Weight) +
  (R_Score × R_Weight)

Where each Dimension_Score = Σ (signal_score_normalized × signal_weight_within_dimension)
```

### 3.3 Worked Example

**Customer:** [Example Account Name]
**Date:** [Date]

| Dimension | Signal | Raw Value | Normalized Score | Signal Weight | Weighted Signal |
|-----------|--------|-----------|-----------------|---------------|----------------|
| D | NPS | 8 | 60 | 30% | 18 |
| D | CSAT | 4.2/5 | 84 | 25% | 21 |
| D | Payment status | On-time | 100 | 25% | 25 |
| D | Executive eng. | Monthly | 80 | 20% | 16 |
| **D Score** | | | | | **80** |
| E | Login freq. | 3x/week | 75 | 40% | 30 |
| ... | | | | | |
| **E Score** | | | | | **[X]** |
| **A Score** | | | | | **[X]** |
| **R Score** | | | | | **[X]** |

**Composite Score = (80 × 0.25) + ([E] × 0.25) + ([A] × 0.30) + ([R] × 0.20) = [Total]**

**Health Zone:** [Red / Yellow / Green]

---

## 4. Alert Thresholds

### 4.1 Score-Based Thresholds

| Alert Type | Trigger Condition | Response Required | Escalation |
|------------|-----------------|------------------|------------|
| CRITICAL | Score < 40 AND renewal < 60 days | CSM + Manager within 24h | VP CS if no action in 24h |
| HIGH | Score drops from Yellow to Red | CSM contact within 2 business days | Manager if no customer response in 5 days |
| MEDIUM | Score drops from Green to Yellow | CSM adds to weekly watch list | Escalate to HIGH if no improvement in 14 days |
| POSITIVE | Score moves from Yellow/Red to Green | CSM initiates expansion conversation | — |

### 4.2 Signal-Level Drop Alerts

| Signal Alert | Trigger | Priority | Response |
|-------------|---------|----------|----------|
| Overall score drops > 15 pts in 7 days | Any customer | HIGH | Immediate review |
| NPS drops from > 8 to < 7 | Any customer | HIGH | Champion at risk protocol |
| Login frequency drops > 50% week-over-week | Any customer | MEDIUM | Usage check-in |
| Failed payment attempt | Any customer | CRITICAL | Finance + CSM within 48h |
| Key champion contact leaves | Enterprise only | HIGH | Executive outreach within 72h |
| [Add custom alerts] | | | |

---

## 5. Action Playbooks

### 5.1 Red Zone Playbook (Score < 40)

**Owner:** CSM + CS Manager
**Response Timeline:** Action within 24 hours of entering Red zone

| Step | Action | Who | When |
|------|--------|-----|------|
| 1 | Internal escalation call to diagnose root cause | CSM + Manager | Within 24h |
| 2 | Executive outreach — not CSM, use VP CS or AE | VP CS or AE | Within 48h |
| 3 | Root cause analysis: which DEAR dimension drove the drop? | CSM | Within 48h |
| 4 | Custom 30/60/90 day recovery plan created | CSM | Within 72h |
| 5 | Recovery plan shared with customer executive | CSM + VP | Within 5 days |
| 6 | Weekly internal review until score returns to Yellow | CS Manager | Ongoing |

**Escalation:** If score remains Red after 30 days → loop in AE for commercial review (potential contract restructure or churn mitigation offer)

---

### 5.2 Yellow Zone Playbook (Score 40–69)

**Owner:** CSM
**Response Timeline:** Outreach within 5 business days

| Step | Action | Who | When |
|------|--------|-----|------|
| 1 | Review which dimension drove the Yellow classification | CSM | Within 2 days |
| 2 | Personalized outreach (call preferred, email acceptable) | CSM | Within 5 days |
| 3 | Offer specific resource based on root dimension (adoption gap → training; ROI gap → ROI review) | CSM | Same conversation |
| 4 | Set one specific next step with customer (date, action, outcome) | CSM | Same conversation |
| 5 | Log in CRM with next follow-up date in 14 days | CSM | After call |
| 6 | If no improvement after 14 days → escalate to HIGH alert | CS Manager | Day 14 |

---

### 5.3 Green Zone Playbook (Score 70–100)

**Owner:** CSM
**Focus:** Maintain, expand, and advocate

| Step | Action | Who | When |
|------|--------|-----|------|
| 1 | Schedule Quarterly Business Review (QBR) | CSM | Every quarter |
| 2 | Identify expansion signal: seat growth, upsell opportunity | CSM | Monthly review |
| 3 | If score > 85 → request case study or testimonial | CSM | One-time, next QBR |
| 4 | If customer referred another account → activate referral reward | CS Ops | Within 7 days of referral |
| 5 | Nominate for Champions Program or Advisory Board | CS Manager | If score > 90 for 2+ quarters |

---

### 5.4 Involuntary Churn Playbook (Failed Payment)

**Owner:** Finance + CSM
**Response Timeline:** Contact within 48 hours of first failed payment

| Step | Action | Who | When |
|------|--------|-----|------|
| 1 | Automated payment failure notification sent | System | Immediately |
| 2 | CSM personal outreach (not automated) | CSM | Within 48h if not resolved |
| 3 | Offer grace period or payment plan if needed | Finance + CS Manager | Within 72h |
| 4 | Escalation to Finance for collections decision | Finance | Day 30 |
| 5 | CS review: is this at-risk for churn beyond payment? | CSM + Manager | Day 15 |

---

## 6. Implementation Notes

### 6.1 CRM / CS Platform Integration

**Platform:** [Gainsight / Totango / Salesforce / HubSpot / Other]

| Integration | Status | Notes |
|-------------|--------|-------|
| Product usage data feed | [Done / In Progress / Not Started] | [API or connector] |
| NPS scores sync | [Done / In Progress / Not Started] | |
| Support ticket feed | [Done / In Progress / Not Started] | |
| Payment status sync | [Done / In Progress / Not Started] | |
| Score display in CRM | [Done / In Progress / Not Started] | |
| Alert notifications | [Done / In Progress / Not Started] | [Slack / Email / In-platform] |

### 6.2 Score Update Frequency

| Component | Update Frequency |
|-----------|----------------|
| Product usage signals | Daily |
| Support signals | Daily |
| NPS / Satisfaction | On survey completion |
| Commercial signals | Daily (billing) |
| Overall health score | Daily (recalculated from latest signals) |

---

## 7. Validation & Calibration

**Target:** Health score must be a leading indicator, not a lagging one.

| Validation Test | Method | Frequency |
|----------------|--------|-----------|
| Correlation with churn | Compare Red zone accounts with churn at 90 days | Quarterly |
| False negative rate | % of churned accounts that were Green 90 days prior | Quarterly |
| False positive rate | % of Red accounts that did NOT churn | Quarterly |
| Signal importance review | Recalibrate weights based on actual churn predictors | Bi-annual |

**Calibration Schedule:** Review and recalibrate signal weights every 6 months using the previous period's churn data.

---

## 8. Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [YYYY-MM-DD] | [@specialist] | Initial design |

---

*Health Score Design Template v1.0 — Data Intelligence Squad*
*Generated using: tasks/design-health-score.md*
