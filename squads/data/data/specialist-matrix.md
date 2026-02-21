# Specialist Routing Matrix

**Document ID:** MATRIX-001
**Version:** 1.0
**Purpose:** Map incoming questions, analysis requests, and tasks to the correct specialist based on topic, tier, and decision criteria
**Owner:** @data-chief / Data Intelligence Squad
**Updated:** 2026-02-21

---

## Overview

The Data Intelligence Squad operates with a tiered specialist model. When a request arrives, the data-chief routes it to the correct specialist using this matrix. Tier 0 specialists handle foundational analysis that other specialists build upon. Tier 1 specialists operationalize those foundations. Tier 2 specialists communicate results and create reporting frameworks.

---

## Tier System

| Tier | Role in Squad | Specialists | When to Engage |
|------|--------------|-------------|----------------|
| Tier 0 | Foundation Analysis | @peter-fader, @sean-ellis | First — before operationalization or reporting |
| Tier 1 | Operationalization | @nick-mehta, @david-spinks, @wes-kao | After Tier 0 framework is established |
| Tier 2 | Communication & Reporting | @avinash-kaushik | After Tier 1 metrics are defined |

**Routing Rule:** When multiple tiers are needed, activate them sequentially: Tier 0 → Tier 1 → Tier 2. Do not skip tiers.

---

## Specialist Profiles

### @peter-fader
**Role:** Customer Centricity, CLV, and RFM Expert
**Tier:** 0
**Institution:** Wharton School of Business
**Core Frameworks:** BG/NBD model, Pareto/NBD, Customer-Based Corporate Valuation (CBCV)
**Primary Tasks:**
- `tasks/calculate-clv.md`
- `tasks/segment-rfm.md`

**Signature Principle:**
> "Not all customers are created equal. The most valuable companies are built around the most valuable customers."

---

### @sean-ellis
**Role:** Growth Hacking, PMF, and North Star Metric Expert
**Tier:** 0
**Context:** Coined "growth hacking"; designed the 40% PMF test; created the AARRR framework (alongside Dave McClure)
**Core Frameworks:** Sean Ellis PMF Survey, AARRR Funnel, ICE Scoring, North Star Metric methodology
**Primary Tasks:**
- `tasks/run-pmf-test.md`
- `tasks/define-north-star.md`
- `tasks/run-growth-experiment.md`

**Signature Principle:**
> "A product has product-market fit when at least 40% of users say they would be very disappointed if they could no longer use it."

---

### @nick-mehta
**Role:** Customer Success, Health Score, and Churn Prevention Expert
**Tier:** 1
**Context:** CEO of Gainsight; pioneer of the Customer Success discipline
**Core Frameworks:** DEAR Framework (Disposition, Engagement, Adoption, ROI), Customer Health Score, Churn Risk Scoring
**Primary Tasks:**
- `tasks/design-health-score.md`
- `tasks/predict-churn.md`

**Collaboration Pattern:** Activates after @peter-fader defines customer segments (CLV tiers inform health score weighting for enterprise vs. SMB).

**Signature Principle:**
> "The goal of Customer Success is to make customers successful — not just satisfied. Success prevents churn better than any playbook."

---

### @david-spinks
**Role:** Community Strategy and Community Health Metrics Expert
**Tier:** 1
**Context:** Founder of CMX Hub; leading authority on community-led growth
**Core Frameworks:** SPACES Framework (Sense of belonging, Participation, Access, Content, Events, Support)
**Primary Tasks:**
- `tasks/measure-community.md`

**Collaboration Pattern:** Activates after @sean-ellis defines growth strategy (community is a growth and retention lever within the AARRR model).

**Signature Principle:**
> "A community is not an audience. An audience listens; a community participates. Measure participation, not headcount."

---

### @wes-kao
**Role:** Learning Design, Cohort-Based Course, and Educational Outcomes Expert
**Tier:** 1
**Context:** Co-creator of the Cohort-Based Course (CBC) model; co-founded Maven
**Core Frameworks:** CBC Design Principles, Bloom's Taxonomy for Learning Objectives, Completion Rate Engineering
**Primary Tasks:**
- `tasks/design-learning-outcomes.md`

