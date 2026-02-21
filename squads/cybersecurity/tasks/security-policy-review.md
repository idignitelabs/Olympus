# Task: Security Policy Review

**Task ID:** security-policy-review
**Version:** 1.0
**Purpose:** Review, update, and formalize the organization's security policy suite to ensure coverage, accuracy, and alignment to current risks and frameworks
**Specialist:** @omar-santos
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Organization name | "Example Corp" |
| `policy_library_path` | string | No | Location of existing policy documents | "SharePoint: /Security/Policies/" |
| `framework` | string | No | Framework to align policies to | "ISO 27001:2022, NIST CSF 2.0, CIS Controls v8" |
| `compliance_requirements` | string | No | Regulatory requirements affecting policy content | "GDPR, HIPAA, PCI DSS" |
| `last_review_date` | string | No | When policies were last formally reviewed | "March 2024" |
| `policy_owner` | string | Yes | Person responsible for policy program | "Jane Silva — CISO" |
| `review_scope` | string | No | Specific policies to review, or 'all' | "All, or: Acceptable Use, Incident Response, Access Control" |

---

## Steps

### Step 1: Policy Inventory
**Action:** Enumerate all existing security policies and assess their current state.
- Collect all existing security policy documents from all locations (SharePoint, network drives, email attachments)
- Inventory each document: title, version, last review date, owner, approval status, location
- Identify the complete set of policies required by the chosen framework (e.g., ISO 27001 mandated documents)
- Mark gaps: required policies that do not exist
- Mark stale policies: policies not reviewed in more than 12 months (or per stated review cycle)
- Assess accessibility: are policies easily findable by employees?
- Assess policy vs procedure distinction: are operational details separated from policy statements?

**Output:** Policy inventory register with document title, version, date, owner, status (current, stale, missing), and location.

### Step 2: Gap Analysis Against Framework
**Action:** Identify which security domains lack adequate policy coverage.
- Map each existing policy to relevant framework controls and compliance requirements
- For each framework domain, identify whether adequate policy coverage exists:
  - Information Security Program and Governance
  - Acceptable Use and Asset Management
  - Access Control and Identity Management
  - Cryptography and Data Protection
  - Physical and Environmental Security
  - Incident Response and Business Continuity
  - Supplier and Third-Party Management
  - Human Resources Security and Security Awareness
  - Vulnerability and Change Management
  - Audit, Logging, and Monitoring
- Document gap rationale: why the gap exists and what risk it creates
- Identify conflicting policies: policies that contradict each other or have overlapping scope

**Output:** Policy gap analysis matrix with framework domain, required policies, existing policies, gap description, and risk rating.

### Step 3: Policy Drafting
**Action:** Draft new policies and update outdated policies to close identified gaps.
- For each gap or outdated policy: select appropriate policy template
- Policy structure: purpose, scope, policy statements, roles and responsibilities, enforcement, exceptions process, review cycle, revision history
- Writing standards: clear, concise, actionable — avoid ambiguity; state "shall" for mandatory requirements, "should" for recommendations
- Align policy statements to framework requirements and compliance obligations
- Ensure consistency of terminology across all policies
- Include policy exception process: how can business units request exceptions with documented risk acceptance?
- Reference related procedures, standards, and guidelines (but keep policy statements high-level)
- Version new drafts as "Draft v1.0" with date and author

**Output:** Updated and new policy drafts ready for stakeholder review.

### Step 4: Stakeholder Review
**Action:** Conduct structured review of policy drafts with relevant business stakeholders.
- Distribute policy drafts to relevant reviewers: business unit leaders, HR, Legal, IT operations, internal audit
- Conduct review meeting or async comment period (typically 2 weeks)
- Collect feedback: practical feasibility, legal accuracy, operational impact, missing use cases
- Adjudicate conflicting feedback: document resolution rationale
- Revise policies based on accepted feedback
- Flag irreconcilable conflicts between security requirements and business needs for CISO decision
- Prepare final draft versions for approval

**Output:** Stakeholder review notes, conflict resolution log, and revised final draft policy documents.

### Step 5: Approval Workflow
**Action:** Execute the formal policy approval process and publish approved policies.
- Route final drafts through defined approval chain: policy owner → department head → CISO → Executive (per organizational authority matrix)
- Obtain documented signatures or electronic approvals with date
- Update version number to approved version (e.g., v1.0 or 2.1)
- Publish to authoritative policy repository accessible to all employees
- Notify affected employees of new or updated policies
- Update the policy inventory register with approval dates and next review dates
- Set calendar reminders for annual policy review cycle
- Archive superseded policy versions for audit trail

**Output:** Approved policy library with all documents signed, published, versioned, and scheduled for next review. Notification sent to employees.

---

## Veto Conditions

- **VETO:** Policies approved without Legal review where regulatory obligations exist → "Policies with GDPR, HIPAA, or other legal implications must be reviewed by Legal before approval."
- **VETO:** Policies not accessible to employees → "A policy that employees cannot find is not an effective policy. Publish to accessible location before marking complete."
- **VETO:** Policy approved without defined owner → "Every policy must have a named owner responsible for maintenance and review. Assign owner before approval."

---

## Output

Complete policy review deliverables: policy inventory register, gap analysis, updated and new policy documents (approved and signed), published policy library, and next review schedule.

---

## Quality Criteria

- [ ] Policy inventory covers all locations (SharePoint, network drives, email repositories)
- [ ] Gap analysis maps to selected framework requirements
- [ ] All gaps assigned a risk rating
- [ ] New policy drafts follow consistent template and structure
- [ ] Policy language uses clear "shall/should" distinction
- [ ] Each policy includes exception process
- [ ] Stakeholder review includes Legal and HR at minimum
- [ ] All policies have named owners
- [ ] Formal approval documented with signatures or electronic approval
- [ ] Policies published to accessible centralized repository
- [ ] Annual review dates scheduled for all policies

---

*Task Version: 1.0 — security-policy-review — @omar-santos*
