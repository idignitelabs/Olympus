# Task: Media Budget Allocation Plan

**Task ID:** traffic-masters-budget-plan
**Version:** 1.0
**Purpose:** Create media budget allocation plan across channels with projected returns
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `total_budget` | number | Yes | Total monthly media budget | 10000 |
| `channels` | list | Yes | Channels to allocate across | ["meta", "google", "linkedin"] |
| `goal` | string | Yes | Primary business goal | "Generate 200 trial signups/month" |
| `historical_data` | object | No | Past performance by channel | { meta_cpa: 34, google_cpa: 52 } |
| `ltv` | number | No | Customer LTV | 970 |

---

## Steps

### Step 1: Channel Assessment
**Action:** Evaluate each channel for the goal (strengths, audience fit, expected CPA).
**Output:** Channel assessment matrix.

### Step 2: Budget Split
**Action:** Allocate budget by channel using historical data or industry benchmarks.
**Output:** Budget allocation table with rationale.

### Step 3: Scenario Modeling
**Action:** Create 3 scenarios (conservative, moderate, aggressive).
**Output:** Projection table per scenario.

### Step 4: Pacing Strategy
**Action:** Define monthly pacing (front-loaded, even, back-loaded).
**Output:** Weekly spend pacing plan.

---

## Veto Conditions

- **VETO:** No budget defined → "Cannot plan allocation without knowing the total budget."
- **VETO:** No goal defined → "Budget allocation depends on what we're trying to achieve."

---

## Completion Criteria

- [ ] Channels assessed for goal fit
- [ ] Budget split with rationale
- [ ] 3 scenarios modeled
- [ ] Pacing strategy defined

---

*Task Version: 1.0 — traffic-masters-budget-plan*
