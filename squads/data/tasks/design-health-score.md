# Task: Design Customer Health Score

**Task ID:** design-health-score
**Version:** 1.0
**Purpose:** Design a composite customer health score using the DEAR framework to predict churn risk and expansion opportunity
**Specialist:** @nick-mehta
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product_type` | string | Yes | Description of the product and delivery model | "B2B SaaS project management tool" |
| `customer_segment` | enum | Yes | Which customer tier to design for | enterprise, mid-market, smb, all |
| `available_signals` | list | No | Data signals currently available | ["login frequency", "feature usage", "support tickets", "NPS"] |
| `churn_definition` | string | No | How churn is defined for this business | "Non-renewal at contract end", "Cancellation within 30 days" |
| `scoring_output` | enum | No | Format of the final health score | 0-100-scale (default), red-yellow-green, letter-grade |
| `existing_crm` | string | No | CRM or CS platform where score will live | "Salesforce", "HubSpot", "Gainsight", "Totango" |

---

## Steps

### Step 1: Signal Identification
**Action:** Identify all available data signals that correlate with customer health, organized by signal category. Validate which signals are actually measurable with current data infrastructure.
```
Signal Categories:
  Product Usage:
    - Login frequency (DAU/WAU/MAU)
    - Feature adoption breadth (# of key features used)
    - Core workflow completion rate
    - API call volume (if applicable)
    - Session depth and duration

  Support & Relationship:
    - Open support tickets (volume and severity)
    - Average ticket resolution time
    - Escalation frequency
    - Executive sponsor engagement
    - Last meaningful conversation date

  Satisfaction:
    - NPS score and trend
    - CSAT on support interactions
    - Sentiment from QBR/check-in notes

  Business & Commercial:
    - Payment status (on-time, delayed, disputed)
    - Contract renewal date proximity
    - Expansion / contraction in seats or usage
    - Invoiced vs. contracted usage (over/under)
    - Champion turnover (key contact left)
```
**Elicit:** Present the signal list. Ask user to confirm which signals are currently available and measured.
**Output:** Validated signal inventory: available, partially available, not available.

### Step 2: DEAR Framework Application
**Action:** Map all available signals to the four DEAR dimensions.
```
DEAR Framework:
  D — Disposition
      Customer's sentiment and relationship quality
      Signals: NPS, CSAT, QBR outcomes, executive engagement,
               champion presence, payment behavior

  E — Engagement
      Depth and frequency of interaction with the product and team
      Signals: login frequency, support contact rate, response time
               to CS outreach, attendance at training/webinars

  A — Adoption
      Breadth and depth of feature and workflow usage
      Signals: feature adoption rate, core workflow completion,
               # of active users vs. licensed seats, API usage

  R — ROI
      Evidence that the customer is achieving measurable business value
      Signals: stated ROI from QBRs, usage of reporting features,
               business outcomes tracked in the platform, case study eligibility
```
**Output:** DEAR dimension table with each available signal mapped to its dimension.

### Step 3: Weight Assignment
**Action:** Assign percentage weights to each DEAR dimension and to individual signals within each dimension. Weights should reflect predictive importance for churn in the specific business context.
```
Weight Assignment Guidelines:
  - Total across all 4 dimensions must sum to 100%
  - Within each dimension, individual signals must sum to 100%
  - Higher weight = stronger churn predictor in this context

Suggested starting weights (B2B SaaS):
  D — Disposition:  25%
  E — Engagement:   25%
  A — Adoption:     30%
  R — ROI:          20%

  Adjust based on:
  - Business model (usage-based → A weighted higher)
  - Sales cycle (relationship-driven → D weighted higher)
  - Customer success maturity (less data → fewer signals, higher per-signal weight)
```
**Elicit:** Present suggested weights and rationale. Ask user to confirm or adjust based on business judgment.
**Output:** Finalized weight matrix: dimension weights + individual signal weights within each dimension.

### Step 4: Scoring Model Definition
**Action:** Define the mathematical model to compute the composite health score from signals and weights.
```
Scoring Model:

1. Normalize each signal to 0–100 scale:
   - Quantitative signals: (value / max_value) × 100
   - Categorical signals: map to score (e.g., NPS 9-10=100, 7-8=60, <7=20)
   - Binary signals: present=100, absent=0

2. Compute dimension score:
   Dimension_Score = Σ (signal_score × signal_weight_within_dimension)

3. Compute composite health score:
   Health_Score = Σ (dimension_score × dimension_weight)

4. Apply score range:
   0–100 scale: direct output
   Red/Yellow/Green: Red=0–39, Yellow=40–69, Green=70–100
   Letter Grade: A=85–100, B=70–84, C=55–69, D=40–54, F=0–39
```
**Output:** Scoring formula documented with worked example using sample customer data.

### Step 5: Threshold Definition
**Action:** Define the alert thresholds that trigger CS team actions based on score changes.
```
Threshold Framework:
  Score Drop Alerts:
    - Any customer drops > 15 points in 7 days       → Immediate alert
    - Enterprise customer drops into Red zone          → Escalation required
    - NPS anchor goes from 9-10 to < 7                → Champion at risk

  Absolute Score Thresholds:
    - Score < 40 (Red)     → Churn risk playbook activated
    - Score 40–69 (Yellow) → Active monitoring + check-in
    - Score >= 70 (Green)  → Monitor for expansion signals

  Positive Thresholds (expansion signals):
    - Score moves from Yellow to Green                → Expansion conversation
    - Score > 85 (Green+)                             → Case study / referral ask
    - R dimension score > 80                          → QBR opportunity
```
**Output:** Threshold definition table with trigger conditions and response actions.

### Step 6: Playbook Creation
**Action:** Create action playbooks for each health zone (Red, Yellow, Green). Each playbook defines who does what, when, and how.
```
Red Zone Playbook (Score < 40):
  Owner: CSM + CS Manager
  Timeline: Action within 24 hours of entering Red
  Steps:
    1. Internal escalation call with CS Manager
    2. Executive outreach within 48 hours (not CSM — use CS VP or AE)
    3. Root cause investigation (which DEAR dimension drove the drop?)
    4. Custom recovery plan with 30-day milestones
    5. Weekly internal review until score returns to Yellow

Yellow Zone Playbook (Score 40–69):
  Owner: CSM
  Timeline: Proactive outreach within 5 business days
  Steps:
    1. CSM-initiated check-in (call or email)
    2. Review adoption signals — identify underused features
    3. Offer targeted training or resource
    4. Set a 30-day improvement goal with customer
    5. Update in CRM with next action date

Green Zone Playbook (Score >= 70):
  Owner: CSM
  Focus: Maintain and expand
  Steps:
    1. Quarterly Business Review (QBR) scheduling
    2. Identify expansion opportunity (seats, features, users)
    3. Request case study or testimonial if score > 85
    4. Referral program invitation
```
**Output:** Three playbooks (Red, Yellow, Green) with defined owners, timelines, and steps.

---

## Veto Conditions

- **VETO:** Fewer than 3 measurable signals available → "Insufficient data signals to build a reliable health score. Instrument product analytics first."
- **VETO:** No product usage signal included → "Product usage is the strongest churn predictor. A health score without usage data is unreliable."
- **VETO:** Weights do not sum to 100% → "Weight assignment error. All dimension weights must total exactly 100%."

---

## Output Format

Reference: `templates/health-score-tmpl.md`

---

## Quality Criteria

- [ ] Signal inventory validated against current data infrastructure
- [ ] All signals mapped to DEAR dimensions
- [ ] Both dimension weights and per-signal weights assigned
- [ ] All weights sum to 100% at each level
- [ ] Scoring formula documented with worked example
- [ ] Score thresholds defined for Red, Yellow, and Green zones
- [ ] Drop-based alert thresholds defined
- [ ] Action playbooks created for all three health zones
- [ ] Each playbook has a defined owner and response timeline
- [ ] Data quality gate checklist passed (`checklists/data-quality-gate.md`)

---

*Task Version: 1.0 — design-health-score*
