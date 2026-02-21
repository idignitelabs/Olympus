# Task: Generate Headline Variants for A/B Testing

**Task ID:** copy-chief-headline-test
**Version:** 1.0
**Purpose:** Generate 5-10 headline variants using proven formulas for split testing
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product` | string | Yes | What the headline promotes | "CRM for agencies" |
| `audience` | string | Yes | Who sees the headline | "Agency owners with 5-20 employees" |
| `context` | enum | Yes | Where the headline appears | landing-page, email, ad, blog, video |
| `current_headline` | string | No | Existing headline to beat | "The Best CRM for Agencies" |
| `key_benefit` | string | No | Primary benefit to emphasize | "Never lose a follow-up again" |

---

## Steps

### Step 1: Audience & Benefit Analysis
**Action:** Identify the top 3 benefits and top 3 pain points for the audience.
**Output:** Benefit-pain matrix.

### Step 2: Formula Application
**Action:** Generate headlines using 5+ different proven formulas:

| Formula | Pattern | Example |
|---------|---------|---------|
| How-To | "How to [Result] Without [Pain]" | "How to Close 3x More Deals Without Hiring" |
| Number | "[Number] [Things] to [Result]" | "5 Follow-Up Templates That Close $10k Deals" |
| Question | "[Pain/Desire] Question" | "Still Losing Deals to Forgotten Follow-Ups?" |
| Testimonial | "How [Person] [Result]" | "How a 3-Person Agency Closed $200k in Q4" |
| Command | "Stop/Start [Action]" | "Stop Losing Clients to Spreadsheet CRMs" |
| Secret | "The [Adjective] Secret to [Result]" | "The Simple System Behind 6-Figure Agencies" |
| Comparison | "[This] vs [That]" | "Spreadsheets vs IgniteCRM: $47k/Year Difference" |

**Output:** 7-10 headline variants with formula labels.

### Step 3: Ranking & Recommendation
**Action:** Rank headlines by predicted performance based on:
- Specificity (specific > vague)
- Benefit clarity (clear benefit > feature)
- Emotional trigger (curiosity, fear, desire)
- Length (under 10 words for ads, under 15 for pages)
**Output:** Ranked list with #1 recommendation.

### Step 4: Test Plan
**Action:** Define A/B test methodology.
- Control vs Challenger selection
- Sample size recommendation
- Duration recommendation
- Success metric (CTR, conversion rate, etc.)
**Output:** Test plan document.

---

## Veto Conditions

- **VETO:** Fewer than 5 variants → "Need minimum 5 variants to have meaningful test diversity."
- **VETO:** All variants use same formula → "Diversify formulas — test different angles, not just different words."
- **VETO:** No audience context → "Headlines are audience-specific. Cannot generate without knowing who reads them."

---

## Completion Criteria

- [ ] Audience and benefit analysis complete
- [ ] 5+ headline variants generated
- [ ] 3+ different formulas used
- [ ] Variants ranked with recommendation
- [ ] A/B test plan provided

---

*Task Version: 1.0 — copy-chief-headline-test*
