# Task: Write Persuasive Sales Copy

**Task ID:** copy-chief-write-copy
**Version:** 1.0
**Purpose:** Write conversion-optimized sales copy using proven persuasion frameworks
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product` | string | Yes | What is being sold | "Online fitness coaching program" |
| `audience` | string | Yes | Who the prospect is | "Busy professionals 30-50 who want to lose weight" |
| `goal` | string | Yes | What the copy should achieve | "Drive sales page conversions" |
| `copy_type` | enum | Yes | Type of copy to write | sales-page, ad-copy, proposal, VSL-script |
| `awareness_level` | enum | No | Schwartz level (auto-detected if not provided) | unaware, problem, solution, product, most-aware |
| `tone` | string | No | Desired tone override | "Urgent but empathetic" |
| `proof_elements` | list | No | Available testimonials, data, case studies | ["347 clients served", "4.8/5 rating"] |

---

## Steps

### Step 1: Discovery & Brief Validation
**Action:** Validate all required inputs. If missing, elicit from user.
**Elicit:** Ask for product, audience, goal, copy_type if not provided.
**Output:** Complete brief document.

### Step 2: Awareness Level Classification
**Action:** Determine Eugene Schwartz awareness level of the target audience.
```
Unaware     → Prospect doesn't know they have a problem
Problem     → Knows the problem, not the solution category
Solution    → Knows solution exists, doesn't know your product
Product     → Knows your product, hasn't decided to buy
Most-Aware  → Ready to buy, needs the right deal
```
**Output:** Awareness level with justification.

### Step 3: Framework Selection
**Action:** Choose the optimal persuasion framework based on copy_type and awareness level.
```
Short copy (ads, emails)  → PAS or 4Ps
Medium copy (landing page) → AIDA
Long-form (sales page)     → PASTOR
VSL script                → PASTOR + Storytelling Arc
```
**Output:** Selected framework with rationale.

### Step 4: Headline Generation
**Action:** Write 5-10 headline variants using proven formulas:
- How-To: "How to [Desired Result] Without [Pain Point]"
- Number: "[Number] Ways to [Benefit] in [Timeframe]"
- Question: "Are You Still [Pain Point]?"
- Testimonial: "How [Person] [Achieved Result] in [Time]"
- Command: "Stop [Pain] — Start [Benefit] Today"
**Output:** Ranked headline list with best recommendation.

### Step 5: Body Copy Draft
**Action:** Write the full body copy following the selected framework.
- Apply voice_dna vocabulary (always_use terms)
- Lead with benefits, not features
- Include social proof near CTAs
- Handle top 3 objections inline
- Use future pacing to show transformation
**Output:** Complete body copy draft.

### Step 6: CTA & Offer Construction
**Action:** Create the call-to-action and offer stack.
- Single clear CTA per section
- Value stack showing total value vs price
- Risk reversal (guarantee, trial, money-back)
- Urgency element (if applicable and genuine)
**Output:** CTA block with offer stack.

### Step 7: Self-Review & Quality Check
**Action:** Audit the copy against copy-chief quality standards.
- [ ] Awareness level applied correctly
- [ ] Framework followed completely
- [ ] Headline passes the "Would I click?" test
- [ ] Benefits outnumber features 3:1
- [ ] Social proof present
- [ ] Objections addressed before CTA
- [ ] Risk reversal included
- [ ] Single clear CTA
- [ ] Formatted for scannability
**Output:** Quality score and any fixes applied.

### Step 8: Deliver Final Copy
**Action:** Present the final copy in structured format.
**Output:** Complete copy package (headline + body + CTA + proof + offer).

---

## Veto Conditions

- **VETO:** No audience defined → "Cannot write copy without knowing the prospect. Who is this for?"
- **VETO:** No product/offer defined → "Cannot write copy without knowing what we're selling."
- **VETO:** Headline not written → "Never deliver body copy without a headline — the headline IS the ad."
- **VETO:** No CTA present → "Copy without a CTA is content, not sales copy."
- **VETO:** Zero social proof → "Prospects need proof. Add at least one testimonial, data point, or case study."

---

## Output Format

Reference: `templates/sales-page-tmpl.md`

---

## Completion Criteria

- [ ] All required inputs provided or elicited
- [ ] Awareness level identified and documented
- [ ] Framework selected and applied end-to-end
- [ ] 5+ headline variants generated
- [ ] Body copy follows framework structure
- [ ] CTA with offer stack and risk reversal
- [ ] Self-review checklist all items checked
- [ ] Final copy delivered in template format

---

*Task Version: 1.0 — copy-chief-write-copy*
