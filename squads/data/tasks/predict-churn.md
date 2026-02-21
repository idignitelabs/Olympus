# Task: Predict Churn Risk

**Task ID:** predict-churn
**Version:** 1.0
**Purpose:** Build a churn risk scoring model with early warning signals, alert thresholds, and intervention playbooks to reduce involuntary and voluntary churn
**Specialist:** @nick-mehta
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `churn_definition` | string | Yes | Exact definition of a churned customer | "Customer cancelled subscription", "No renewal within 30 days of expiry" |
| `data_source` | string | Yes | Where customer behavioral data lives | "Mixpanel + CRM (Salesforce)", "Internal PostgreSQL database" |
| `churn_rate_current` | number | No | Current monthly or annual churn rate | 0.05 (5% monthly), 0.18 (18% annual) |
| `historical_window` | string | No | How far back churn history is available | "18 months", "3 years" |
| `customer_segment` | enum | No | Segment to model first | enterprise, mid-market, smb, all |
| `model_complexity` | enum | No | Modeling approach based on team capability | rule-based (default), logistic-regression, ml-model |

---

## Steps

### Step 1: Churn Signal Identification
**Action:** Identify behavioral and relationship signals that precede churn. Analyze historical churned customers to find leading indicators.
```
Churn Signal Categories:

  Product Usage Decline:
    - Login frequency drop > 50% week-over-week
    - Core feature usage drops to zero for 14+ days
    - Session duration declining 3 consecutive weeks
    - Number of active users decreasing (seat utilization)

  Support & Sentiment Signals:
    - Multiple unresolved support tickets
    - Negative NPS or CSAT score
    - Support tickets about billing or cancellation process
    - No response to CSM outreach for 14+ days
    - Key champion contact left the company

  Commercial Signals:
    - Failed payment attempt
    - Invoice overdue > 15 days
    - Contract renewal date < 90 days with no renewal conversation
    - Requested downgrade in seats or plan tier
    - License utilization < 30% of contracted seats

  Engagement Signals:
    - Did not attend QBR or rescheduled twice
    - Unsubscribed from product communications
    - Did not adopt new features announced in last 60 days
```
**Output:** Prioritized signal list with: signal name, category, data source, measurability status.

### Step 2: Data Collection & Feature Engineering
**Action:** Extract and engineer features for the churn model. Define the observation window and outcome window.
```
Observation Window:  [n] days of behavioral data used to predict churn
Outcome Window:      [m] days in the future where churn is measured

Recommended setup (SaaS B2B):
  Observation window: 30 days of behavior
  Outcome window: next 90 days (predict if they churn in 90 days)

Feature Engineering Examples:
  - logins_last_30d: count of logins in past 30 days
  - logins_trend: (logins_last_30d - logins_prev_30d) / logins_prev_30d
  - features_used_count: distinct features used in past 30 days
  - days_since_last_login: integer (recency)
  - open_tickets_count: current open support tickets
  - nps_score_last: most recent NPS score (0–10)
  - days_to_renewal: days until contract renewal date
  - seat_utilization_pct: active_users / licensed_seats

Label:
  churned_in_90d: 1 (churned) or 0 (retained)
```
**Output:** Feature dataset schema with: feature name, type, description, and source. Sample dataset (first 5 rows).

### Step 3: Risk Scoring Model
**Action:** Build the churn risk scoring model based on the selected model_complexity.
```
Rule-Based Model (model_complexity = rule-based):
  Define risk thresholds per signal:
    - If days_since_last_login > 21        → +30 risk points
    - If logins_trend < -0.50              → +20 risk points
    - If open_tickets_count > 3            → +15 risk points
    - If days_to_renewal < 60             → +15 risk points
    - If nps_score_last < 7               → +10 risk points
    - If seat_utilization_pct < 0.30      → +10 risk points

  Risk Zones:
    High Risk   → score >= 50
    Medium Risk → score 25–49
    Low Risk    → score < 25

Logistic Regression (model_complexity = logistic-regression):
  - Train logistic regression on labeled historical data
  - Output: churn probability per customer (0.0–1.0)
  - Feature importance: rank signals by coefficient magnitude
  - Evaluate: AUC-ROC, precision, recall on held-out test set

ML Model (model_complexity = ml-model):
  - Use gradient boosting (XGBoost or LightGBM)
  - SHAP values for explainability per customer
  - Cross-validation (5-fold)
  - Evaluate: AUC-ROC, precision at top-decile, recall
```
**Elicit:** Ask user to confirm model_complexity based on available data team capabilities.
**Output:** Trained model or rule set. Model performance metrics. Feature importance ranking.

