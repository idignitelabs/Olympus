# Task: Application Security Code Audit

**Task ID:** appsec-code-audit
**Version:** 1.0
**Purpose:** Perform a comprehensive security audit of application source code combining automated SAST with expert manual review
**Specialist:** @jim-manico
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `repository_url` | string | Yes | Source code repository URL or path | "https://github.com/org/app or /src/app" |
| `language` | string | Yes | Primary programming language(s) | "Java, Python, JavaScript" |
| `framework` | string | No | Framework(s) in use | "Spring Boot, React, Django" |
| `audit_focus` | string | No | Specific security areas to prioritize | "Authentication, SQL injection, secrets management" |
| `prior_findings` | string | No | Previous audit reports to build on | "audit-2025-q3.pdf" |
| `threat_model` | string | No | Existing threat model or application description | "B2B SaaS — handles PII and payment card data" |
| `branch` | string | No | Git branch to audit | "main" |

---

## Steps

### Step 1: Code Review Setup
**Action:** Prepare the audit environment and baseline understanding of the codebase.
- Clone repository and perform initial survey: directory structure, entry points, dependency manifest
- Identify all dependency versions and run software composition analysis (SCA) for known CVEs
- Review README, architecture docs, and deployment configuration files
- Map authentication and authorization touchpoints in the codebase
- Identify all external-facing input vectors: HTTP endpoints, file uploads, message queue consumers, webhooks
- Set up SAST tooling appropriate for the language stack
- Review prior findings (if any) and mark items for verification

**Output:** Codebase survey document with architecture overview, entry points map, dependency CVE summary, and audit scope definition.

### Step 2: SAST Scan
**Action:** Run static application security testing tools to identify vulnerability patterns at scale.
- Run primary SAST tool (Semgrep, SonarQube, Checkmarx, or CodeQL) with security-focused ruleset
- Run secrets detection scan: Gitleaks, TruffleHog — scan full git history, not just current HEAD
- Run dependency vulnerability scan: OWASP Dependency-Check, Snyk, or npm audit / pip-audit
- Configure rules for the specific frameworks and languages in use
- Export full results and triage: classify as True Positive, False Positive, or Needs Manual Review
- Document false positive rate and rule configuration rationale

**Output:** SAST report with triaged findings, false positives filtered, and confirmed issues categorized by vulnerability type.

### Step 3: Manual Code Review
**Action:** Perform expert manual review of critical security components that automated tools miss.
- Review authentication implementation: password hashing algorithm, credential comparison, session creation
- Review authorization logic: access control enforcement, IDOR patterns, privilege checks
- Review all database query construction: parameterization, ORM usage, raw query fallbacks
- Review all deserialization points: unsafe deserialization, XML parsing, YAML/JSON parsing
- Review cryptographic implementations: key management, IV/nonce handling, algorithm choices
- Review business logic for security flaws: race conditions, TOCTOU, workflow bypasses
- Review third-party integration security: API key storage, webhook signature verification, OAuth implementation
- Review error handling: sensitive data in stack traces, detailed error messages exposed to users

**Output:** Manual review findings with exact file paths, line numbers, code snippets, vulnerability explanation, and severity rating.

### Step 4: Vulnerability Classification
**Action:** Classify and prioritize all confirmed findings using a consistent severity framework.
- Assign CWE (Common Weakness Enumeration) identifier to each finding
- Assign CVSS v3.1 base score and severity level (Critical/High/Medium/Low/Info)
- Map findings to OWASP Top 10 categories where applicable
- Identify vulnerability chains: findings that can be combined to achieve higher impact
- Categorize by remediation effort: quick fix vs architectural change required
- Identify systemic patterns: does the same vulnerability class appear repeatedly? (Indicates missing secure coding standards)
- Prepare finding evidence package: code snippet, explanation, reproduction scenario

**Output:** Classified vulnerability register with CWE, CVSS, OWASP mapping, severity, effort estimate, and systemic pattern analysis.

### Step 5: Remediation Recommendations
**Action:** Provide specific, actionable remediation guidance for every confirmed finding.
- For each finding: provide corrected code example in the same language and framework
- Reference authoritative guidance: OWASP Cheat Sheet Series, NIST recommendations, CWE mitigations
- Identify root cause (not just symptoms) and recommend preventive pattern
- Provide developer education notes for systemic patterns
- Recommend security libraries and frameworks to replace insecure custom implementations
- Define verification approach: how will the developer know the fix is correct?
- Prioritize remediation order: block releases for Critical/High, plan for Medium, track Low

**Output:** Remediation guide with corrected code examples, library recommendations, developer notes, and verification steps per finding.

---

## Veto Conditions

- **VETO:** No repository access provided → "Cannot audit code without access to the codebase. Provide repository access before proceeding."
- **VETO:** SAST results not triaged → "Never deliver raw SAST output as audit findings. All results must be manually triaged for false positives."
- **VETO:** Critical finding found in production path without remediation plan → "Escalate Critical findings immediately. Do not hold them for final report."

---

## Output

Complete application security code audit report including SAST results, manual review findings, vulnerability register with CWE/CVSS/OWASP mapping, and remediation guide with corrected code examples.

---

## Quality Criteria

- [ ] Full git history scanned for secrets (not just current HEAD)
- [ ] All dependencies assessed for known CVEs
- [ ] SAST results manually triaged (false positives removed)
- [ ] Critical and High findings manually validated
- [ ] Every finding includes exact file path and line number
- [ ] CWE identifier assigned to every finding
- [ ] CVSS score assigned to every finding
- [ ] Remediation recommendation includes corrected code example
- [ ] Systemic patterns identified and addressed at root cause level
- [ ] Report references OWASP Cheat Sheet Series for developer guidance

---

*Task Version: 1.0 — appsec-code-audit — @jim-manico*
