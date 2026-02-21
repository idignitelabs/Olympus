# Task: Vendor Security Assessment

**Task ID:** vendor-security-assessment
**Version:** 1.0
**Purpose:** Assess the security posture of third-party vendors and service providers to manage supply chain risk before and after onboarding
**Specialist:** @omar-santos
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `vendor_name` | string | Yes | Name of the vendor being assessed | "Acme Data Processing Ltd" |
| `vendor_services` | string | Yes | What services or products the vendor provides | "Processes customer PII for email delivery, has API access to production database" |
| `data_shared` | string | Yes | Types of data the vendor will access or process | "Customer PII (name, email, phone), payment data, health records" |
| `access_level` | enum | Yes | Level of access the vendor will have | none, read-only, read-write, admin, physical |
| `vendor_tier` | enum | No | Risk tier of vendor (determines assessment depth) | Tier1-Critical, Tier2-High, Tier3-Medium, Tier4-Low |
| `compliance_certifications` | string | No | Vendor's claimed certifications | "SOC 2 Type II, ISO 27001, PCI DSS QSA" |
| `contract_status` | enum | No | Current relationship status | prospective, renewing, incident-review |

---

## Steps

### Step 1: Vendor Questionnaire
**Action:** Send a structured security questionnaire to the vendor and collect responses.
- Select questionnaire template appropriate to vendor tier and data sensitivity:
  - Tier 1 (Critical): full CAIQ (Cloud Security Alliance), SIG Lite + custom questions
  - Tier 2 (High): SIG Lite or VSA (Vendor Security Alliance) standard questionnaire
  - Tier 3/4 (Medium/Low): abbreviated questionnaire focused on top risk areas
- Core questionnaire domains: data protection, access management, incident response, business continuity, encryption, vulnerability management, sub-processor management
- Send questionnaire with 10-business-day response deadline
- Assign vendor liaison and primary contact for the assessment
- Track response completeness: flag unanswered questions for follow-up
- Request supporting evidence for key controls (certificates, policies, penetration test summary)

**Output:** Completed vendor security questionnaire with all responses and supporting evidence received.

### Step 2: Evidence Collection
**Action:** Collect and validate documentary evidence of the vendor's security controls.
- Request and review current security certifications: SOC 2 Type II report (current year), ISO 27001 certificate, PCI DSS AOC
- Review penetration test summary: conducted within the past 12 months by independent third party
- Collect and review key security policies: information security policy, data protection/privacy policy, incident response plan, business continuity plan
- Request access to vendor's sub-processor list: who else handles your data?
- Verify insurance: cyber liability insurance policy with adequate coverage limits
- Check for prior data breach history: public records, breach notification databases, vendor disclosure
- Assess evidence quality: current dates, third-party validation, specificity to the vendor's environment

**Output:** Evidence package with collected artifacts, validity dates, gaps, and quality assessment per evidence type.

### Step 3: Risk Scoring
**Action:** Calculate a risk score for the vendor based on questionnaire responses, evidence quality, and exposure.
- Inherent risk score: based on data sensitivity, access level, and business criticality
- Control effectiveness score: based on questionnaire responses and evidence quality
- Scoring domains: data security, access management, incident response, business continuity, compliance posture, sub-processor risk
- Weight scoring by data exposure: vendors with access to sensitive data weighted higher on data security controls
- Calculate residual risk: inherent risk minus control effectiveness
- Assign overall risk rating: Critical, High, Medium, Low
- Identify specific risk factors that drive the rating (e.g., no MFA for admin access, no current penetration test)
- Benchmark against peer vendors in the same risk tier

**Output:** Vendor risk scorecard with domain scores, overall risk rating, key risk factors, and benchmark comparison.

### Step 4: Remediation Requirements
**Action:** Define required security improvements the vendor must implement before or after onboarding.
- Critical blockers: issues that must be resolved before any data sharing or access is granted
  - No encryption at rest or in transit for sensitive data
  - No MFA for vendor admin access to your data
  - Active security incidents unresolved
  - No SOC 2 or equivalent for Tier 1 vendors handling PII
- Required improvements: issues the vendor must remediate within a defined timeframe (typically 30-90 days)
- Recommended improvements: best practice enhancements without hard deadlines
- Document remediation requirements in vendor assessment report and proposed contract security addendum
- Define verification process: how will remediation be confirmed (re-assessment, evidence submission)?
- Establish re-assessment schedule for ongoing monitoring

**Output:** Remediation requirements document with critical blockers, required improvements, timelines, and verification method.

### Step 5: Approval Decision
**Action:** Make and document the vendor approval decision with appropriate stakeholder sign-off.
- Compile assessment summary: vendor risk rating, key findings, remediation requirements, recommended decision
- Decision options:
  - Approved: vendor meets minimum security requirements — proceed to contracting
  - Conditionally Approved: approved with mandatory remediation commitments before or shortly after onboarding
  - Rejected: vendor poses unacceptable risk — do not proceed
- Route decision through appropriate approval chain based on vendor tier:
  - Tier 1: CISO + Legal + executive sponsor approval
  - Tier 2-3: CISO or delegate approval
  - Tier 4: Security team approval
- Document risk acceptance if proceeding with known residual risks
- If approved: define ongoing monitoring cadence (annual re-assessment, event-driven review)
- If rejected: document reason and provide vendor with remediation path for future consideration
- Update vendor risk register with final decision

**Output:** Vendor approval decision document with stakeholder sign-offs, risk acceptance documentation, and ongoing monitoring plan.

---

## Veto Conditions

- **VETO:** Vendor has unresolved active data breach → "Do not approve vendor with active unresolved breach. Obtain root cause analysis and remediation confirmation first."
- **VETO:** Vendor refuses to complete questionnaire or provide evidence → "Vendor non-cooperation is itself a red flag. Escalate to procurement and legal. Consider alternative vendor."
- **VETO:** Critical blocker identified and business wants to proceed anyway → "Formal executive risk acceptance with documented residual risk required before overriding Critical blocker."

---

## Output

Complete vendor security assessment package: questionnaire responses, evidence inventory, risk scorecard, remediation requirements, and approval decision with stakeholder sign-offs. Added to vendor risk register with ongoing monitoring schedule.

---

## Quality Criteria

- [ ] Questionnaire depth matched to vendor tier and data sensitivity
- [ ] SOC 2 or equivalent certification verified as current (less than 12 months old)
- [ ] Penetration test evidence collected and verified as current
- [ ] Sub-processor list collected and reviewed
- [ ] Risk score assigned across all assessment domains
- [ ] Critical blockers explicitly listed and resolved before approval (or formally accepted)
- [ ] Remediation requirements documented with timelines
- [ ] Approval decision documented with appropriate stakeholder signatures
- [ ] Vendor added to vendor risk register
- [ ] Re-assessment schedule defined (typically annual for Tier 1/2, biennial for Tier 3)

---

*Task Version: 1.0 — vendor-security-assessment — @omar-santos*
