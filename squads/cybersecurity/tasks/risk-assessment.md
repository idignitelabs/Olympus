# Task: Risk Assessment

**Task ID:** risk-assessment
**Version:** 1.0
**Purpose:** Perform a structured information security risk assessment covering asset inventory, threat identification, vulnerability assessment, risk calculation, and treatment planning
**Specialist:** @omar-santos
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Organization name and context | "Example Corp — B2B SaaS, 300 employees" |
| `assessment_scope` | string | Yes | Systems, processes, or business units in scope | "Customer-facing SaaS platform, internal corporate IT" |
| `risk_methodology` | enum | No | Risk calculation methodology | NIST-800-30, ISO-27005, FAIR, qualitative |
| `risk_appetite` | string | No | Organization's stated risk tolerance | "Low — we operate in regulated financial services" |
| `framework` | string | No | Framework alignment required | "ISO 27001, NIST RMF" |
| `prior_assessment` | string | No | Previous risk assessment document for baseline | "Risk-Assessment-2024-Q3.pdf" |

---

## Steps

### Step 1: Asset Inventory
**Action:** Enumerate and classify all assets in scope by their value and criticality.
- Information assets: databases, file shares, intellectual property, customer data, financial records
- System assets: servers, endpoints, network devices, cloud resources, SaaS applications
- Process assets: critical business processes dependent on IT systems
- People assets: key personnel with elevated access or specialized knowledge
- Physical assets: data centers, office facilities, hardware
- For each asset: name, type, owner, data classification (Public/Internal/Confidential/Restricted), CIA (Confidentiality/Integrity/Availability) value rating, and business criticality
- Identify crown jewels: 5-10 most critical assets whose compromise would most severely impact the organization

**Output:** Asset inventory register with classification, CIA ratings, business criticality, and identified crown jewels.

### Step 2: Threat Identification
**Action:** Identify all relevant threat sources and threat events for each asset category.
- Threat source categories: external attackers, insider threats, nation-state, partners/supply chain, natural disasters, human error
- Threat events: unauthorized access, data exfiltration, ransomware, denial of service, supply chain compromise, accidental deletion, hardware failure
- For each asset: identify which threat sources and events are relevant
- Use threat intelligence: industry-specific threat reports (ISACs, CISA advisories), prior incident history
- Reference MITRE ATT&CK for adversary-driven threats
- Assess threat source characteristics: capability, intent, targeting (opportunistic vs targeted)
- Document threat scenarios: "Threat source X uses technique Y to cause impact Z on asset A"

**Output:** Threat register with threat source, threat event, targeted assets, and threat scenario description.

### Step 3: Vulnerability Assessment
**Action:** Identify weaknesses in controls that could be exploited by identified threats.
- Assess existing controls per threat: is a control in place, and is it effective?
- Control gaps: for each threat scenario, identify missing or inadequate controls
- Technical vulnerabilities: reference vulnerability scan results, known CVEs, configuration weaknesses
- Process vulnerabilities: policy gaps, untrained personnel, weak procedures
- Physical vulnerabilities: physical access gaps, environmental control weaknesses
- Likelihood modifier: does the vulnerability significantly increase the likelihood of the threat scenario succeeding?
- Link each vulnerability to the threat scenarios it enables

**Output:** Vulnerability register with vulnerability description, type (technical/process/physical), affected assets, and linked threat scenarios.

### Step 4: Risk Calculation
**Action:** Calculate risk scores for each threat scenario using the chosen methodology.
- Qualitative method: rate Likelihood (Very Low/Low/Medium/High/Very High) and Impact (Very Low/Low/Medium/High/Very High), produce 5x5 risk matrix score
- Quantitative guidance (FAIR): estimate frequency of loss event (LEF) and loss magnitude (primary + secondary)
- Risk formula: Risk = Likelihood × Impact (qualitative), or Risk = LEF × Loss Magnitude (FAIR)
- For each risk scenario: calculate inherent risk (before controls) and residual risk (after existing controls)
- Assign risk level: Critical (must treat), High (should treat), Medium (treat in roadmap), Low (accept or monitor)
- Identify top 10 risks by residual score
- Compare residual risk levels against stated risk appetite: flag any risks exceeding appetite

**Output:** Risk register with per-scenario likelihood, impact, inherent risk, existing controls, residual risk score, risk level, and risk appetite compliance.

### Step 5: Treatment Plan
**Action:** Define a risk treatment decision and action plan for each identified risk.
- Treatment options:
  - Mitigate: implement additional controls to reduce likelihood or impact
  - Transfer: purchase cyber insurance, outsource, contractual transfer
  - Accept: formally document and sign off if risk is within appetite
  - Avoid: stop the business activity that creates the risk
- For each risk: select treatment, define specific control improvements, assign owner, set target completion date
- Prioritize treatment actions by risk level: Critical and High risks treated first
- Estimate residual risk after treatment: what will the risk level be once treatment is implemented?
- Define risk acceptance: any accepted risks require formal sign-off from appropriate risk owner (typically CISO or C-suite)
- Produce risk treatment roadmap: phased implementation aligned to security program roadmap

**Output:** Risk treatment plan with treatment decision, control improvements, owner, timeline, and estimated post-treatment residual risk. Risk acceptance register for formally accepted risks.

---

## Veto Conditions

- **VETO:** Risk assessment conducted without asset inventory → "Cannot assess risk to undefined assets. Complete asset inventory before proceeding."
- **VETO:** Risk accepted without formal sign-off from risk owner → "Risk acceptance without authorization is not documented risk management. Obtain formal approval before closing."
- **VETO:** Risks exceeding risk appetite not escalated to leadership → "Risks above tolerance must be reported to executive leadership. Escalate before treatment plan is finalized."

---

## Output

Complete risk assessment package: asset inventory, threat register, vulnerability register, risk register with scores, and risk treatment plan with ownership and timelines. Ready for board or executive risk reporting.

---

## Quality Criteria

- [ ] Asset inventory covers all in-scope systems, data, and processes
- [ ] Crown jewels (top 5-10 critical assets) identified
- [ ] Threat sources include external, internal, and supply chain categories
- [ ] Threat scenarios documented in structured format
- [ ] Vulnerabilities linked to specific threat scenarios
- [ ] Both inherent and residual risk calculated per scenario
- [ ] Risk scoring methodology consistently applied across all scenarios
- [ ] Top 10 residual risks identified and documented
- [ ] Risks exceeding risk appetite flagged for escalation
- [ ] All risk treatment decisions include owner and target date
- [ ] Risk acceptance decisions formally signed off

---

*Task Version: 1.0 — risk-assessment — @omar-santos*
