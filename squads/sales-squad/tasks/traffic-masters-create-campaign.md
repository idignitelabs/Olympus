# Task: Create Paid Ad Campaign Brief

**Task ID:** traffic-masters-create-campaign
**Version:** 1.0
**Purpose:** Create a complete paid advertising campaign brief with objectives, targeting, budget, and creative specs
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product` | string | Yes | What is being promoted | "IgniteCRM, $97/mo" |
| `goal` | enum | Yes | Campaign objective | trial-signup, purchase, lead-gen, webinar, app-install |
| `platform` | enum | Yes | Ad platform | meta, google, linkedin, tiktok, multi-platform |
| `budget` | string | Yes | Monthly/total budget | "$5,000/month" |
| `audience` | string | Yes | Target audience | "Agency owners 25-55" |
| `landing_page` | string | No | Destination URL | "https://ignitecrm.com/trial" |
| `ltv` | number | No | Customer lifetime value | 970 |

---

## Steps

### Step 1: Objective & KPI Definition
**Action:** Define campaign objective tied to funnel stage and set measurable KPIs.
```
Awareness (TOFU):  CPM, Reach, Video Views
Consideration (MOFU): CTR, CPC, Landing Page Views
Conversion (BOFU):  CPA, ROAS, Conversion Rate
```
**Output:** Objective, funnel stage, ROAS target, CPA ceiling.

### Step 2: Audience Architecture
**Action:** Define 3-4 audience segments with targeting parameters.
- Segment 1: Lookalike / Similar audiences (if seed data exists)
- Segment 2: Interest-based targeting
- Segment 3: Retargeting (website visitors, email list)
- Segment 4: Broad / Auto-optimized (testing budget)
- Define negative audiences (existing customers, irrelevant segments)
**Output:** Audience table with targeting parameters and budget allocation.

### Step 3: Budget Allocation & Pacing
**Action:** Allocate budget across audiences and define pacing strategy.
- Testing phase: equal split across audiences (week 1-2)
- Optimization phase: shift to winners (week 3-4)
- Scaling phase: increase top performers by 20-30% max
**Output:** Budget breakdown with daily spend and pacing.

### Step 4: Creative Plan
**Action:** Define ad formats, creative variants, and copy direction.
- Minimum 3 creative variants per audience
- Format mix: image, video, carousel
- Copy angles: pain-focused, benefit-focused, social-proof
**Output:** Creative matrix (format × angle × audience).

### Step 5: Tracking & Attribution Setup
**Action:** Define tracking requirements.
- Conversion pixel placement (which pages)
- UTM parameter scheme
- Server-side tracking (CAPI) if applicable
- Conversion events to track
**Output:** Tracking setup checklist.

### Step 6: A/B Test Plan
**Action:** Define what to test and when.
- Week 1: Audience test
- Week 2: Creative test
- Week 3: Copy/angle test
- Week 4: Scale winner
**Output:** Weekly test calendar.

### Step 7: Kill Criteria
**Action:** Define when to stop/pause a campaign.
- CPA exceeds 2x target for 7 consecutive days
- ROAS below 1.0x after learning phase
- Budget pacing ahead by 30%+
**Output:** Kill criteria document.

---

## Veto Conditions

- **VETO:** No ROAS target or CPA ceiling → "Cannot launch without knowing what success looks like. Define your north star metric."
- **VETO:** No tracking plan → "A campaign without tracking is burning money blindfolded. Set up pixels and UTMs first."
- **VETO:** Single ad with no variants → "One ad is not a campaign — it's a guess. Create minimum 2 variants for testing."
- **VETO:** No landing page → "Ads need a destination. Where do clicks go?"

---

## Output Format

Reference: `templates/campaign-brief-tmpl.md`

---

## Completion Criteria

- [ ] Objective and KPIs defined
- [ ] 3+ audience segments with targeting
- [ ] Budget allocated with pacing strategy
- [ ] Creative plan with 3+ variants
- [ ] Tracking setup complete (pixel, UTM, events)
- [ ] A/B test plan for first 4 weeks
- [ ] Kill criteria defined

---

*Task Version: 1.0 — traffic-masters-create-campaign*
