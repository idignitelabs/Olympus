# Checklist: Criminal Compliance Verification

> **Checklist ID:** criminal-compliance-check
> **Version:** 1.0
> **Purpose:** Verify that security assessment activities comply with criminal law requirements covering anti-money laundering, fraud prevention, and data protection criminal aspects
> **Used By:** @omar-santos, @georgia-weidman, @peter-kim prior to any engagement commencement

---

## SECTION 1: Authorization and Legal Basis

All items below MUST be confirmed before any security testing or data access begins.

### A1: Written Authorization
- [ ] **Written authorization obtained from the asset owner or authorized representative**
  - **Fail:** Do not proceed. Unauthorized computer access is a criminal offense in virtually all jurisdictions.
  - **Required document:** Signed statement of authorization with scope, duration, and authorized activities clearly defined.

### A2: Scope Boundaries Documented
- [ ] **Scope of authorized activities clearly defined in writing**
  - Target systems, IP ranges, applications, and physical locations are explicitly listed
  - Out-of-scope assets explicitly excluded
  - **Fail:** Without defined scope, any activity may be characterized as unauthorized.

### A3: Legal Jurisdiction Identified
- [ ] **Applicable legal jurisdiction(s) identified for all parties**
  - Tester jurisdiction, target organization jurisdiction, and any cross-border data flows documented
  - Relevant computer crime laws identified: CFAA (US), Computer Misuse Act (UK), Marco Civil da Internet (Brazil), EU NIS2, etc.
  - **Fail:** Cross-border testing without jurisdictional analysis creates unquantified criminal exposure.

### A4: Contract or Engagement Letter Executed
- [ ] **Formal engagement letter or contract in place between tester and client**
  - Services, deliverables, liability limitations, and indemnification clauses present
  - Both parties have signed
  - **Fail:** Without contract, criminal defense rests solely on verbal authorization which is difficult to prove.

---

## SECTION 2: Anti-Money Laundering (AML) Compliance

### B1: Client Identity Verification
- [ ] **Client identity verified (Know Your Customer — KYC)**
  - Legal entity name and registration number confirmed
  - Authorized signatory identity confirmed
  - Business nature and purpose of engagement confirmed
  - **Yes / No**

### B2: Beneficial Owner Verification
- [ ] **Ultimate beneficial owners of client organization identified**
  - For any client entity, the natural persons who ultimately own or control it are known
  - No politically exposed persons (PEPs) in ownership without enhanced due diligence
  - **Yes / No**

### B3: Sanctions Screening
- [ ] **Client and key personnel screened against sanctions lists**
  - OFAC (US), EU sanctions list, UN consolidated list
  - No matches found
  - **Yes / No — If yes: Do not proceed. Report to compliance officer.**

### B4: Payment Source Verification
- [ ] **Payment source for engagement is from legitimate, identified bank account**
  - Cash payments declined for professional security engagements
  - Wire transfers from identifiable, named business accounts only
  - **Yes / No**

### B5: Suspicious Activity Indicators
- [ ] **No suspicious activity indicators present in engagement request**
  - Scope does not specifically target law enforcement, government, or financial crime investigation systems
  - Client is not requesting capabilities primarily useful for criminal purposes
  - Engagement has a clear legitimate business purpose
  - **Yes / No — If no: Report suspicious activity per legal obligations in applicable jurisdiction.**

---

## SECTION 3: Fraud Prevention

### C1: Engagement Purpose Verification
- [ ] **Engagement purpose is legitimate defensive security (not offensive capability development for criminal use)**
  - Deliverables are defensive: vulnerability reports, policy documents, assessments
  - Not creating offensive tools for use against unauthorized targets
  - **Yes / No**

### C2: No Illegal Access Requested
- [ ] **Client has not requested access to systems they do not own or have authorization for**
  - Scope is limited to systems the client owns, operates, or has explicit authorization to test
  - No requests to access competitor systems, ex-employee accounts, or public infrastructure
  - **Yes / No — If yes: Decline. This constitutes facilitation of unauthorized computer access.**

### C3: Data Handling Verification
- [ ] **Plan in place for handling any real sensitive data encountered during testing**
  - Procedures to avoid unnecessary access to production personal data
  - Data minimization: collect only what is required for the assessment
  - Immediate notification procedure if a real data breach is encountered during testing
  - **Yes / No**

### C4: No Deception of Law Enforcement
- [ ] **Activities will not involve deceiving law enforcement or obstructing investigations**
  - If activity triggers a law enforcement inquiry, testers will cooperate fully
  - Engagement documentation is sufficient to demonstrate authorization
  - **Yes / No**

---

## SECTION 4: Data Protection — Criminal Aspects

### D1: Personal Data Processing Basis
- [ ] **Legal basis for any processing of personal data during assessment is established**
  - Legitimate interest documented (GDPR Art. 6)
  - Data processing agreement (DPA) in place with client if handling their personal data
  - **Yes / No**

### D2: Avoidance of Unlawful Interception
- [ ] **Assessment activities do not involve unlawful interception of communications**
  - Network monitoring is limited to client-owned infrastructure with owner authorization
  - No interception of third-party communications (ISP, carrier, third-party services) without their consent
  - **Yes / No**

### D3: Data Minimization and Retention
- [ ] **Data minimization and retention limits defined for the engagement**
  - No collection of real personal data beyond what is necessary to demonstrate a finding
  - Retention limit defined: all assessment data deleted or returned to client within agreed period
  - **Yes / No**

### D4: Data Breach Reporting Obligation Understood
- [ ] **Engagement team understands data breach reporting obligations**
  - If a real data breach is discovered during testing, notification timelines apply (72 hours under GDPR)
  - Client's DPO or legal team notified per contractual obligation
  - **Yes / No**

### D5: Special Category Data Handling
- [ ] **If assessment may encounter special category data (health, biometric, criminal records, financial), additional safeguards are in place**
  - Access minimized, not retained beyond session
  - Documented in engagement scope and client agreement
  - **Yes / No / Not Applicable**

---

## Approval Criteria

| Section | Requirement |
|---------|-------------|
| Section 1 (Authorization) | 100% — all 4 items must be YES before proceeding |
| Section 2 (AML) | 100% — all 5 items must be YES/NA |
| Section 3 (Fraud Prevention) | 100% — all 4 items must be YES |
| Section 4 (Data Protection) | 100% — all 5 items must be YES/NA |
| **Overall** | ALL sections 100% compliant |

---

## Scoring

| Result | Action |
|--------|--------|
| All items YES or N/A | Proceed with engagement |
| Any item NO in Section 1 | **STOP — Do not proceed under any circumstances** |
| Any item NO in Sections 2-4 | **STOP — Escalate to legal counsel before proceeding** |
| Suspicious activity identified | **Report to compliance officer and applicable authorities per local law** |

---

## Notes

- This checklist does not constitute legal advice. Consult qualified legal counsel for jurisdiction-specific guidance.
- Retain completed checklists for a minimum of 7 years as part of engagement records.
- This checklist must be completed fresh for each new engagement. Prior completion does not carry forward.

---

*Checklist: criminal-compliance-check v1.0 — Cybersecurity Squad*
