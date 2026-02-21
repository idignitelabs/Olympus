# Task: Security Program Design

**Task ID:** security-program-design
**Version:** 1.0
**Purpose:** Design a comprehensive organizational security program from current state assessment through roadmap creation, aligned to NIST CSF or ISO 27001
**Specialist:** @omar-santos
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Organization name and brief description | "Example Corp — 500-person B2B SaaS company" |
| `industry` | string | Yes | Industry sector | "Financial Services, Healthcare, Technology" |
| `current_security_maturity` | enum | No | Self-assessed current security maturity | initial, developing, defined, managed, optimizing |
| `framework_preference` | enum | No | Preferred security framework | NIST-CSF, ISO-27001, SOC2, CIS-Controls, CMMC |
| `compliance_requirements` | string | No | Regulatory or contractual compliance needs | "PCI DSS 4.0, HIPAA, GDPR" |
| `budget_range` | string | No | Approximate annual security budget | "$500K–$1M" |
| `team_size` | string | No | Current security team headcount | "3 full-time security staff" |
| `risk_appetite` | enum | No | Organization's stated risk tolerance | low, medium, high |

---

## Steps

### Step 1: Current State Assessment
**Action:** Evaluate the organization's existing security capabilities against a structured framework.
- Conduct stakeholder interviews: CISO/security lead, IT leadership, executive sponsor, department heads
- Inventory existing security controls: tools deployed, policies in place, processes documented
- Assess people: security team structure, roles, skills, training programs
- Assess process: security policy coverage, incident response capability, vulnerability management maturity
- Assess technology: security toolset coverage (EDR, SIEM, IAM, PAM, DLP, GRC)
- Map current state to framework controls: what percentage of required controls are in place?
- Identify major risk areas: what are the top 5 risks with no current mitigation?
- Document findings with evidence (screenshots, policy references, tool configs)

**Output:** Current state assessment report with maturity scores per framework domain, top risk inventory, and evidence documentation.

### Step 2: Framework Selection
**Action:** Select the most appropriate security framework for the organization's context and goals.
- NIST CSF 2.0: broad applicability, outcome-focused, good for US organizations and supply chain requirements
- ISO 27001:2022: internationally recognized, audit-certifiable, good for global operations and enterprise customers
- SOC 2 Type II: US service organizations, trust criteria, used for customer assurance
- CIS Controls v8: prescriptive, prioritized, good for smaller teams needing actionable guidance
- CMMC 2.0: required for US Department of Defense contractors
- Selection criteria: compliance requirements, customer expectations, team capacity, certification goals
- Present framework options with pros/cons matrix and recommendation with rationale
- Confirm framework selection with executive sponsor

**Output:** Framework comparison matrix, recommendation with rationale, and executive sign-off confirmation.

### Step 3: Gap Analysis
**Action:** Systematically compare current state controls against the selected framework requirements.
- Map every current control to corresponding framework requirement
- For each framework requirement: assess implementation status (Not Started, Partial, Implemented, Optimized)
- Score maturity level per control domain (e.g., NIST CSF functions: Identify, Protect, Detect, Respond, Recover)
- Identify Critical Gaps: missing controls with highest risk impact
- Identify Quick Wins: missing controls that are low effort and high impact
- Identify Compliance Gaps: controls required for stated compliance frameworks
- Quantify the gap: percentage of framework requirements met, by domain
- Visualize gap analysis: radar chart by domain, heat map by control category

**Output:** Gap analysis report with per-control status, domain maturity scores, critical gap list, quick win list, and radar chart visualization.

### Step 4: Roadmap Creation
**Action:** Create a phased, prioritized security improvement roadmap aligned to business objectives.
- Phase 1 (0-6 months — Foundation): Critical gaps and quick wins, immediate risk reduction
- Phase 2 (6-18 months — Core Controls): High-priority framework requirements, compliance-driven controls
- Phase 3 (18-36 months — Optimization): Remaining framework requirements, automation, advanced capabilities
- For each initiative: name, description, controls addressed, resources required, estimated cost, priority
- Map initiatives to risk reduction: which top risks does each initiative address?
- Identify dependencies: which initiatives must complete before others begin?
- Resource plan: headcount requirements, tool procurement, training needs per phase
- Create visual roadmap (timeline/Gantt format by phase and quarter)

**Output:** Phased security roadmap with initiative descriptions, resource requirements, timeline, risk reduction mapping, and visual timeline.

### Step 5: Metrics Definition
**Action:** Define key performance indicators (KPIs) and key risk indicators (KRIs) to measure program effectiveness.
- Leading indicators (predict future risk): patch cadence, vulnerability age, training completion rate, phishing simulation click rate
- Lagging indicators (measure past outcomes): mean time to detect (MTTD), mean time to respond (MTTR), number of incidents per quarter, audit findings
- Executive metrics (board-level): risk exposure trend, program spend vs risk reduction, compliance posture score
- Operational metrics (team-level): open vulnerabilities by severity, alert-to-ticket ratio, SOC SLA compliance
- Framework maturity metrics: maturity score per domain, control coverage percentage trend
- For each metric: name, definition, measurement method, data source, target value, reporting frequency
- Define reporting cadence: weekly operational metrics, monthly management metrics, quarterly board metrics

**Output:** Security metrics framework with KPI/KRI definitions, measurement methods, targets, and reporting cadence schedule.

---

## Veto Conditions

- **VETO:** No executive sponsor confirmed → "Security program design without executive sponsorship will not succeed. Confirm sponsor before proceeding."
- **VETO:** Current state assessment conducted without interviewing leadership → "Self-assessment by security team alone produces blind spots. Executive and business unit input is required."
- **VETO:** Roadmap created without resource plan → "A roadmap without resources is a wish list. Include headcount, budget, and tool requirements per phase."

---

## Output

Complete security program design package: current state assessment, framework selection rationale, gap analysis with maturity scores, phased roadmap with resource plan, and metrics framework. Ready for executive presentation.

---

## Quality Criteria

- [ ] Current state assessment includes input from at least 3 stakeholder groups
- [ ] Framework selection rationale documented and approved by executive sponsor
- [ ] Gap analysis covers 100% of selected framework requirements
- [ ] Quick wins identified (achievable within 30 days)
- [ ] Roadmap spans at least 3 phases over 24-36 months
- [ ] Each roadmap initiative includes resource estimate and priority
- [ ] Risk reduction mapped to business impact for each initiative
- [ ] Minimum 10 KPIs/KRIs defined with measurement methods
- [ ] Both leading and lagging indicators included in metrics framework
- [ ] Executive presentation deck prepared from roadmap and metrics

---

*Task Version: 1.0 — security-program-design — @omar-santos*
