# Task: RFM Segmentation

**Task ID:** segment-rfm
**Version:** 1.0
**Purpose:** Segment customers by Recency, Frequency, and Monetary value to enable targeted engagement strategies
**Specialist:** @peter-fader
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `data_source` | string | Yes | Source of transaction data | "orders table in PostgreSQL", "CSV file path" |
| `analysis_date` | date | No | Reference date for recency calculation (defaults to today) | "2026-02-21" |
| `scoring_method` | enum | No | How to assign R/F/M scores | quintile (default), custom-thresholds, percentile |
| `n_segments` | number | No | Number of final segments to create | 5 (default), 3, 8 |
| `segment_naming` | enum | No | Segment label style | rfm-matrix, descriptive (default) |
| `business_context` | string | No | Business model or industry for better recommendations | "SaaS B2B", "e-commerce fashion" |

---

## Steps

### Step 1: Data Preparation
**Action:** Load, clean, and validate transaction data. Ensure it contains customer_id, transaction_date, and transaction_value. Remove duplicates, filter invalid records (negative values, test accounts), and define the analysis window.
```
Validations:
- Remove records where transaction_value <= 0
- Remove duplicate transaction_ids
- Filter out internal/test customer accounts
- Define analysis window: last 12 or 24 months recommended
```
**Elicit:** Ask user to confirm analysis window (e.g., last 12 months vs all-time) if not specified.
**Output:** Clean transaction dataset with record count before and after cleaning.

### Step 2: Recency Scoring
**Action:** Compute days since last purchase for each customer and assign recency score.
```
Recency = analysis_date - max(transaction_date) per customer_id
Score:
  R=5 → most recent (lowest recency days, top quintile)
  R=1 → least recent (highest recency days, bottom quintile)

Note: Lower recency days = higher score (inverted scale)
```
**Output:** Recency values and R scores for all customers. Distribution histogram.

### Step 3: Frequency Scoring
**Action:** Count the number of transactions per customer and assign frequency score.
```
Frequency = count(transaction_id) per customer_id
Score:
  F=5 → highest frequency (top quintile)
  F=1 → lowest frequency (bottom quintile)
```
**Output:** Frequency values and F scores for all customers. Distribution histogram.

### Step 4: Monetary Scoring
**Action:** Calculate total or average spend per customer and assign monetary score.
```
Monetary = sum(transaction_value) per customer_id
  (alternatively: avg(transaction_value) depending on business model)
Score:
  M=5 → highest monetary (top quintile)
  M=1 → lowest monetary (bottom quintile)
```
**Output:** Monetary values and M scores for all customers. Distribution histogram.

### Step 5: Segment Creation
**Action:** Combine R, F, M scores into composite segments. Map RFM score combinations to named segments.
```
RFM Score → Segment Label (descriptive mode):
  5-5-5, 5-5-4, 5-4-5        → Champions
  5-4-4, 4-5-5, 4-4-5, 4-5-4 → Loyal Customers
  5-3-3, 4-3-3, 5-2-3         → Potential Loyalists
  5-1-1, 4-1-1                → Recent Customers (new)
  3-3-3, 2-3-3                → Needs Attention
  2-2-2, 2-1-2                → At Risk
  1-5-5, 1-4-4                → Cannot Lose Them
  1-2-2, 1-1-1                → Lost / Dormant
  3-1-1, 2-1-1                → Hibernating
  3-3-2, 3-2-2                → About To Sleep
```
**Output:** Full customer-segment mapping table with RFM scores and assigned segment.

### Step 6: Segment Profiling
**Action:** Generate a profile for each segment with descriptive statistics and behavioral patterns.
```
Per segment:
- Customer count and % of total base
- Average R, F, M values
- Revenue contribution (% of total)
- Average order value
- Average days between purchases
- Churn probability estimate
```
**Output:** Segment profile table and visualization-ready summary.

### Step 7: Action Recommendations Per Segment
**Action:** Define specific, actionable marketing and engagement tactics for each segment.
```
Champions:
  - Reward with loyalty perks, request referrals, ask for reviews
  - Communicate early access to new products

Loyal Customers:
  - Offer membership programs, upsell premium tiers
  - Send personalized recommendations

At Risk:
  - Send win-back campaigns with strong incentive
  - Survey to understand churn reasons

Lost / Dormant:
  - Re-engagement campaign with compelling offer
  - Consider removing from active list if no response in 90 days
```
**Output:** Action playbook per segment with suggested campaign type, channel, and message angle.

---

## Veto Conditions

- **VETO:** Fewer than 100 customers → "RFM quintile scoring requires sufficient base. Recommend manual segmentation or 3-tier approach for small bases."
- **VETO:** No transaction_date field → "Cannot compute recency without purchase timestamps."
- **VETO:** Single transaction type (all customers purchased exactly once) → "Frequency dimension collapses. Use R+M only or cohort analysis."

---

## Output Format

Segment summary table + Action playbook document. Reference: `templates/clv-report-tmpl.md` (reuse segments section).

---

## Quality Criteria

- [ ] Data cleaned and analysis window confirmed
- [ ] Recency, Frequency, Monetary values computed for all customers
- [ ] R, F, M scores assigned using consistent method (quintile or specified)
- [ ] All customers assigned to exactly one segment
- [ ] Segments cover 100% of the active customer base
- [ ] Revenue concentration validated (top 20% should account for ~60–80% of revenue)
- [ ] Actionable recommendation provided for each segment
- [ ] Data quality gate checklist passed (`checklists/data-quality-gate.md`)

---

*Task Version: 1.0 — segment-rfm*
