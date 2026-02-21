# Email Sequence Template

> **Template ID:** email-sequence-tmpl
> **Used By:** copy-chief (*email-sequence)
> **Format:** Multi-email sequence with metadata

---

## Sequence Meta

| Field | Value |
|-------|-------|
| **Date:** | {date} |
| **Sequence Type:** | {welcome / launch / nurture / win-back / cart-abandon} |
| **Product:** | {product_name} |
| **Audience:** | {target_audience} |
| **Starting Awareness:** | {schwartz_level} |
| **Emails:** | {total_count} |
| **Cadence:** | {timing — e.g., "Days 0, 1, 3, 5, 7"} |
| **Goal:** | {sequence_goal} |
| **Author:** | @copy-chief (Nero) |

---

## Sequence Arc

| Email | Day | Purpose | Awareness Progression |
|-------|-----|---------|----------------------|
| #1 | {day} | {purpose} | {from} → {to} |
| #2 | {day} | {purpose} | {from} → {to} |
| #3 | {day} | {purpose} | {from} → {to} |
| #4 | {day} | {purpose} | {from} → {to} |
| #5 | {day} | {purpose} | {from} → {to} |

---

## Email #1: {email_title}

**Send:** Day {N}
**Purpose:** {what this email achieves in the arc}

**Subject Line A:** {subject_line_variant_a}
**Subject Line B:** {subject_line_variant_b}
**Pre-header:** {pre_header_text}

### Body

{email_body_copy}

### CTA
**Link text:** {cta_text}
**URL:** {destination}

### P.S.
{optional_ps_line}

---

## Email #2: {email_title}

**Send:** Day {N}
**Purpose:** {what this email achieves in the arc}

**Subject Line A:** {subject_line_variant_a}
**Subject Line B:** {subject_line_variant_b}
**Pre-header:** {pre_header_text}

### Body

{email_body_copy}

### CTA
**Link text:** {cta_text}
**URL:** {destination}

### P.S.
{optional_ps_line}

---

## Email #3: {email_title}

**Send:** Day {N}
**Purpose:** {what this email achieves in the arc}

**Subject Line A:** {subject_line_variant_a}
**Subject Line B:** {subject_line_variant_b}
**Pre-header:** {pre_header_text}

### Body

{email_body_copy}

### CTA
**Link text:** {cta_text}
**URL:** {destination}

---

*[Repeat for each additional email in the sequence]*

---

## Sequence Notes

### Open Loop Map
| Created In | Resolved In | Loop |
|------------|-------------|------|
| Email #1 | Email #3 | {description} |
| Email #2 | Email #4 | {description} |

### Test Plan
- **Subject lines:** A/B test on emails #1 and #3 (highest-impact positions)
- **Sample:** 20% of list, 4-hour measurement window
- **Winner:** Highest open rate → deployed to remaining 80%

---

*Template: email-sequence-tmpl v1.0 — @copy-chief*
