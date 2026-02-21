# Task: Audience Research & Segmentation

**Task ID:** traffic-masters-audience-research
**Version:** 1.0
**Purpose:** Research and define target audience segments for paid campaigns
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product` | string | Yes | Product/service being marketed | "IgniteCRM" |
| `current_customers` | string | No | Description of current customer base | "Agencies with 5-20 employees" |
| `market` | string | Yes | Target market/geography | "Brazil, Portuguese-speaking" |
| `platform` | enum | Yes | Platform for targeting | meta, google, linkedin |

---

## Steps

### Step 1: Customer Profile Analysis
**Action:** Define the ideal customer profile (ICP) with demographics and psychographics.
**Output:** ICP document.

### Step 2: Segment Definition
**Action:** Create 3-5 audience segments with platform-specific targeting parameters.
**Output:** Segment table with targeting details.

### Step 3: Negative Audience Definition
**Action:** Define who to exclude (existing customers, irrelevant demographics, competitors).
**Output:** Exclusion list.

### Step 4: Audience Size Estimation
**Action:** Estimate reachable audience per segment on the target platform.
**Output:** Size estimates per segment.

---

## Veto Conditions

- **VETO:** No product defined → "Audience depends on product. What are we marketing?"
- **VETO:** No platform selected → "Targeting parameters differ by platform. Choose one."

---

## Completion Criteria

- [ ] ICP defined
- [ ] 3+ segments with targeting parameters
- [ ] Negative audiences defined
- [ ] Size estimates provided

---

*Task Version: 1.0 — traffic-masters-audience-research*