### Step 4: Alert Thresholds
**Action:** Define the alert system for proactive CS intervention based on risk scores.
```
Alert Configuration:

  CRITICAL Alert (immediate action required):
    Trigger: High Risk customer + renewal in < 60 days
    Response: CSM + CS Manager alerted within 2 hours
    Escalation: VP CS notified if no action in 24 hours

  HIGH Alert (action required this week):
    Trigger: Customer moves from Medium to High Risk zone
    Response: CSM outreach within 2 business days
    Escalation: CS Manager if no customer response in 5 days

  MEDIUM Alert (monitor closely):
    Trigger: Customer enters Medium Risk zone
    Response: CSM adds to weekly monitoring list
    Escalation: If no improvement in 14 days → escalate to HIGH

  Positive Alert (expansion opportunity):
    Trigger: Customer moves from Medium/High to Low Risk
    Response: CSM initiates expansion conversation within 7 days
```
**Output:** Alert threshold configuration table. Integration spec for CRM/CS platform notifications.

### Step 5: Intervention Playbooks
**Action:** Create step-by-step intervention playbooks for each risk level.
```
High Risk Intervention Playbook:
  Owner: CSM + CS Manager
  Timeline: Contact within 24 hours
  Steps:
    1. Internal triage: which signal(s) triggered High Risk?
    2. Pull account history: recent interactions, tickets, NPS
    3. Executive outreach (not CSM): "strategic partnership call"
    4. Discovery call: understand root cause of disengagement
    5. Custom success plan: 30/60/90 day milestones
    6. Weekly internal review with CS Manager
    7. Loop in AE if expansion or renewal risk is commercial

Medium Risk Intervention Playbook:
  Owner: CSM
  Timeline: Outreach within 5 business days
  Steps:
    1. Review which dimension dropped (product, relationship, commercial)
    2. Personalized email or call: "checking in, noticed X"
    3. Offer targeted resource: training, template, success story
    4. Set a specific next step with the customer (date/time)
    5. Log interaction and set 14-day follow-up reminder

Involuntary Churn (Failed Payment) Playbook:
  Owner: Finance + CSM
  Timeline: Contact within 48 hours of failure
  Steps:
    1. Automated payment failure notification (first 24 hours)
    2. CSM personal outreach (not automated) if not resolved in 24h
    3. Offer payment plan or short extension if needed
    4. Escalate to Finance for write-off decision at 30 days
```
**Output:** Three intervention playbooks with owners, timelines, and sequenced steps.

### Step 6: Monitoring Dashboard
**Action:** Define the churn risk monitoring dashboard for the CS team, including views, metrics, and update frequency.
```
Dashboard Sections:

  Overview (daily update):
    - Total High Risk accounts: count + % of base
    - New alerts today: # of new Medium and High Risk accounts
    - Accounts recovered this week: moved from High/Medium to Low
    - Churn rate this month vs. last month

  Account Risk Table (sortable, filterable):
    Columns: Account Name, Segment, Risk Score, Risk Zone,
             Top Risk Signal, CSM Owner, Renewal Date, Days in Zone

  Trend Charts (weekly):
    - Risk score distribution over time
    - Churn predictions vs. actual churn (model validation)
    - Top churn signals by frequency

  CSM Performance (monthly):
    - Accounts saved from High Risk: # and ARR
    - Average time to intervene after alert
    - Intervention success rate by playbook
```
**Output:** Dashboard specification document ready for implementation by @dev.

---

## Veto Conditions

- **VETO:** No historical churn data available → "Cannot train or validate a churn model without labeled historical examples. Define churn first, then collect 3+ months of data before modeling."
- **VETO:** Churn definition is ambiguous or undefined → "Churn model cannot be built without a precise, agreed-upon churn definition. Resolve definition first."
- **VETO:** No product usage data available → "Usage data is the strongest churn predictor. Instrument product analytics before building a churn model."

---

## Output Format

Churn risk model documentation + Alert threshold configuration + Intervention playbooks + Dashboard spec.
Reference: `templates/health-score-tmpl.md` (reuse health score structure for scoring model section).

---

## Quality Criteria

- [ ] Churn definition documented and agreed upon
- [ ] At least 5 churn signals identified and validated as measurable
- [ ] Feature engineering schema documented
- [ ] Scoring model defined (rule-based, regression, or ML)
- [ ] Model performance evaluated with appropriate metrics
- [ ] Alert thresholds defined for Critical, High, Medium, and Positive
- [ ] Intervention playbook created for High Risk and Medium Risk
- [ ] Involuntary churn (failed payment) playbook included
- [ ] Dashboard specification complete with all sections
- [ ] Data quality gate checklist passed (`checklists/data-quality-gate.md`)

---

*Task Version: 1.0 — predict-churn*
