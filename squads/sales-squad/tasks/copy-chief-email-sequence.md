# Task: Create Email Sequence

**Task ID:** copy-chief-email-sequence
**Version:** 1.0
**Purpose:** Create a multi-email sales, launch, or nurture sequence with subject lines, body copy, and CTAs
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `sequence_type` | enum | Yes | Type of sequence | welcome, launch, nurture, win-back, cart-abandon |
| `product` | string | Yes | What is being sold/promoted | "SaaS analytics tool" |
| `audience` | string | Yes | Who receives the emails | "Free trial users who haven't converted" |
| `num_emails` | number | No | Number of emails (default: 5-7) | 6 |
| `goal` | string | Yes | Sequence goal | "Convert free trial to paid" |
| `awareness_level` | enum | No | Starting awareness level | solution-aware |
| `available_proof` | list | No | Testimonials, case studies, data | ["92% retention rate"] |

---

## Steps

### Step 1: Sequence Strategy
**Action:** Define the persuasion arc across the full sequence.
```
Welcome:      Trust → Value → Proof → Offer
Launch:       Anticipation → Education → Social Proof → Open Cart → Urgency → Close
Nurture:      Value → Value → Story → Value → Soft Pitch
Win-back:     We miss you → What changed → Special offer → Last chance
Cart-abandon: Reminder → Objection handle → Urgency → Final offer
```
**Output:** Sequence map with purpose per email.

### Step 2: Subject Line Generation
**Action:** Write 2-3 subject line variants per email. Apply headline formulas adapted for inbox.
- Keep under 50 characters for mobile
- Use curiosity, benefit, or urgency
- Avoid spam trigger words
- Include pre-header text
**Output:** Subject lines + pre-headers for each email.

### Step 3: Email Body Copy (per email)
**Action:** Write each email following the sequence arc.
- Open with hook or continuation from previous email
- One main idea per email
- Use open loops to pull reader to next email
- Include 1 CTA per email (maximum 2 if P.S. link)
- Close with personality (signature, P.S. line)
**Output:** Complete body copy for each email.

### Step 4: CTA Progression
**Action:** Design CTA progression across the sequence.
```
Email 1: Soft CTA (read, watch, explore)
Email 2-3: Medium CTA (try, start, get access)
Email 4-5: Direct CTA (buy, enroll, claim)
Email 6+: Urgency CTA (last chance, closing tonight)
```
**Output:** CTA per email with button text.

### Step 5: Timing & Cadence
**Action:** Define send schedule.
**Output:** Day-by-day send plan with time recommendations.

### Step 6: Self-Review
**Action:** Check sequence against quality criteria.
- [ ] Each email has clear subject + pre-header
- [ ] Open loops between emails
- [ ] Persuasion arc is logical (trust → proof → offer → urgency)
- [ ] CTAs escalate appropriately
- [ ] Every email provides value (not just selling)
- [ ] Final email has genuine urgency/deadline
**Output:** Quality pass/fail.

---

## Veto Conditions

- **VETO:** No sequence type defined → "Each sequence type has a completely different arc. Which type do you need?"
- **VETO:** No audience defined → "Email copy must match the reader. Who receives this sequence?"
- **VETO:** Email with no CTA → "Every email needs a next step. Even value emails should link somewhere."
- **VETO:** All emails are pitch-only → "A sequence that only sells will get unsubscribed. Add value emails."

---

## Output Format

Reference: `templates/email-sequence-tmpl.md`

---

## Completion Criteria

- [ ] Sequence strategy defined with per-email purpose
- [ ] Subject lines + pre-headers for every email
- [ ] Full body copy for every email
- [ ] CTA progression from soft to direct
- [ ] Timing and cadence defined
- [ ] Self-review checklist passed
- [ ] Delivered in template format

---

*Task Version: 1.0 — copy-chief-email-sequence*
