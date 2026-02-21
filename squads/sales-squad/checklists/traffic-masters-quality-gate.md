# Traffic-Masters Quality Gate Checklist

> **Checklist ID:** traffic-masters-quality-gate
> **Version:** 1.0
> **Purpose:** Validate campaign quality before launch — blocking and recommended checks
> **Used By:** @traffic-masters (Blitz) during *create-campaign, *optimize-ads

---

## BLOCKING SECTION (VETO if any fails)

### B1: KPI Definition
- [ ] **ROAS target or CPA ceiling explicitly defined**
  - **VETO if fail:** "Never spend money without knowing what success looks like. Define ROAS target or CPA ceiling."
  - **Fix:** Calculate based on LTV and target payback period.

### B2: Conversion Tracking
- [ ] **Pixel, UTM parameters, and conversion events configured**
  - **VETO if fail:** "Campaign without tracking is burning money blindfolded. Set up tracking first."
  - **Fix:** Install pixel, define UTMs, configure conversion events.

### B3: Audience Definition
- [ ] **Target audience defined with platform-specific targeting parameters**
  - **VETO if fail:** "Untargeted ads are expensive experiments. Define your audience segments."
  - **Fix:** Create 3+ audience segments with demographics and interests.

### B4: Creative Variants
- [ ] **Minimum 2 ad creative variants for A/B testing**
  - **VETO if fail:** "One ad is a guess, not a test. Create variants to find what works."
  - **Fix:** Create 2-3 variants varying one element (headline, image, CTA).

### B5: Landing Page
- [ ] **Landing page specified and message matches ad copy**
  - **VETO if fail:** "Ad → landing page mismatch kills conversions. Align messaging."
  - **Fix:** Verify headline, offer, and CTA match between ad and landing page.

### B6: Budget Defined
- [ ] **Daily/monthly budget and pacing strategy set**
  - **VETO if fail:** "No budget = no control. Define spend limits and pacing."
  - **Fix:** Set daily budget and pacing (even, front-loaded, or back-loaded).

---

## RECOMMENDED SECTION (WARNING if fails)

### R1: Negative Audiences
- [ ] **Exclusion targeting set (existing customers, irrelevant segments)**
  - **Warning:** "Without exclusions, you pay to show ads to existing customers."

### R2: A/B Test Plan
- [ ] **Structured test plan for first 4 weeks**
  - **Warning:** "Without a test plan, optimization is reactive, not proactive."

### R3: Kill Criteria
- [ ] **Clear rules for when to pause/kill underperformers**
  - **Warning:** "Without kill criteria, bad ad sets drain budget silently."

### R4: Frequency Monitoring
- [ ] **Frequency caps or monitoring plan in place**
  - **Warning:** "High frequency = creative fatigue. Monitor and refresh when >3.0."

### R5: Reporting Cadence
- [ ] **Reporting schedule defined (daily first week, then weekly)**
  - **Warning:** "Set-and-forget campaigns underperform. Active management is required."

---

## Approval Criteria

| Rule | Threshold |
|------|-----------|
| **Blocking items** | 100% must pass (6/6) |
| **Recommended items** | 80% should pass (4/5) |
| **Overall verdict** | PASS if blocking=100% AND recommended>=80% |

---

*Checklist: traffic-masters-quality-gate v1.0 — @traffic-masters*
