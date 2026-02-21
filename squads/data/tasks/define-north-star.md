# Task: Define North Star Metric

**Task ID:** define-north-star
**Version:** 1.0
**Purpose:** Identify and validate the single metric that best captures the core value delivered to customers and predicts long-term business growth
**Specialist:** @sean-ellis
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `business_model` | enum | Yes | How the product generates revenue | saas-subscription, marketplace, e-commerce, media, usage-based |
| `product_description` | string | Yes | What the product does and for whom | "Project management tool for remote engineering teams" |
| `current_metrics` | list | No | Metrics currently tracked by the team | ["MRR", "DAU", "churn rate", "NPS"] |
| `company_stage` | enum | No | Current company growth stage | pre-pmf, post-pmf, scaling, mature |
| `value_moment_hypothesis` | string | No | Initial hypothesis for the aha moment | "When a user completes their first project with their team" |

---

## Steps

### Step 1: Business Model Analysis
**Action:** Analyze the business model to understand the revenue mechanics and retention drivers. Map how value creation for customers connects to revenue generation for the business.
```
Business Model → Typical NSM Patterns:
  SaaS Subscription   → engagement or adoption metric (e.g., active projects, seats used)
  Marketplace         → transaction metric (e.g., GMV, successful matches)
  E-commerce          → retention/purchase metric (e.g., repeat purchase rate, orders/user)
  Media/Content       → consumption metric (e.g., articles read, watch time)
  Usage-Based         → usage metric (e.g., API calls, files processed)
  Community           → participation metric (e.g., posts per active user)
```
**Elicit:** Ask for business_model and product_description if not provided.
**Output:** Business model summary with value creation and revenue mechanics mapped.

### Step 2: Value Moment Identification
**Action:** Identify the specific moment in the user journey when the customer experiences the core value of the product (the "aha moment"). This moment is the anchor for the North Star Metric.
```
Value Moment Discovery Questions:
1. What does the user achieve when they first "get it"?
2. What action correlates with users who stay vs. users who churn?
3. What behavior do power users do more frequently than casual users?
4. If we removed one feature, what would cause the most cancellations?

Method:
- Review retention cohort data by user behavior
- Interview 5–10 power users: "When did you know this was valuable?"
- Review onboarding completion vs. 90-day retention correlation
```
**Elicit:** Present value moment discovery questions. Ask user to identify top 2–3 candidate moments.
**Output:** Documented value moment hypothesis with supporting evidence or rationale.

### Step 3: Metric Candidates
**Action:** Generate 5–8 candidate metrics that could serve as the North Star. Each must be measurable, actionable, and connected to the value moment.
```
For each candidate metric, document:
- Definition (exact formula)
- Current measurement status (tracked / not tracked / estimable)
- Relationship to revenue (leading indicator? lagging?)
- Update frequency (real-time, daily, weekly)
- Who can influence this metric (which teams)
```
**Output:** Metric candidate table with all fields populated.

### Step 4: Validation Criteria
**Action:** Evaluate each candidate metric against the North Star validation framework.
```
North Star Validation Criteria (must pass ALL):

1. Represents value delivery
   → Does it measure customer value, not just our business health?

2. Predictive of revenue
   → Does increase in this metric correlate with revenue growth?

3. Actionable by the team
   → Can product, marketing, and CS influence it directly?

4. Leading indicator
   → Does it predict future retention, not just reflect the past?

5. Understandable by everyone
   → Can a new team member explain it in one sentence?

6. Not gameable
   → Can it be inflated artificially without real value creation?
```
**Output:** Scoring table: each candidate vs. each criterion (pass/fail). Top 2–3 candidates identified.

### Step 5: North Star Selection
**Action:** Select the single North Star Metric from validated candidates. Document the decision rationale. If two candidates are equally strong, prefer the one that is more directly tied to value delivery over revenue.
```
North Star Metric Document:
- Name: [Metric Name]
- Definition: [Exact formula or counting method]
- Owner: [Team responsible]
- Update cadence: [How often measured]
- Current baseline: [Current value if known]
- Target: [6-month goal]
- Why this metric: [2–3 sentence rationale]
```
**Elicit:** Present final candidates and rationale. Ask user to confirm the selection.
**Output:** Signed-off North Star Metric definition document.

### Step 6: Supporting Metrics
**Action:** Define 3–5 supporting metrics (input metrics) that the team can influence to move the North Star. These are the "levers" — more actionable and team-specific.
```
Supporting Metrics Framework:
  North Star: [e.g., Weekly Active Projects]
    Input 1 (Acquisition):  New users who create a project in week 1
    Input 2 (Activation):   % of new users who invite a teammate
    Input 3 (Retention):    % of projects active in week 4
    Input 4 (Engagement):   Avg tasks completed per active project
    Input 5 (Expansion):    % of teams who add a second project
```
**Output:** Supporting metrics tree with definitions, owners, and current baselines.

---

## Veto Conditions

- **VETO:** Proposed NSM is a vanity metric (total signups, page views, app downloads) → "This metric can grow without delivering value. A North Star must reflect customer value."
- **VETO:** Proposed NSM is a financial metric (MRR, revenue) → "Revenue is an outcome, not a value indicator. The NSM should predict revenue, not equal it."
- **VETO:** No team can directly influence the proposed NSM → "A North Star must be actionable. If no team owns it, it cannot be moved."

---

## Output Format

North Star definition document + Supporting metrics tree. Present results using So What test (`checklists/so-what-validation.md`).

---

## Quality Criteria

- [ ] Business model analyzed and value mechanics mapped
- [ ] Value moment identified with evidence or rationale
- [ ] Minimum 5 candidate metrics generated
- [ ] All candidates evaluated against 6 validation criteria
- [ ] Single North Star selected and documented with rationale
- [ ] North Star is NOT a vanity metric or a pure financial metric
- [ ] 3–5 supporting input metrics defined with owners
- [ ] User has confirmed the final selection
- [ ] So What validation passed for the North Star (`checklists/so-what-validation.md`)

---

*Task Version: 1.0 — define-north-star*
