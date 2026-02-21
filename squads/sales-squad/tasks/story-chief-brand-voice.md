# Task: Define Brand Voice Guidelines

**Task ID:** story-chief-brand-voice
**Version:** 1.0
**Purpose:** Define or audit brand voice guidelines using brand archetypes and voice personality frameworks
**Orchestrator:** @story-chief (Saga)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `brand` | string | Yes | Brand name | "IgniteCRM" |
| `industry` | string | Yes | Industry/market | "SaaS for agencies" |
| `audience` | string | Yes | Primary audience | "Agency owners 30-50" |
| `existing_content` | list | No | URLs or text of current content | [website URL, email samples] |
| `competitors` | list | No | Competitors for differentiation | ["HubSpot", "Pipedrive"] |
| `values` | list | No | Brand values | ["Simplicity", "Transparency"] |

---

## Steps

### Step 1: Brand Archetype Discovery
**Action:** Identify the primary + secondary brand archetype from Jung's 12.
**Elicit:** Ask about brand personality, values, audience relationship, aspiration.
**Output:** Primary + secondary archetype with rationale.

### Step 2: Voice Personality Traits
**Action:** Define 4-5 personality traits as "We Are / We Are Not" pairs.
**Output:** Personality matrix.

### Step 3: Vocabulary Guidelines
**Action:** Create word lists — always use, never use, context-dependent.
**Output:** Brand vocabulary guide.

### Step 4: Tone Variations
**Action:** Define how voice ADAPTS (not changes) across contexts.
```
Marketing: [tone]
Support: [tone]
Social media: [tone]
Formal docs: [tone]
Error messages: [tone]
```
**Output:** Tone variation guide.

### Step 5: Do/Don't Examples
**Action:** Create 5+ real examples showing the voice in practice.
**Output:** Before/after pairs for common situations.

### Step 6: Self-Review
**Action:** Validate brand voice guide completeness.
- [ ] Archetype identified
- [ ] 4+ personality traits defined
- [ ] We Are / We Are Not pairs complete
- [ ] Vocabulary lists created
- [ ] Tone variations for 4+ contexts
- [ ] 5+ real examples with before/after
**Output:** Quality pass/fail.

---

## Veto Conditions

- **VETO:** No archetype defined → "Without an archetype, voice guidelines are arbitrary. Define the brand's identity first."
- **VETO:** No real examples → "Voice guidelines without examples are theory. Teams need to see what the voice looks and sounds like."
- **VETO:** Contradictory traits → "Brand can't be 'playful' AND 'formal'. Resolve contradictions."

---

## Output Format

Reference: `templates/brand-voice-guide-tmpl.md`

---

## Completion Criteria

- [ ] Archetype identified with rationale
- [ ] 4+ personality traits with We Are / We Are Not
- [ ] Vocabulary always/never lists
- [ ] Tone variations for 4+ contexts
- [ ] 5+ before/after examples
- [ ] Guide is actionable (team can use it immediately)

---

*Task Version: 1.0 — story-chief-brand-voice*
