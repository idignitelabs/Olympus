# Task: Analyze Campaign ROI

**Task ID:** traffic-masters-analyze-roi
**Version:** 1.0
**Purpose:** Analyze campaign performance, calculate ROI metrics, and identify optimization opportunities
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `campaign_data` | object | Yes | Campaign metrics | { spend, impressions, clicks, conversions, revenue } |
| `platform` | enum | Yes | Ad platform | meta, google, linkedin |
| `period` | string | Yes | Analysis period | "January 2026" |
| `targets` | object | Yes | Original KPI targets | { roas_target: 3.0, cpa_target: 45 } |
| `ltv` | number | No | Customer LTV for LTV-based ROAS | 970 |

---

## Steps

### Step 1: Metric Calculation
**Action:** Calculate all performance metrics.
- ROAS = Revenue / Spend
- CPA = Spend / Conversions
- CTR = Clicks / Impressions × 100
- CVR = Conversions / Clicks × 100
- CPM = (Spend / Impressions) × 1000
- CPC = Spend / Clicks
- LTV ROAS = (Conversions × LTV) / Spend
**Output:** Complete metrics table.

### Step 2: Target Comparison
**Action:** Compare actual vs target for each KPI.
**Output:** Performance vs target with status (above/below/on-target).

### Step 3: Ad Set Breakdown
**Action:** Break down performance by ad set/audience.
**Output:** Ad set table with metrics and recommended action per set.

### Step 4: Trend Analysis
**Action:** Identify trends over the period (improving, declining, stable).
**Output:** Trend assessment with chart-ready data.

### Step 5: Recommendations
**Action:** Provide top 3 actionable recommendations sorted by expected impact.
**Output:** Prioritized action list with estimated impact.

---

## Veto Conditions

- **VETO:** No spend data → "Cannot analyze ROI without knowing what was spent."
- **VETO:** No conversion data → "Without conversion tracking, ROI is unknowable. Fix tracking first."
- **VETO:** No targets defined → "Performance is relative. What were the original ROAS/CPA targets?"

---

## Output Format

Reference: `templates/roi-report-tmpl.md`

---

## Completion Criteria

- [ ] All metrics calculated
- [ ] Compared to targets
- [ ] Ad set breakdown provided
- [ ] Trends identified
- [ ] 3+ actionable recommendations

---

*Task Version: 1.0 — traffic-masters-analyze-roi*