**Collaboration Pattern:** Activates when a product includes an educational or training component. Community (SPACES) and learning outcomes (CBC) work together for community-led learning products.

**Signature Principle:**
> "Transformation is the product. Information is just the vehicle. Design for what learners will do differently — not what they will know."

---

### @avinash-kaushik
**Role:** Digital Analytics, Attribution, and Measurement Strategy Expert
**Tier:** 2
**Context:** Author of "Web Analytics 2.0" and "Web Analytics: An Hour a Day"; Google Analytics Evangelist; creator of the DMMM framework
**Core Frameworks:** Digital Marketing & Measurement Model (DMMM), So What test, Multi-touch Attribution
**Primary Tasks:**
- `tasks/build-attribution.md`
- `tasks/create-dashboard.md`

**Collaboration Pattern:** Activates last — after all Tier 0 and Tier 1 metrics are defined. Kaushik's role is to communicate results from all other specialists in a decision-ready format.

**Signature Principle:**
> "If you can't explain the So What of a metric in one sentence and name what changes when it moves, remove the metric."

---

## Question-to-Specialist Routing Matrix

### By Question Type

| Question / Request | Primary Specialist | Supporting Specialist | Task File |
|-------------------|-------------------|-----------------------|-----------|
| "What is the lifetime value of our customers?" | @peter-fader | @avinash-kaushik (reporting) | `calculate-clv.md` |
| "How do we segment customers by value?" | @peter-fader | @nick-mehta (health score) | `segment-rfm.md` |
| "Do we have product-market fit?" | @sean-ellis | — | `run-pmf-test.md` |
| "What should our North Star Metric be?" | @sean-ellis | @avinash-kaushik (DMMM) | `define-north-star.md` |
| "How do we run a growth experiment?" | @sean-ellis | @avinash-kaushik (reporting) | `run-growth-experiment.md` |
| "How do we know if a customer is healthy?" | @nick-mehta | @peter-fader (CLV tiers) | `design-health-score.md` |
| "Which customers are at risk of churning?" | @nick-mehta | @peter-fader (RFM signals) | `predict-churn.md` |
| "How is our community doing?" | @david-spinks | @sean-ellis (growth context) | `measure-community.md` |
| "Are learners actually getting value from our courses?" | @wes-kao | @david-spinks (community) | `design-learning-outcomes.md` |
| "Which marketing channels are actually driving revenue?" | @avinash-kaushik | @sean-ellis (AARRR) | `build-attribution.md` |
| "Can you build us a dashboard for the board meeting?" | @avinash-kaushik | All Tier 0 + 1 specialists | `create-dashboard.md` |

---

### By Keyword / Topic

| Keyword / Topic | Specialist | Task |
|----------------|------------|------|
| CLV, Customer Lifetime Value, LTV | @peter-fader | `calculate-clv.md` |
| RFM, Recency, Frequency, Monetary | @peter-fader | `segment-rfm.md` |
| Customer segmentation, value tiers | @peter-fader | `segment-rfm.md` |
| Customer centricity, profitable customers | @peter-fader | `calculate-clv.md` |
| PMF, Product-Market Fit, Sean Ellis test | @sean-ellis | `run-pmf-test.md` |
| 40% threshold, disappointed users | @sean-ellis | `run-pmf-test.md` |
| North Star Metric, NSM | @sean-ellis | `define-north-star.md` |
| AARRR, pirate metrics, growth funnel | @sean-ellis | `run-growth-experiment.md` |
| ICE score, growth experiment, A/B test | @sean-ellis | `run-growth-experiment.md` |
| Activation, retention, referral | @sean-ellis | `run-growth-experiment.md` |
| Health score, customer health | @nick-mehta | `design-health-score.md` |
| DEAR framework | @nick-mehta | `design-health-score.md` |
| Churn, churn risk, churn prediction | @nick-mehta | `predict-churn.md` |
| At-risk accounts, churn signals | @nick-mehta | `predict-churn.md` |
| Playbook, intervention, CSM | @nick-mehta | `predict-churn.md` |
| Community health, community metrics | @david-spinks | `measure-community.md` |
| SPACES framework | @david-spinks | `measure-community.md` |
| Participation, sense of belonging | @david-spinks | `measure-community.md` |
| Learning outcomes, learning objectives | @wes-kao | `design-learning-outcomes.md` |
| CBC, cohort-based course | @wes-kao | `design-learning-outcomes.md` |
| Completion rate, course engagement | @wes-kao | `design-learning-outcomes.md` |
| Attribution, multi-touch attribution | @avinash-kaushik | `build-attribution.md` |
| DMMM, Digital Marketing Measurement | @avinash-kaushik | `build-attribution.md` |
| So What, metric validation | @avinash-kaushik | `create-dashboard.md` |
| Dashboard, executive dashboard, KPI report | @avinash-kaushik | `create-dashboard.md` |
| Last-click, first-click, data-driven attribution | @avinash-kaushik | `build-attribution.md` |

