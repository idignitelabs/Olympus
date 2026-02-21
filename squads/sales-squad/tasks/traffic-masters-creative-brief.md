# Task: Create Ad Creative Brief

**Task ID:** traffic-masters-creative-brief
**Version:** 1.0
**Purpose:** Create an ad creative brief for copy-chief or design team with messaging, visual direction, and CTA specs
**Orchestrator:** @traffic-masters (Blitz)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `campaign` | string | Yes | Which campaign this creative supports | "IgniteCRM Trial - Meta Q1" |
| `platform` | enum | Yes | Target platform | meta, google, linkedin, tiktok |
| `audience` | string | Yes | Target audience segment | "Lookalike 1% of paying customers" |
| `formats` | list | Yes | Ad formats needed | ["single-image", "video-15s", "carousel"] |
| `goal` | string | Yes | What the creative should achieve | "Drive trial signups" |

---

## Steps

### Step 1: Messaging Direction
**Action:** Define primary message, copy angle, and emotional trigger.
**Output:** Messaging framework (pain vs benefit vs social-proof).

### Step 2: Visual Direction
**Action:** Specify visual requirements per format.
**Output:** Visual specs (dimensions, style, must-include elements).

### Step 3: CTA Specification
**Action:** Define CTA text and destination for each variant.
**Output:** CTA table per variant.

### Step 4: Variant Matrix
**Action:** Create full matrix of variants to produce.
**Output:** Creative production matrix.

### Step 5: Handoff to copy-chief / design team
**Action:** Package brief for handoff.
**Output:** Complete creative brief document.

---

## Veto Conditions

- **VETO:** No platform specified → "Creative specs depend on platform (dimensions, format limits, character counts)."
- **VETO:** No audience for the creative → "Creative must match the audience — generic ads underperform."

---

## Completion Criteria

- [ ] Messaging direction defined
- [ ] Visual specs per format
- [ ] CTA text and destination
- [ ] Variant matrix complete
- [ ] Brief ready for handoff

---

*Task Version: 1.0 — traffic-masters-creative-brief*
