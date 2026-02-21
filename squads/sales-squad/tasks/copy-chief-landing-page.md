# Task: Write Landing Page Copy

**Task ID:** copy-chief-landing-page
**Version:** 1.0
**Purpose:** Write conversion-optimized landing page copy following proven section hierarchy
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product` | string | Yes | What the landing page promotes | "Free webinar on copywriting" |
| `audience` | string | Yes | Target visitor | "Freelance writers wanting to add copywriting" |
| `conversion_goal` | string | Yes | Primary action | "Webinar registration" |
| `page_type` | enum | Yes | Type of landing page | lead-gen, sales, webinar, product, waitlist |
| `awareness_level` | enum | No | Schwartz level of traffic source | solution-aware |
| `proof_elements` | list | No | Available social proof | ["500+ attendees", "4.9/5 rating"] |

---

## Steps

### Step 1: Page Architecture
**Action:** Define the section order based on page_type and awareness level.
```
Standard Landing Page Hierarchy:
1. Hero Section (headline + subhead + CTA + visual)
2. Problem Statement (pain the visitor has)
3. Solution Overview (what you offer)
4. Benefits (3-5 key benefits with icons)
5. Social Proof (testimonials, logos, numbers)
6. How It Works (3-step process)
7. Feature Details (expandable or cards)
8. More Social Proof (case study or video)
9. Offer / Pricing (with value stack)
10. FAQ (objection handling disguised as FAQ)
11. Final CTA (repeat of hero CTA with urgency)
```
**Output:** Section order customized for this page.

### Step 2: Hero Section Copy
**Action:** Write the above-the-fold content — the most critical 5 seconds.
- Headline: Specific benefit + target audience
- Subheadline: Supporting detail or remove objection
- CTA button: Action-oriented, benefit-driven
- Social proof snippet: One trust signal
**Output:** Complete hero section.

### Step 3: Body Sections Copy
**Action:** Write each section following the architecture from Step 1.
- Every section has a purpose in the persuasion arc
- Each section should be self-contained (scanners skip around)
- Use subheadings that tell the story even if body is skipped
**Output:** All body sections.

### Step 4: CTA Optimization
**Action:** Place CTAs strategically.
- After hero (immediate converters)
- After social proof (proof-driven converters)
- After FAQ (objection-cleared converters)
- Floating/sticky CTA for mobile
**Output:** CTA placement map with button copy.

### Step 5: FAQ Section (Objection Handling)
**Action:** Write 5-8 FAQs that are actually objection handlers.
**Output:** FAQ section with persuasive answers.

### Step 6: Self-Review
**Action:** Audit against landing page checklist.
- [ ] Headline is specific and benefit-driven
- [ ] Single conversion goal (no competing CTAs)
- [ ] Benefits > features
- [ ] Social proof present in 2+ locations
- [ ] Risk reversal present
- [ ] CTA above the fold
- [ ] Mobile-friendly copy length
- [ ] FAQ handles top objections
**Output:** Quality pass/fail.

---

## Veto Conditions

- **VETO:** No conversion goal → "A landing page without a clear goal is a brochure. What action should visitors take?"
- **VETO:** Multiple competing CTAs → "Landing pages need ONE goal. Choose: signup, buy, register, or download."
- **VETO:** No hero headline → "Above-the-fold is make-or-break. The headline must be written and strong."
- **VETO:** No social proof anywhere → "Landing pages without proof convert 30-50% less. Add at least one trust element."

---

## Output Format

Reference: `templates/sales-page-tmpl.md`

---

## Completion Criteria

- [ ] Page architecture defined
- [ ] Hero section with headline, subhead, CTA, proof snippet
- [ ] All body sections written
- [ ] CTAs placed at strategic points
- [ ] FAQ section handles top objections
- [ ] Self-review passed
- [ ] Delivered in template format

---

*Task Version: 1.0 — copy-chief-landing-page*
