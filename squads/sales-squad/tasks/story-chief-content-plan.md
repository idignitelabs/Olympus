# Task: Create Content Strategy Plan

**Task ID:** story-chief-content-plan
**Version:** 1.0
**Purpose:** Create strategic content plan with narrative pillars, themes, and editorial calendar
**Orchestrator:** @story-chief (Saga)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `brand` | string | Yes | Brand name | "IgniteCRM" |
| `audience` | string | Yes | Primary audience | "Agency owners" |
| `goals` | list | Yes | Content goals | ["brand awareness", "lead gen", "thought leadership"] |
| `channels` | list | Yes | Distribution channels | ["blog", "email", "LinkedIn", "Instagram"] |
| `cadence` | string | No | Publishing frequency | "3x/week blog, daily social" |
| `time_horizon` | string | No | Planning period | "Q2 2026 (3 months)" |

---

## Steps

### Step 1: Audience Narrative Map
**Action:** Map audience pain points, desires, and journey stages to story opportunities.
**Output:** Audience narrative map.

### Step 2: Narrative Pillar Definition
**Action:** Define 3-5 narrative pillars that connect brand to audience.
**Output:** Pillar definitions with themes and example topics.

### Step 3: Content Mix Design
**Action:** Define content types per pillar and channel.
**Output:** Content matrix (pillar × channel × format).

### Step 4: Editorial Calendar
**Action:** Create month-by-month publishing plan.
**Output:** Calendar with dates, topics, pillars, channels, owners.

### Step 5: Story Arc Across Calendar
**Action:** Ensure the content calendar tells a bigger story — not just random posts.
**Output:** Narrative thread connecting the calendar.

---

## Veto Conditions

- **VETO:** No pillars defined → "Content without pillars is noise. Define 3-5 narrative themes first."
- **VETO:** No audience defined → "Content strategy is audience-first. Who are we speaking to?"
- **VETO:** All pillars are product-focused → "Audiences follow stories, not product catalogs. At least 1 pillar must be audience-centric."

---

## Completion Criteria

- [ ] Audience narrative map complete
- [ ] 3-5 narrative pillars defined
- [ ] Content mix per channel specified
- [ ] Editorial calendar for time horizon
- [ ] Narrative thread connecting calendar

---

*Task Version: 1.0 — story-chief-content-plan*
