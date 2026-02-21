# So What Validation Checklist

**Checklist ID:** SO-WHAT-001
**Version:** 1.0
**Purpose:** Validate that every metric, insight, and recommendation in a data product changes a decision, has a clear action, and tells the stakeholder what to do next
**Framework Author:** Avinash Kaushik
**Owner:** @avinash-kaushik / Data Intelligence Squad
**Usage:** Apply to every metric before including it in a dashboard, report, or recommendation

---

## The So What Principle

> "If the data doesn't change a decision, don't report it."
> — Avinash Kaushik

Data that does not drive action is decoration. This checklist ensures that every number, chart, and insight in a data product earns its place by being decision-relevant, actionable, and directionally clear.

---

## How to Use

For each metric or insight:
1. Ask and answer all three So What questions
2. If all three questions pass → the metric stays
3. If any question fails → redesign the metric or remove it
4. Document your validation in the table below

**Scoring:**
- `[x]` Pass — clear, affirmative answer
- `[!]` Borderline — answer is partial; note what needs to be clarified
- `[X]` Fail — no answer possible; metric must be redesigned or removed

---

## The Three So What Questions

### Question 1: Does this change a decision?

> "If this metric moved significantly (up or down), would any stakeholder make a different decision as a result?"

**Criteria for a PASS:**
- You can name a specific decision that changes based on this metric
- The decision is made by an identifiable person or team
- The decision is within the stakeholder's authority to make

**Common Fail Patterns:**
- "It's good to know" → Not a decision
- "It shows engagement" → What engagement decision does it drive?
- "Marketing wants it" → Which specific marketing decision does it inform?
- Vanity metrics: page views, social followers, total signups (without conversion context)

---

### Question 2: Is the action clear?

> "When this metric is in the RED zone (significantly below target), is it immediately obvious who does what next?"

**Criteria for a PASS:**
- An action is named (not "investigate" — what specifically?)
- A person or team is named as the owner of that action
- The action is achievable within the stakeholder's operating cycle
- The action is different depending on whether the metric is red vs. green

**Common Fail Patterns:**
- "We would investigate" → Not an action; what would you investigate and how?
- "The team would discuss" → Discuss what, and decide what?
- No owner named → Someone must own the action
- Same action regardless of metric direction → The metric provides no directional guidance

---

### Question 3: Does the stakeholder know the next step?

> "After seeing this metric or report, does the primary audience know exactly what to do — today, this week, this quarter?"

**Criteria for a PASS:**
- The stakeholder does not need to ask follow-up questions before acting
- The next step is time-bound (this week / this sprint / this quarter)
- The next step is specific enough to assign and track
- The report, dashboard, or analysis ends with direction, not just data

**Common Fail Patterns:**
- Report ends with charts, no synthesis or recommendation
- "We'll share this with the team" → Shared, then what?
- Multiple possible interpretations of the same metric
- Stakeholder would need another meeting before knowing what to do

---

## Validation Table

> Complete one row per metric, insight, or recommendation being validated.

| # | Metric / Insight | Q1: Changes a Decision? | Decision Named | Q2: Action Clear? | Action Named | Owner Named | Q3: Next Step Known? | Next Step | Verdict |
|---|-----------------|------------------------|----------------|-------------------|--------------|-------------|---------------------|-----------|---------|
| 1 | [Metric name] | [ ] / [!] / [X] | [Decision if Yes] | [ ] / [!] / [X] | [Action if Yes] | [Team/Person] | [ ] / [!] / [X] | [Next step] | KEEP / REDESIGN / REMOVE |
| 2 | | | | | | | | | |
| 3 | | | | | | | | | |
| 4 | | | | | | | | | |
| 5 | | | | | | | | | |
| 6 | | | | | | | | | |
| 7 | | | | | | | | | |

---

## Examples

### Example 1: Metric That Passes

| Metric | Monthly Recurring Revenue (MRR) |
|--------|--------------------------------|
| Q1: Changes a decision? | PASS — If MRR growth < 5% for 2 consecutive months, CEO activates revenue recovery plan (adjusts sales targets, approves additional paid acquisition budget) |
| Q2: Action clear? | PASS — If RED: VP Sales runs emergency pipeline review; Head of Growth doubles down on best-ROAS acquisition channels; CEO delays any non-critical hires |
| Q3: Next step known? | PASS — Dashboard shows MRR vs. target; if RED, action protocol is listed directly below the metric tile with owner names |
| Verdict | **KEEP** |

---

### Example 2: Metric That Fails

| Metric | Website Page Views |
|--------|-------------------|
| Q1: Changes a decision? | FAIL — Page views growing does not tell us if the right people are visiting. No specific decision changes based on raw page view count without conversion context. |
| Q2: Action clear? | FAIL — "More page views is good" is not an action. If page views drop, what specifically would we do? We don't know without additional context. |
| Q3: Next step known? | FAIL — Reporting page views alone leaves stakeholders with more questions, not fewer. |
| Verdict | **REMOVE or REDESIGN** as "Organic traffic → Demo conversion rate" which passes all three questions |

---

### Example 3: Metric That Needs Redesign

| Metric | Number of Active Users |
|--------|------------------------|
| Q1: Changes a decision? | BORDERLINE — "Active users" is too ambiguous. Active defined how? If "active" means "logged in once," a spike tells us nothing actionable. |
| Q2: Action clear? | FAIL — No clear action because the metric is not specific enough. |
| Q3: Next step known? | FAIL — Stakeholder would ask "active doing what?" |
| Verdict | **REDESIGN** as "% of users who complete core workflow in week 1" — this version passes all three questions |

---

## Redesign Guide

When a metric fails, use this guide to redesign it:

| Failure Pattern | Redesign Approach |
|----------------|------------------|
| Metric is too broad | Add a specific context (by channel, by segment, by funnel stage) |
| Metric is a count (not a rate) | Convert to rate or ratio (orders → conversion rate from visitors to orders) |
| Metric is a vanity metric | Replace with a metric tied to a funnel step or business outcome |
| No clear owner | Add ownership dimension (metric by team, by CSM, by channel) |
| Action is "investigate" | Define the investigation protocol up front; link to a runbook |
| Metric requires another metric to be useful | Combine into a ratio metric (e.g., CAC:LTV ratio instead of separate CAC and LTV) |

---

## Dashboard-Level So What Check

Beyond individual metrics, apply this check to the whole dashboard or report:

| Dashboard-Level Check | Status | Notes |
|-----------------------|--------|-------|
| The dashboard title or header states the core business question it answers | [ ] | |
| Every section ends with an insight sentence, not just a chart | [ ] | |
| At least one "Action Required" or "Decision Prompt" element is present | [ ] | |
| Red metrics are immediately visible (traffic light system applied) | [ ] | |
| The report can be read and acted upon in the stated time budget | [ ] | |
| No metric appears that is not in the approved KPI list | [ ] | |
| The primary audience has confirmed the dashboard answers their core question | [ ] | |

---

## Sign-Off

**Validated by:** _____________________ (must be @avinash-kaushik or delegated data lead)
**Date:** ___________
**Data Product:** [Dashboard / Report / Analysis name]
**Metrics removed:** [N]
**Metrics redesigned:** [N]
**Metrics approved:** [N]

**Final Status:** [ ] All metrics pass So What test. Report approved for distribution.

---

*So What Validation Checklist v1.0 — Data Intelligence Squad*
*Framework: Avinash Kaushik — Digital Marketing & Measurement Model (DMMM)*
