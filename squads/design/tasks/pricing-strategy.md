# Task: Design Pricing Strategy

**Task ID:** pricing-strategy
**Version:** 1.0
**Purpose:** Develop a value-based pricing strategy for design services
**Specialist:** @chris-do
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `service_type` | string | Yes | The design service being priced | "Brand identity design" |
| `experience_level` | enum | Yes | Designer's experience level | junior, mid, senior, expert |
| `target_client` | string | Yes | Ideal client profile | "Series A tech startups" |
| `current_rates` | string | No | Existing rates if any | "$75/hour" |
| `market` | string | No | Geographic or industry market | "US / SaaS industry" |
| `annual_revenue_goal` | number | No | Target annual revenue | 150000 |
| `capacity_hours` | number | No | Billable hours available per month | 80 |

---

## Steps

### Step 1: Value Assessment
**Action:** Quantify the business value the design service delivers to clients.
- Identify the economic outcomes design creates (revenue increase, conversion lift, cost reduction, risk mitigation)
- Research industry benchmarks: what does poor design cost vs. good design?
- Map the ROI chain: design deliverable → business outcome → financial impact
- Calculate the Value Delivered Range: minimum expected value to maximum potential value for the client
**Output:** Value Assessment document with ROI chain and Value Delivered Range.

### Step 2: Service Packaging
**Action:** Structure services into clear, buyable packages.
- Audit all services currently offered (or planned)
- Group into logical tiers: Entry (access), Core (transformation), Premium (partnership)
- Define what is included/excluded in each package
- Name packages based on client outcome, not designer activity (e.g., "Brand Launch" not "Logo + Guidelines")
- Set anchor: highest tier should make the middle tier feel reasonable
**Output:** Service Package Menu with 3 tiers, inclusions, and outcome-based naming.

### Step 3: Pricing Model Selection
**Action:** Select the optimal pricing model(s) for each service type.
```
Hourly         → Appropriate for undefined scope, advisory work
Project-based  → Appropriate for defined deliverables with clear scope
Value-based    → Appropriate when ROI is calculable and high
Retainer       → Appropriate for ongoing relationships and recurring needs
Productized    → Appropriate for repeatable, standardized services
```
- Evaluate each model against: predictability, ceiling, client perception, scope creep risk
- Select primary model and optional secondary model per service tier
- Calculate effective hourly rate for each model to ensure profitability
**Output:** Pricing Model Selection matrix with rationale per service tier.

### Step 4: Proposal Framework
**Action:** Build a repeatable proposal structure that sells value, not time.
- Open with the client's problem statement (mirroring their language)
- Present the transformation: before state → after state
- Introduce packages with the anchor package first
- Include the investment section last (after value is established)
- Add social proof, relevant case study, and process overview
- Include terms: payment schedule, revision policy, IP transfer
**Output:** Proposal Framework template with section-by-section guidance.

### Step 5: Negotiation Preparation
**Action:** Prepare for common pricing objections and negotiation scenarios.
- Document top 5 pricing objections with scripted responses:
  - "Your price is too high"
  - "Can you do it cheaper?"
  - "We have a limited budget"
  - "Another designer offered half the price"
  - "Can we pay you in equity?"
- Define the negotiation floor: minimum acceptable terms
- Define trade-off moves: what to remove from scope if price must drop
- Practice the silence technique: state the price, stop talking
**Output:** Negotiation Preparation Guide with objection scripts and floor terms.

---

## Output

A complete Design Pricing Strategy Package containing:
1. Value Assessment with ROI Chain
2. Service Package Menu (3 tiers)
3. Pricing Model Selection Matrix
4. Proposal Framework Template
5. Negotiation Preparation Guide

---

## Quality Criteria

- [ ] Value assessment is grounded in quantifiable client outcomes, not designer effort
- [ ] Service packages are named by client outcome, not designer deliverable
- [ ] Pricing model selected matches the service type and client maturity
- [ ] Effective hourly rate exceeds market minimum for the experience level
- [ ] Proposal framework presents investment AFTER establishing value
- [ ] Negotiation guide includes specific scripts, not just principles
- [ ] All packages have a clear "anchor" to make the target package feel reasonable

---

*Task Version: 1.0 — pricing-strategy*