---

## Collaboration Flows

### Flow 1: Full Customer Intelligence Stack

```
Request: "Help us understand our customers and build a retention system"

Step 1: @peter-fader
  → Run calculate-clv.md
  → Run segment-rfm.md
  → Output: CLV tiers, RFM segments

Step 2: @nick-mehta
  → Run design-health-score.md (uses CLV tiers to weight signals by segment)
  → Run predict-churn.md (uses RFM signals as churn indicators)
  → Output: Health score model, churn risk scoring, intervention playbooks

Step 3: @avinash-kaushik
  → Run create-dashboard.md (summarizes CLV, health scores, churn risk)
  → Apply So What test to all health metrics
  → Output: Executive dashboard + CS operations view
```

### Flow 2: Growth & Community System

```
Request: "We want to grow faster and build a stronger community"

Step 1: @sean-ellis
  → Run run-pmf-test.md (validate we have PMF before scaling)
  → Run define-north-star.md (align team on the growth metric)
  → Run run-growth-experiment.md (design first growth experiment)
  → Output: PMF score, North Star Metric, experiment backlog

Step 2: @david-spinks
  → Run measure-community.md (measure community health via SPACES)
  → Output: Community health score, participation metrics, action plan

Step 3: @avinash-kaushik
  → Run build-attribution.md (which channels drive growth and community?)
  → Run create-dashboard.md (growth + community metrics in one view)
  → Apply So What test to all growth and community metrics
  → Output: Attribution model, growth dashboard
```

### Flow 3: Learning Product Optimization

```
Request: "Our cohort course has a 42% completion rate. How do we improve it?"

Step 1: @wes-kao
  → Run design-learning-outcomes.md
  → Analyze completion barriers, design engagement triggers
  → Output: Learning outcome framework, engagement trigger calendar

Step 2: @david-spinks (if community is part of the course)
  → Run measure-community.md (SPACES applied to course community)
  → Output: Community health within the learning product

Step 3: @sean-ellis (if testing new interventions)
  → Run run-growth-experiment.md (ICE-score and test engagement trigger ideas)
  → Output: Prioritized experiment backlog for course optimization

Step 4: @avinash-kaushik
  → Run create-dashboard.md (completion rate, engagement, outcome metrics)
  → Output: Learning performance dashboard
```

---

## Decision Criteria Summary

| If the question is about... | Start here | Then involve... |
|---------------------------|------------|----------------|
| Who our best customers are | @peter-fader | @nick-mehta, @avinash-kaushik |
| Whether we have fit with the market | @sean-ellis | @avinash-kaushik |
| How to grow faster | @sean-ellis | @david-spinks, @avinash-kaushik |
| Whether customers are healthy or at risk | @nick-mehta | @peter-fader |
| Whether our community is thriving | @david-spinks | @sean-ellis |
| Whether our education product works | @wes-kao | @david-spinks |
| Which channels are driving results | @avinash-kaushik | @sean-ellis |
| What to put in the executive report | @avinash-kaushik | All Tier 0 + 1 |

---

*Specialist Routing Matrix v1.0 — Data Intelligence Squad*
*Maintained by: @data-chief*
