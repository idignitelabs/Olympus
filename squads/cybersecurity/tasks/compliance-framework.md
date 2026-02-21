# Task: Compliance Framework Implementation

**Task ID:** compliance-framework
**Version:** 1.0
**Purpose:** Implement a compliance framework by mapping controls, assessing gaps, building an implementation plan, and preparing for audit
**Specialist:** @omar-santos
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `framework` | string | Yes | Compliance framework(s) to implement | "ISO 27001:2022, PCI DSS 4.0, SOC 2 Type II" |
| `organization` | string | Yes | Organization name and description | "Example Corp — cloud SaaS, 200 employees" |
| `audit_timeline` | string | No | Target date for audit or certification | "Q4 2026 — ISO 27001 initial certification" |
| `current_controls` | string | No | Existing controls already in place | "SOC 2 Type I completed in 2025" |
| `scope` | string | Yes | Systems, processes, and business units in scope | "SaaS product, customer data processing, AWS cloud environment" |
| `assigned_owner` | string | Yes | Compliance program owner | "Jane Silva — VP of Security and Compliance" |

---

## Steps

### Step 1: Framework Mapping
**Action:** Map the selected compliance framework requirements to internal control categories.
- Obtain the authoritative framework document (ISO 27001:2022 Annex A, PCI DSS 4.0 requirements, SOC 2 trust criteria)
- Decompose framework into individual control requirements with unique identifiers
- Organize controls by domain: access management, encryption, incident response, change management, etc.
- Identify overlapping requirements between multiple frameworks (for organizations pursuing multiple certifications)
- Build unified control framework: single control library mapped to all relevant framework requirements
- Assign control category: technical, administrative (policy/process), or physical
- Document applicability decisions: if any controls are marked not applicable, document the justification

**Output:** Unified control framework document with control ID, description, framework mapping, control type, and applicability status.

### Step 2: Control Inventory
**Action:** Enumerate all existing security controls and map them to the framework requirements.
- Inventory all currently deployed security tools and their capabilities
- Inventory all existing security policies and procedures (with version dates and owners)
- Inventory all training programs, review cadences, and vendor management processes
- For each framework control: identify which existing tool, policy, or process satisfies it (or partially satisfies)
- Document control evidence: what artifacts prove the control is operating? (configurations, reports, logs)
- Identify control owners: who is accountable for maintaining each control?
- Build evidence library: centralized location for all control evidence artifacts

**Output:** Control inventory matrix with control ID, current implementation status, control owner, evidence type, and evidence location.

### Step 3: Gap Assessment
**Action:** Identify where current controls fall short of framework requirements.
- For each control: rate implementation level — Not Implemented, Partially Implemented, Fully Implemented
- Qualify gaps: what specifically is missing or inadequate?
- Prioritize gaps by: compliance risk (audit failure risk), security risk (actual threat exposure), implementation effort
- Identify Critical Gaps: absence of core controls that would definitely fail audit (e.g., no MFA, no incident response plan)
- Identify Minor Gaps: controls partially implemented or lacking required documentation
- Assess evidence quality: does available evidence actually demonstrate control effectiveness?
- Estimate remediation effort for each gap: hours/days, resource requirements, tool costs

**Output:** Gap assessment report with per-control status, gap description, prioritization, and remediation effort estimate.

### Step 4: Implementation Plan
**Action:** Create a detailed project plan to remediate all identified gaps before the target audit date.
- Group gaps by implementation workstream: technical controls, policy development, process implementation, training
- Create project tasks for each gap: task name, description, owner, start date, due date, dependencies
- Prioritize by audit risk: Critical Gaps in Phase 1, important gaps in Phase 2, documentation improvements in Phase 3
- Assign resource requirements: internal effort hours, external consultant needs, tool purchases
- Create project schedule: Gantt chart with milestones mapped to audit preparation timeline
- Define milestone checkpoints: internal readiness assessment 3 months before audit, mock audit 1 month before
- Identify quick wins: gaps that can be closed in a week with minimal effort

**Output:** Compliance implementation project plan with task list, owners, due dates, dependencies, and milestone schedule.

### Step 5: Audit Preparation
**Action:** Prepare the organization and evidence package for a successful audit or certification.
- Conduct internal readiness assessment: structured review of all controls against audit criteria
- Identify and close remaining open gaps from implementation plan
- Organize evidence library: clean, organized, labeled artifacts for each control ready for auditor review
- Prepare control narratives: written descriptions of how each control operates, who is responsible, and how it is monitored
- Run mock audit: have internal or external reviewer simulate the audit process with standard auditor questions
- Brief control owners: ensure each owner can speak to their controls and locate evidence quickly
- Prepare audit logistics: auditor NDA, access provisioning, interview schedule, data room setup
- Document any residual gaps with compensating controls and risk acceptance decisions

**Output:** Audit readiness package: evidence library, control narratives, internal assessment results, mock audit report, and open item log with risk acceptance decisions.

---

## Veto Conditions

- **VETO:** Framework scope not defined before starting → "Compliance work without defined scope creates unlimited liability. Define and document scope boundaries before any other step."
- **VETO:** Control owners not assigned → "Controls without owners will not be maintained. Assign owners before implementation work begins."
- **VETO:** Evidence collected more than 12 months old → "Auditors require evidence of current operating effectiveness. Collect current-period evidence."

---

## Output

Complete compliance framework implementation package: unified control framework, control inventory matrix, gap assessment report, implementation project plan, and audit readiness package with evidence library.

---

## Quality Criteria

- [ ] Framework scope formally defined and documented
- [ ] 100% of framework controls assessed (no skipped controls without documented justification)
- [ ] Every control has an assigned owner
- [ ] Evidence library organized with labeled artifacts per control
- [ ] Critical gaps identified and prioritized for immediate remediation
- [ ] Implementation plan covers all gaps with due dates and owners
- [ ] Internal readiness assessment completed before target audit date
- [ ] Mock audit conducted at least 30 days before actual audit
- [ ] Control narratives written for all significant controls
- [ ] Residual risks formally documented with risk acceptance decisions

---

*Task Version: 1.0 — compliance-framework — @omar-santos*
