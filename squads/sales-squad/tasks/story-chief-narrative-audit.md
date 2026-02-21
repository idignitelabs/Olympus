# Task: Narrative Consistency Audit

**Task ID:** story-chief-narrative-audit
**Version:** 1.0
**Purpose:** Audit existing content for narrative consistency, brand alignment, and storytelling quality
**Orchestrator:** @story-chief (Saga)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `content_samples` | list | Yes | Content to audit (URLs or text) | [homepage, about, blog posts, emails] |
| `brand_voice_guide` | string | No | Reference voice guide if exists | Path or inline |
| `brand_archetype` | enum | No | Expected archetype | "everyman" |

---

## Steps

### Step 1: Content Inventory
**Action:** Catalog all content samples by type and channel.
**Output:** Content inventory table.

### Step 2: Voice Consistency Check
**Action:** Analyze voice across all samples — is it consistent?
**Output:** Consistency score with examples of drift.

### Step 3: Narrative Structure Audit
**Action:** Check if content follows narrative structures or reads like lists/brochures.
**Output:** Structure assessment per content piece.

### Step 4: Brand Alignment Check
**Action:** Compare content against archetype and voice guidelines.
**Output:** Alignment score with gaps.

### Step 5: Recommendations
**Action:** Provide prioritized improvement recommendations.
**Output:** Action plan sorted by impact.

---

## Veto Conditions

- **VETO:** No content provided → "Cannot audit without content samples."
- **VETO:** Single content piece only → "Consistency requires comparison. Provide 3+ pieces."

---

## Completion Criteria

- [ ] Content inventoried
- [ ] Voice consistency scored
- [ ] Narrative structure assessed
- [ ] Brand alignment checked
- [ ] Prioritized recommendations delivered

---

*Task Version: 1.0 — story-chief-narrative-audit*
