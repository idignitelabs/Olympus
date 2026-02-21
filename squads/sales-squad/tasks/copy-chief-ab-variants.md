# Task: Create A/B Copy Variants

**Task ID:** copy-chief-ab-variants
**Version:** 1.0
**Purpose:** Create A/B split-test copy variants with hypothesis and test plan
**Orchestrator:** @copy-chief (Nero)
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `control_copy` | string | Yes | Current copy (the control) | Full copy text |
| `element_to_test` | enum | Yes | Which element to vary | headline, CTA, opening, proof, offer |
| `hypothesis` | string | No | What you believe will improve | "Specific numbers beat vague claims" |
| `audience` | string | Yes | Target audience | "SaaS founders" |
| `success_metric` | string | Yes | How to measure winner | "Conversion rate to trial signup" |

---

## Steps

### Step 1: Control Analysis
**Action:** Analyze the existing control copy — identify its framework, strengths, and weaknesses.
**Output:** Control assessment with identified test opportunity.

### Step 2: Hypothesis Formulation
**Action:** If no hypothesis provided, generate one based on control analysis.
Format: "If we [change], then [metric] will [improve/decline] because [reason]."
**Output:** Clear, testable hypothesis.

### Step 3: Variant Creation
**Action:** Create 1-2 variant versions that test the hypothesis.
- Change ONLY the element being tested (isolate the variable)
- Keep everything else identical
- Make the change significant enough to be meaningful
**Output:** Variant(s) with highlighted changes.

### Step 4: Test Parameters
**Action:** Define test execution plan.
- Traffic split (usually 50/50 for 2 variants)
- Minimum sample size for statistical significance
- Test duration recommendation
- Primary and secondary metrics
- Confidence level target (95% standard)
**Output:** Test execution plan.

### Step 5: Decision Framework
**Action:** Define how to interpret results.
- Winner criteria (statistical significance + practical significance)
- What to do if inconclusive
- What to test next regardless of outcome
**Output:** Decision tree for post-test action.

---

## Veto Conditions

- **VETO:** No control copy provided → "Need the current version to create meaningful variants against."
- **VETO:** Testing multiple elements simultaneously → "Isolate ONE variable per test. Multiple changes = impossible to attribute results."
- **VETO:** No success metric → "Cannot test without knowing what winning looks like."

---

## Completion Criteria

- [ ] Control analyzed
- [ ] Hypothesis documented
- [ ] 1-2 variants created with isolated changes
- [ ] Test parameters defined
- [ ] Decision framework provided

---

*Task Version: 1.0 — copy-chief-ab-variants*
