# Task: Create Customer Case Study

**Task ID:** story-chief-case-study
**Version:** 1.0
**Purpose:** Create a customer success case study using Hero's Journey structure with measurable results
**Orchestrator:** @story-chief (Saga)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `customer_name` | string | Yes | Customer or company name | "Studio Criativo" |
| `industry` | string | Yes | Customer's industry | "Design agency" |
| `product_used` | string | Yes | What product/service they used | "IgniteCRM" |
| `challenge` | string | Yes | The problem they faced | "Losing clients to missed follow-ups" |
| `results` | list | Yes | Measurable outcomes | ["34% more deals", "$73k recovered"] |
| `quotes` | list | No | Customer quotes | ["It changed our business"] |

---

## Steps

### Step 1: Customer Context
**Action:** Establish the customer's "ordinary world" — who they are, what they do, their situation before.
**Output:** 1-2 paragraphs of context.

### Step 2: Challenge Deep-Dive
**Action:** Describe the problem from the customer's perspective. Include both external problem (measurable) and internal frustration (emotional).
**Output:** Problem statement with emotional depth.

### Step 3: Discovery & Guide Moment
**Action:** How did the customer find the solution? Position the brand as the guide that appeared at the right moment.
**Output:** Discovery narrative.

### Step 4: Implementation Story
**Action:** Describe the transformation process — not just "they bought it" but the experience of change.
**Output:** Process narrative with specific moments.

### Step 5: Results Section
**Action:** Present measurable results with context.
- Lead with the most impressive metric
- Include before/after comparison
- Add customer quote after numbers
- Show both quantitative AND qualitative impact
**Output:** Results block with metrics and quotes.

### Step 6: New Normal & CTA
**Action:** Show the customer's new state. End with a call-to-action that invites the reader to start their own journey.
**Output:** Closing section with CTA.

### Step 7: Self-Review
**Action:** Verify case study quality.
- [ ] Hero's Journey structure present
- [ ] Specific numbers in results (%, $, time)
- [ ] Customer quotes included (2+)
- [ ] Challenge from customer's perspective
- [ ] Both quantitative and qualitative results
- [ ] CTA present
**Output:** Quality pass/fail.

---

## Veto Conditions

- **VETO:** No measurable results → "Case studies without numbers are testimonials. Provide specific metrics."
- **VETO:** No customer perspective → "Writing about a customer without their voice is marketing, not a case study."
- **VETO:** Brand as hero → "The customer overcame the challenge — your product was the tool, not the hero."

---

## Output Format

Reference: `templates/case-study-tmpl.md`

---

## Completion Criteria

- [ ] Customer context established
- [ ] Challenge described with emotional depth
- [ ] Discovery/guide moment present
- [ ] Implementation process shown
- [ ] Results with specific metrics
- [ ] Customer quotes (2+)
- [ ] CTA flows naturally

---

*Task Version: 1.0 — story-chief-case-study*
