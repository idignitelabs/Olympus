# Task: Run Product-Market Fit Test

**Task ID:** run-pmf-test
**Version:** 1.0
**Purpose:** Measure Product-Market Fit using the Sean Ellis survey method and the 40% disappointment threshold
**Specialist:** @sean-ellis
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product_name` | string | Yes | Name of the product being tested | "Gestao Ignite", "IgniteFlow" |
| `target_segment` | string | Yes | Which user segment to survey | "active users, logged in at least once in past 30 days" |
| `survey_channel` | enum | Yes | How the survey will be distributed | in-app, email, link, intercom |
| `sample_size_target` | number | No | Desired number of responses (minimum 40 recommended) | 100 |
| `current_user_base` | number | No | Total active users available for survey | 500 |
| `product_category` | string | No | Market category for context | "project management SaaS", "e-commerce platform" |

---

## Steps

### Step 1: Survey Design
**Action:** Design the Sean Ellis PMF survey using the canonical question set. Do not modify the core PMF question — it must be asked verbatim to enable benchmark comparison.
```
Core PMF Question (MANDATORY, verbatim):
"How would you feel if you could no longer use [Product Name]?"
  A) Very disappointed
  B) Somewhat disappointed
  C) Not disappointed (it's not that useful)
  D) N/A — I no longer use [Product Name]

Supplementary questions (recommended):
Q2: "What type of person do you think would benefit most from [Product Name]?"
    (open-text → reveals who the product is for in users' own words)

Q3: "What is the main benefit you receive from [Product Name]?"
    (open-text → reveals perceived core value)

Q4: "How can we improve [Product Name] for you?"
    (open-text → reveals gaps and opportunities)
```
**Output:** Final survey copy ready for distribution, with all questions and answer options.

### Step 2: Survey Distribution
**Action:** Configure and launch the survey to the target_segment via the selected survey_channel. Define distribution rules: only active users, exclude churned users, set response window (recommend 7–14 days).
```
Distribution checklist:
- [ ] Segment: active users (at least 1 login in past 30 days)
- [ ] Exclude: trial users in first 48 hours (too early to judge)
- [ ] Exclude: churned/cancelled users
- [ ] Set response deadline
- [ ] Configure reminder for non-responders (day 4 and day 7)
- [ ] Track response rate daily
```
**Elicit:** Confirm target segment definition and channel with user before launch.
**Output:** Distribution configuration summary, launch confirmation, daily response tracking table.

### Step 3: Data Collection & Quality Check
**Action:** Monitor survey responses. Pause collection if response quality is low. Ensure minimum viable sample (40 responses required for reliable signal).
```
Quality checks:
- Minimum responses: 40 (Ellis benchmark)
- Flag speeders: completion time < 30 seconds
- Flag straight-liners: same answer to all questions
- Monitor response rate: aim for >15% of invites
```
**Output:** Response dataset with quality flags. Go/no-go decision on data sufficiency.

### Step 4: PMF Score Analysis
**Action:** Calculate the PMF score and compare to the 40% threshold.
```
PMF Score = (Count of "Very disappointed" responses) / (Total valid responses) × 100

Interpretation:
  Score >= 40%  → Strong PMF signal. Product has found its market.
  Score 25–39%  → Weak PMF. Some fit exists but not yet strong enough.
  Score < 25%   → No PMF. Significant pivot or repositioning needed.

Segment analysis:
  - Compute score by user cohort (acquisition channel, plan tier, industry)
  - Identify which subsegment has highest PMF score → your beachhead
```
**Output:** PMF score, benchmark comparison, segment breakdown table, confidence interval.

### Step 5: Qualitative Analysis
**Action:** Analyze open-text responses from Q2, Q3, Q4 to identify patterns.
```
Q2 Analysis — "Who benefits most?":
  - Extract job titles, use cases, industries most mentioned
  - Identify the ideal customer profile in users' own language

Q3 Analysis — "Main benefit":
  - Cluster responses into themes (time savings, cost reduction, simplicity, etc.)
  - The most common benefit = your core value proposition anchor

Q4 Analysis — "How to improve":
  - Cluster pain points and feature requests
  - Prioritize by frequency and segment alignment
```
**Output:** Theme clusters for each open question with representative quotes and frequency counts.

### Step 6: Recommendations
**Action:** Synthesize quantitative and qualitative findings into a PMF action plan.
```
If PMF >= 40%:
  - Double down on what "very disappointed" users value most
  - Use their language in messaging (Q2 and Q3 answers)
  - Remove friction for the beachhead segment
  - Scale acquisition in channels that bring similar users

If PMF 25–39%:
  - Identify the subsegment with highest score → focus there
  - Redesign onboarding to accelerate time-to-value for that segment
  - Test messaging changes using Q3 language

If PMF < 25%:
  - Consider product pivot or repositioning
  - Identify who gave "very disappointed" → are they a viable segment?
  - Run customer discovery interviews with high-score users
```
**Output:** PMF report with score, findings, segment recommendations, and next steps.

---

## Veto Conditions

- **VETO:** Fewer than 40 valid responses → "Sample size insufficient. PMF score is not statistically reliable below 40 responses. Extend collection window or expand target segment."
- **VETO:** Core PMF question wording changed → "The Ellis method requires verbatim question wording to enable benchmarking. Do not paraphrase."
- **VETO:** Survey sent to new users (< 1 week) → "New users cannot assess PMF. Restrict to users with at least 2 weeks of active usage."

---

## Output Format

PMF Report with: score, benchmark comparison, segment breakdown, qualitative themes, recommendations.

---

## Quality Criteria

- [ ] Core PMF question used verbatim
- [ ] Survey distributed only to qualifying active users
- [ ] Minimum 40 valid responses collected
- [ ] PMF score calculated and compared to 40% threshold
- [ ] Score segmented by at least 2 user dimensions
- [ ] Qualitative themes identified from all open-text questions
- [ ] Clear recommendation provided based on score range
- [ ] Beachhead segment identified (highest PMF subsegment)
- [ ] So What validation passed (`checklists/so-what-validation.md`)

---

*Task Version: 1.0 — run-pmf-test*
