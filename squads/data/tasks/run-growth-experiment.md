# Task: Run Growth Experiment

**Task ID:** run-growth-experiment
**Version:** 1.0
**Purpose:** Design, prioritize, execute, and analyze a growth experiment using the AARRR funnel and ICE scoring framework
**Specialist:** @sean-ellis
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `funnel_stage` | enum | Yes | AARRR stage being targeted | acquisition, activation, retention, referral, revenue |
| `problem_statement` | string | Yes | What metric or behavior you want to improve | "Only 23% of new users complete onboarding in week 1" |
| `experiment_idea` | string | No | Initial hypothesis or idea to test | "Simplify onboarding to 3 steps instead of 7" |
| `available_traffic` | number | No | Weekly users exposed to the experiment | 500 |
| `time_budget` | string | No | Maximum time to run the experiment | "2 weeks", "30 days" |
| `team_capacity` | enum | No | Engineering effort available | low (no-code), medium (1 sprint), high (multi-sprint) |

---

## Steps

### Step 1: Hypothesis Formation
**Action:** Structure the experiment as a formal hypothesis using the growth experiment template.
```
Hypothesis Format:
"We believe that [CHANGE/INTERVENTION]
 will cause [TARGET BEHAVIOR] to [INCREASE/DECREASE]
 for [TARGET AUDIENCE]
 because [RATIONALE/INSIGHT]."

Example:
"We believe that reducing onboarding from 7 steps to 3 steps
 will cause week-1 onboarding completion to increase by 15%
 for new free-trial users
 because user research shows step 4 has a 60% drop-off rate."
```
**Elicit:** Ask for problem_statement and experiment_idea if not provided. Help user structure their idea into the hypothesis format.
**Output:** Formal hypothesis statement with rationale documented.

### Step 2: AARRR Funnel Mapping
**Action:** Map the experiment to the AARRR funnel and identify the current funnel metrics baseline.
```
AARRR Funnel:
  Acquisition  → How users find you (CAC, traffic sources, conversion to signup)
  Activation   → First value experience (onboarding completion, aha moment rate)
  Retention    → Continued usage (D1/D7/D30 retention, churn rate)
  Referral     → Viral growth (NPS, referral rate, viral coefficient)
  Revenue      → Monetization (conversion to paid, ARPU, expansion MRR)

Identify:
- Current metric value (baseline)
- Target metric value (success threshold)
- Downstream impact estimate
```
**Output:** Funnel position documented with current baseline and target.

### Step 3: ICE Scoring
**Action:** Score the experiment using the ICE framework to prioritize against other potential experiments.
```
ICE Score = (Impact + Confidence + Ease) / 3

Impact (1–10):
  How significant is the potential improvement if it works?
  10 = Could 2x the metric; 1 = Marginal improvement only

Confidence (1–10):
  How certain are we this will work, based on evidence?
  10 = Strong data/user research backs this; 1 = Pure gut feeling

Ease (1–10):
  How easy is this to implement given team capacity?
  10 = No-code, done in hours; 1 = Requires 2+ sprints

ICE >= 7.0  → High priority, run next
ICE 5.0–6.9 → Medium priority, queue for next cycle
ICE < 5.0   → Low priority, revisit or discard
```
**Elicit:** Ask user to provide or confirm Impact, Confidence, and Ease scores. Challenge assumptions if scores seem inflated.
**Output:** ICE scorecard with numeric scores and rationale for each dimension.

### Step 4: Experiment Design
**Action:** Define the complete experiment structure — control, variant, metrics, and statistical requirements.
```
Experiment Design Document:
  Name:              [Experiment name]
  Hypothesis:        [From Step 1]
  Funnel Stage:      [From Step 2]
  ICE Score:         [From Step 3]

  Control:           [Current state, no change]
  Variant(s):        [What changes in the test group]
  Traffic Split:     [e.g., 50/50 control/variant]

  Primary Metric:    [The one metric that determines win/loss]
  Secondary Metrics: [Guard rails — metrics that must not degrade]
  Minimum Detectable Effect (MDE): [e.g., +10% relative improvement]

  Sample Size Required: [Calculate based on baseline, MDE, alpha=0.05, power=0.80]
  Estimated Duration: [Sample size / weekly traffic]
```
**Output:** Complete experiment design document.

### Step 5: Execution Plan
**Action:** Create a step-by-step implementation plan with owners, timeline, and checkpoints.
```
Execution Checklist:
  Pre-launch:
  - [ ] Implement tracking for all metrics (primary + secondary)
  - [ ] QA the variant in staging
  - [ ] Define experiment start and end dates
  - [ ] Configure feature flag or A/B test tool
  - [ ] Brief team on the experiment (hypothesis and expected outcome)

  During:
  - [ ] Monitor daily for data quality issues (SRM check on day 1)
  - [ ] Check for sample ratio mismatch (SRM) — experiment integrity
  - [ ] Do NOT peek at results and stop early (wait for full sample)

  Post:
  - [ ] Run statistical significance test
  - [ ] Document results regardless of outcome
```
**Output:** Execution plan with assigned owners and timeline.

### Step 6: Success Metrics & Analysis Framework
**Action:** Define the exact analysis approach to be used when the experiment concludes.
```
Success Criteria:
  - Primary metric improved by >= MDE
  - Statistical significance: p < 0.05 (95% confidence)
  - No statistically significant degradation in secondary metrics
  - Sample ratio check passed (no SRM)

Analysis Steps (run at conclusion):
  1. Verify sample sizes (control vs. variant counts)
  2. Check for sample ratio mismatch
  3. Run significance test (z-test for proportions, t-test for means)
  4. Calculate relative lift and confidence interval
  5. Evaluate secondary metrics for guard rail violations
  6. Document learnings regardless of outcome (wins AND losses are valuable)

Decision Rules:
  Significant WIN    → Roll out to 100%, document, share learnings
  Significant LOSS   → Revert, document reason, re-hypothesize
  Inconclusive       → Extend with more traffic OR accept null result
  SRM detected       → Invalidate experiment, fix tracking, re-run
```
**Output:** Analysis framework ready to use at experiment conclusion. Pre-written results template.

---

## Veto Conditions

- **VETO:** No baseline metric available → "Cannot measure lift without a baseline. Instrument measurement before designing the experiment."
- **VETO:** Available traffic insufficient to reach significance in time budget → "Insufficient traffic for the proposed MDE. Either increase MDE threshold, extend timeline, or find a higher-traffic surface."
- **VETO:** Experiment targets multiple funnel stages simultaneously → "One experiment, one hypothesis. Split into separate experiments with distinct hypotheses."
- **VETO:** No tracking plan confirmed before launch → "Never launch an experiment without verified tracking. Untracked experiments produce unusable data."

---

## Output Format

Experiment Design Document + Execution Plan + Analysis Framework (all inline).

---

## Quality Criteria

- [ ] Hypothesis written in formal "We believe... will cause... because..." format
- [ ] AARRR funnel stage identified with current baseline metric
- [ ] ICE score calculated with rationale for each dimension
- [ ] Experiment has exactly one primary metric
- [ ] Secondary guard rail metrics defined
- [ ] Sample size requirement calculated
- [ ] Execution plan includes tracking verification step before launch
- [ ] Analysis framework defined before experiment runs (no post-hoc decisions)
- [ ] Statistical significance threshold set at p < 0.05
- [ ] So What validation applied to the hypothesis (`checklists/so-what-validation.md`)

---

*Task Version: 1.0 — run-growth-experiment*
