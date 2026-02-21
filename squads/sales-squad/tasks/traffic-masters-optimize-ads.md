# Task: Optimize Underperforming Ads

**Task ID:** traffic-masters-optimize-ads
**Version:** 1.0
**Purpose:** Diagnose underperforming ads and create data-driven optimization plan
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `ad_set_data` | object | Yes | Ad set metrics (spend, CPA, CTR, frequency) | { cpa: 52, target_cpa: 45, frequency: 3.8, ctr: 1.3 } |
| `platform` | enum | Yes | Platform | meta, google, linkedin |
| `campaign_goal` | string | Yes | Original goal | "Trial signups at $45 CPA" |
| `creative_age` | string | No | How long creatives have been running | "3 weeks" |

---

## Steps

### Step 1: Root Cause Diagnosis
**Action:** Identify why the ad set is underperforming.
```
High frequency (>3.0) + declining CTR → Creative fatigue
High CPC + low CTR → Poor ad relevance or wrong audience
High CTR + low CVR → Landing page mismatch or wrong audience
High CPA across all sets → Market saturation or offer issue
```
**Output:** Root cause with supporting data.

### Step 2: Prioritized Action Plan
**Action:** Create ordered list of fixes by expected impact.
**Output:** Action table with timeline and expected impact.

### Step 3: Budget Reallocation
**Action:** Recommend budget shifts from underperformers to top performers.
**Output:** Reallocation table.

### Step 4: Creative Refresh Plan (if fatigue detected)
**Action:** Define new creative variants needed.
**Output:** Creative refresh brief.

---

## Veto Conditions

- **VETO:** No baseline data → "Need current metrics and targets to identify what's underperforming."
- **VETO:** Campaign in learning phase → "Less than 50 conversions — the algorithm is still learning. Wait before optimizing."

---

## Completion Criteria

- [ ] Root cause identified with data
- [ ] Prioritized action plan
- [ ] Budget reallocation if applicable
- [ ] Creative refresh plan if fatigue detected

---

*Task Version: 1.0 — traffic-masters-optimize-ads*
