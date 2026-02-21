# Task: Write Brand Story

**Task ID:** story-chief-write-story
**Version:** 1.0
**Purpose:** Write a compelling brand story, origin narrative, or transformation story using proven narrative frameworks
**Orchestrator:** @story-chief (Saga)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `brand` | string | Yes | Brand or company name | "IgniteCRM" |
| `story_type` | enum | Yes | Type of story | origin, transformation, customer-journey, vision, founder |
| `audience` | string | Yes | Who reads this story | "Prospective agency clients" |
| `key_facts` | list | Yes | Real facts, moments, quotes to include | ["Founded 2022", "Lost a $15k client"] |
| `archetype` | enum | No | Brand archetype (auto-detected if not provided) | everyman, creator, hero, sage, etc. |
| `tone` | string | No | Desired emotional tone | "Warm, relatable, slightly humorous" |

---

## Steps

### Step 1: Story Discovery
**Action:** Elicit the raw material — facts, moments, emotions, quotes that form the story's foundation.
**Elicit:** Ask for 3-5 real moments or turning points. Ask: "What was the moment everything changed?"
**Output:** Raw story material organized chronologically.

### Step 2: Archetype Identification
**Action:** Identify the brand archetype (if not provided) using Jung's 12 archetypes.
```
Ruler, Creator, Sage, Innocent, Explorer, Rebel, Hero,
Magician, Everyman, Jester, Lover, Caregiver
```
**Output:** Archetype with justification and voice implications.

### Step 3: Framework Selection
**Action:** Choose narrative framework.
```
Origin story        → Hero's Journey (condensed 5-beat)
Transformation      → 3-Act Structure
Customer journey    → StoryBrand SB7
Vision/future       → Story Spine + future pacing
Founder story       → Hero's Journey (personal)
```
**Output:** Framework selected with rationale.

### Step 4: Story Architecture
**Action:** Outline the story arc before writing.
- **Setup:** Who is the protagonist? What's the ordinary world?
- **Conflict:** What disrupted the status quo? (External + Internal)
- **Turning Point:** What moment changed everything?
- **Transformation:** What was built/learned/achieved?
- **Resolution:** Where are they now? What's the new normal?
**Output:** 5-beat story outline.

### Step 5: Draft Narrative
**Action:** Write the full narrative.
- Use sensory details and specific moments
- Include real quotes where available
- Position brand as guide (not hero)
- Embed emotional truth naturally
- Write in voice matching brand archetype
**Output:** Complete story draft.

### Step 6: Self-Review
**Action:** Audit against story quality checklist.
- [ ] Protagonist is clear (not the product)
- [ ] Conflict is specific and real
- [ ] Narrative arc complete (setup → conflict → resolution)
- [ ] Emotional truth present
- [ ] Specific details used (names, numbers, moments)
- [ ] Brand is guide, not hero
- [ ] Voice matches archetype
- [ ] Key message emerges naturally
**Output:** Quality pass/fail.

---

## Veto Conditions

- **VETO:** No protagonist identified → "Every story needs a hero. Who is the protagonist — customer, founder, or team?"
- **VETO:** No conflict/tension → "A story without conflict is a press release. What problem was faced?"
- **VETO:** Brand positioned as hero → "StoryBrand rule: customer is the hero, brand is the guide. Restructure."
- **VETO:** No real facts or moments → "Stories need truth. Provide at least 3 real facts or moments to anchor the narrative."

---

## Completion Criteria

- [ ] Protagonist identified
- [ ] Archetype defined
- [ ] Framework applied
- [ ] Story arc complete with 5 beats
- [ ] Specific details and quotes included
- [ ] Emotional truth present
- [ ] Self-review passed

---

*Task Version: 1.0 — story-chief-write-story*
