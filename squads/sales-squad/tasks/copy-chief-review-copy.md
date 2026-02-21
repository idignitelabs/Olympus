# Task: Review & Score Existing Copy

**Task ID:** copy-chief-review-copy
**Version:** 1.0
**Purpose:** Audit existing copy against persuasion frameworks and provide actionable improvement recommendations
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `copy_text` | string | Yes | The copy to review | Full text or URL |
| `copy_type` | enum | Yes | Type of copy | sales-page, email, ad, landing-page |
| `target_audience` | string | Yes | Who the copy targets | "SaaS founders" |
| `conversion_goal` | string | Yes | What the copy should achieve | "Free trial signups" |
| `current_metrics` | object | No | Current performance data | { conversion_rate: "1.2%", bounce_rate: "78%" } |

---

## Steps

### Step 1: Copy Ingestion
**Action:** Read and parse the copy. Identify all structural elements (headline, subheads, body sections, CTAs, proof elements).
**Output:** Structural breakdown of the copy.

### Step 2: Awareness Level Assessment
**Action:** Determine what Schwartz awareness level the copy is targeting vs what it SHOULD target.
**Output:** Current vs recommended awareness level with justification.

### Step 3: Framework Alignment Check
**Action:** Identify which framework (if any) the copy follows. Check for completeness.
```
AIDA: Is Attention → Interest → Desire → Action present and in order?
PAS:  Is Problem → Agitate → Solution complete?
PASTOR: Are all 6 elements present?
None: Copy lacks structural framework (common problem)
```
**Output:** Framework alignment score (1-10).

### Step 4: Element-by-Element Scoring
**Action:** Score each copy element on a 1-10 scale.

| Element | Check | Score |
|---------|-------|-------|
| Headline | Specific? Benefit-driven? Curiosity? | /10 |
| Opening Hook | Grabs in 2 sentences? | /10 |
| Benefit Clarity | Benefits > features 3:1? | /10 |
| Social Proof | Present? Credible? Near CTA? | /10 |
| Objection Handling | Top 3 objections addressed? | /10 |
| Risk Reversal | Guarantee present? | /10 |
| CTA | Single? Clear? Action-oriented? | /10 |
| Urgency/Scarcity | Present? Genuine? | /10 |
| Scannability | Subheads, bullets, bold? | /10 |
| Voice Consistency | Matches audience language? | /10 |

**Output:** Detailed scorecard with per-element commentary.

### Step 5: Critical Issues Identification
**Action:** Identify the top 3 conversion killers — the changes that would produce the highest lift.
**Output:** Prioritized fix list with expected impact.

### Step 6: Rewrite Recommendations
**Action:** For each critical issue, provide a before/after rewrite example.
**Output:** Side-by-side comparisons showing the fix.

### Step 7: Deliver Audit Report
**Action:** Compile full audit using report format.
**Output:** Complete copy audit report.

---

## Veto Conditions

- **VETO:** No copy provided → "Cannot review air. Please paste the copy or provide a URL."
- **VETO:** Copy type not identified → "Need to know what kind of copy this is to score it correctly."
- **VETO:** No target audience specified → "Copy quality is relative to the audience. Who is this written for?"

---

## Output Format

```markdown
# Copy Audit Report
**Date:** {date}
**Copy Type:** {type}
**Audience:** {audience}

## Executive Summary
{1-3 sentence verdict}

## Overall Score: {X}/10

## Awareness Level Assessment
{Current vs recommended}

## Element Scorecard
{Table with scores}

## Top 3 Conversion Killers
{Prioritized issues}

## Rewrite Recommendations
{Before/after examples}

## Action Plan
{Ordered fix list by impact}
```

---

## Completion Criteria

- [ ] Copy fully read and parsed
- [ ] Awareness level assessed
- [ ] Framework alignment checked
- [ ] All 10 elements scored
- [ ] Top 3 issues identified with priority
- [ ] Rewrite examples provided
- [ ] Full audit report delivered

---

*Task Version: 1.0 — copy-chief-review-copy*
