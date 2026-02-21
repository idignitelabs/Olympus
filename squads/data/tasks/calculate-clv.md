# Task: Calculate Customer Lifetime Value

**Task ID:** calculate-clv
**Version:** 1.0
**Purpose:** Calculate and segment customers by predicted lifetime value using probabilistic or simple CLV models
**Specialist:** @peter-fader
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `data_source` | string | Yes | Source of purchase history data | "PostgreSQL: orders table", "CSV export" |
| `time_horizon` | enum | Yes | Forecast period for CLV | 12m, 24m, 36m, lifetime |
| `model_type` | enum | No | CLV model to apply (auto-selected if not provided) | bg-nbd, pareto-nbd, simple-average |
| `segmentation_goal` | string | No | Business goal driving the segmentation | "Identify top 20% customers for VIP program" |
| `discount_rate` | number | No | Annual discount rate for present value calculation | 0.10 (10%) |
| `currency` | string | No | Currency for monetary outputs | "BRL", "USD" |

---

## Steps

### Step 1: Data Collection & Validation
**Action:** Extract and validate purchase history data. Verify the dataset contains the minimum required fields: customer ID, transaction date, transaction value. Check data completeness and flag gaps.
```
Required fields:
- customer_id       → unique identifier
- transaction_date  → ISO 8601 format
- transaction_value → positive numeric
- Optional: product_id, channel, region
```
**Elicit:** If data_source not provided, ask user for location and format of purchase data.
**Output:** Validated dataset with completeness report (% missing per field, date range, total records).

### Step 2: RFM Feature Engineering
**Action:** Compute Recency, Frequency, and Monetary values per customer as inputs to the CLV model.
```
Recency    = Days since last purchase (relative to analysis date)
Frequency  = Number of repeat purchases (transactions - 1)
Monetary   = Average transaction value (or total, depending on model)
T          = Customer age in days (first purchase to analysis date)
```
**Output:** RFM feature table with one row per customer, summary statistics (mean, median, p95).

### Step 3: CLV Model Selection
**Action:** Select the appropriate CLV model based on business context and data availability.
```
BG/NBD (Beta-Geometric / NBD):
  - Best for: non-contractual, continuous purchase contexts
  - Requires: frequency, recency, T per customer
  - Output: predicted future transactions + churn probability

Pareto/NBD:
  - Best for: similar to BG/NBD, slightly more complex
  - Use when: dataset is large and BG/NBD fit is poor

Simple Average (fallback):
  - Use when: <6 months of data, sparse transactions, or quick estimates needed
  - Formula: CLV = Avg Order Value × Purchase Frequency × Avg Customer Lifespan
```
**Elicit:** If model_type not provided, recommend based on data characteristics and confirm with user.
**Output:** Selected model with written justification.

### Step 4: CLV Calculation
**Action:** Run the selected model and compute CLV per customer for the defined time_horizon.
- Apply discount_rate if provided (discounted CLV = present value of future cash flows)
- Compute predicted number of transactions per customer
- Compute predicted revenue per customer
- Compute churn probability (if BG/NBD)
**Output:** CLV table with columns: customer_id, predicted_transactions, predicted_revenue, churn_probability, clv_discounted (if applicable).

### Step 5: Value Segmentation
**Action:** Segment customers into value tiers based on CLV distribution.
```
Suggested tiers:
- Champions (top 10%)    → Protect and reward
- High Value (10–30%)    → Develop and retain
- Mid Value (30–60%)     → Grow and engage
- Low Value (60–90%)     → Monitor and re-activate
- At Risk / Dormant (bottom 10% or high churn probability)
```
**Output:** Segmented customer list with tier assignment, count and % per tier, revenue concentration (Pareto analysis).

### Step 6: Actionable Recommendations
**Action:** Generate specific recommendations per value segment aligned to the segmentation_goal.
```
Per segment, define:
- Retention strategy
- Upsell/cross-sell opportunity
- Communication frequency
- Investment ceiling per customer (max CAC recovery)
```
**Output:** Recommendations document with segment-level action plan and expected revenue impact.

---

## Veto Conditions

- **VETO:** Less than 3 months of transaction data → "CLV models require sufficient purchase history. Minimum 3 months, recommended 12+ months."
- **VETO:** No customer identifier in data → "Cannot compute per-customer CLV without a unique customer ID."
- **VETO:** All customers have exactly 1 purchase → "Single-purchase dataset: use cohort analysis or simple average CLV only."

---

## Output Format

Reference: `templates/clv-report-tmpl.md`

---

## Quality Criteria

- [ ] Dataset validated with completeness report
- [ ] RFM features computed and verified for all customers
- [ ] Model selection documented with justification
- [ ] CLV calculated for 100% of customers in dataset
- [ ] Customers segmented into at least 3 value tiers
- [ ] Pareto analysis confirms revenue concentration
- [ ] Recommendations provided for each segment
- [ ] Results presented in CLV report template format
- [ ] Data quality gate checklist passed (`checklists/data-quality-gate.md`)

---

*Task Version: 1.0 — calculate-clv*
