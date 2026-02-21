# Task: OWASP Top 10 Audit

**Task ID:** owasp-top10-audit
**Version:** 1.0
**Purpose:** Systematically audit an application against every OWASP Top 10 category to produce a structured risk profile and remediation plan
**Specialist:** @jim-manico
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `target_url` | string | Yes | Base URL of the application under review | "https://app.example.com" |
| `repository_url` | string | No | Source code repository for code-level review | "https://github.com/org/app" |
| `auth_credentials` | string | No | Test credentials for authenticated testing | "user: auditor@example.com / pass: AuditPass1!" |
| `api_spec` | string | No | OpenAPI/Swagger spec URL or file path | "https://api.example.com/swagger.json" |
| `language` | string | No | Programming language (for code-level checks) | "Java, Python" |
| `owasp_year` | enum | No | OWASP Top 10 edition to use | "2021" (default), "2017" |
| `authorization_letter` | string | Yes | Reference to authorization document | "Auth-OWASP-2026-007.pdf" |

---

## Steps

### Step 1: Check A01 — Broken Access Control
**Action:** Test all access control mechanisms for failures that allow unauthorized access.
- Test vertical privilege escalation: attempt to access admin functions as regular user
- Test horizontal privilege escalation (IDOR): access other users' objects by modifying IDs
- Test forced browsing: attempt to access URLs that should require authentication
- Test CORS policy: overly permissive origins, credentials with wildcard origin
- Verify path traversal is prevented on file access endpoints
- Check that access control is enforced server-side, not only in the UI
**Finding Scale:** Critical if privilege escalation achieved; High if IDOR confirmed; Medium if partially mitigated.

### Step 2: Check A02 — Cryptographic Failures
**Action:** Assess data protection in transit and at rest for cryptographic weaknesses.
- Verify HTTPS enforced site-wide with HSTS header
- Check SSL/TLS protocol versions and cipher suites (reject TLS 1.0/1.1, weak ciphers)
- Test for sensitive data transmitted in cleartext or URL parameters (passwords, tokens, PII)
- Review password storage: bcrypt/Argon2 required — reject MD5, SHA1, unsalted hashes
- Identify unencrypted sensitive fields in database if code or schema access available
- Check for cryptographic material (keys, secrets) in source code, config files, or git history
**Finding Scale:** Critical if passwords stored insecurely; High if sensitive data transmitted in cleartext.

### Step 3: Check A03 — Injection
**Action:** Test all input vectors for injection vulnerabilities.
- SQL injection: test all query parameters, form fields, headers, cookies with payloads and time-based blind tests
- Command injection: test parameters passed to OS commands, script execution paths
- LDAP injection: test authentication and search parameters in LDAP-connected apps
- XPath/XML injection: test XML-parsing endpoints
- Server-Side Template Injection (SSTI): test template rendering endpoints
- Log injection: test CR/LF injection in logged user-controlled fields
**Finding Scale:** Critical if blind SQLi or RCE achieved; High if error-based SQLi confirmed.

### Step 4: Check A04 — Insecure Design
**Action:** Assess architectural and design-level security flaws.
- Review business logic flows for security assumptions that can be violated
- Test for rate limiting on sensitive operations: login, password reset, OTP, checkout
- Assess multi-step workflow integrity: can steps be skipped or reordered?
- Check for mass assignment: can request body fields be used to set unintended model properties?
- Evaluate threat modeling coverage: are known abuse cases designed against?
**Finding Scale:** High if critical workflow can be bypassed; Medium if rate limiting absent on sensitive endpoints.

### Step 5: Check A05 — Security Misconfiguration
**Action:** Identify misconfigured security settings across the application stack.
- Check HTTP security headers: CSP, X-Frame-Options, X-Content-Type-Options, HSTS, Referrer-Policy, Permissions-Policy
- Check for default credentials on admin interfaces, database management tools
- Identify unnecessary features or endpoints enabled (debug, sample, default apps)
- Verify error messages do not expose stack traces, internal paths, or software versions
- Check cloud storage permissions: S3 buckets, Azure blobs for public read/write access
- Verify directory listing is disabled
**Finding Scale:** High if default credentials work or debug mode enabled in production; Medium for missing security headers.

### Step 6: Check A06 — Vulnerable and Outdated Components
**Action:** Identify known vulnerabilities in all third-party dependencies and frameworks.
- Run SCA scan on dependency manifests (package.json, pom.xml, requirements.txt, Gemfile)
- Identify components with no upstream security support (end-of-life)
- Check for CVEs with public exploits in direct and transitive dependencies
- Review update cadence: how often are dependencies updated?
- Identify unused dependencies that expand the attack surface unnecessarily
**Finding Scale:** Critical if actively exploited CVE in production component; High if remote code execution CVE present.

### Step 7: Check A07 — Identification and Authentication Failures
**Action:** Assess authentication controls for bypass and credential attack resilience.
- Test brute-force protection: account lockout, rate limiting, CAPTCHA on login
- Test for credential stuffing resilience: MFA availability, breach password detection
- Test session management: token entropy, expiry, invalidation on logout, fixation prevention
- Test password reset flow: token entropy, token expiry, single-use enforcement
- Check MFA bypass: can MFA be bypassed through password reset or account recovery?
- Verify JWT implementation: algorithm, signature validation, claims validation, expiry
**Finding Scale:** Critical if account takeover achievable without credentials; High if no brute-force protection.

### Step 8: Check A08 — Software and Data Integrity Failures
**Action:** Assess integrity protections for software supply chain and data pipelines.
- Check CI/CD pipeline integrity: are pipelines protected from unauthorized modification?
- Verify software update mechanisms use integrity checks (checksums, signatures)
- Review deserialization code: unsafe deserialization of user-controlled data
- Check auto-update dependencies: are CDN script includes using Subresource Integrity (SRI)?
- Assess plugin or extension mechanisms for unsigned/unverified code loading
**Finding Scale:** High if unsafe deserialization of user-controlled input confirmed.

### Step 9: Check A09 — Security Logging and Monitoring Failures
**Action:** Assess the adequacy of security event logging and alerting.
- Verify authentication events are logged: login success, failure, logout, MFA events
- Verify access control failures are logged
- Verify high-value transactions are logged (data export, admin actions, privilege changes)
- Check log format: is there sufficient context (user, IP, timestamp, action) for incident investigation?
- Assess log protection: logs cannot be modified or deleted by application user
- Verify alerts exist for brute-force attempts and anomalous access patterns
- Check log retention policy meets compliance requirements
**Finding Scale:** High if critical security events not logged; Medium if logs incomplete or unprotected.

### Step 10: Check A10 — Server-Side Request Forgery (SSRF)
**Action:** Test all URL or resource fetching functionality for SSRF vulnerabilities.
- Identify all endpoints that accept URLs or make server-side HTTP requests based on user input
- Test for internal network access via SSRF: attempt to reach http://169.254.169.254/ (cloud metadata)
- Test for localhost/internal service access: http://localhost:8080, http://internal-db
- Test URL scheme abuse: file://, dict://, gopher:// if server processes arbitrary schemes
- Test DNS rebinding potential
- Verify allowlists or strict validation are applied to all user-supplied URLs
**Finding Scale:** Critical if cloud metadata or internal services accessible; High if any internal network access confirmed.

---

## Findings Documentation
**Action:** Compile all findings across all 10 categories.
- Create findings register: Category, Finding Title, Severity, CVSS Score, Description, Evidence, Remediation
- Produce OWASP Top 10 coverage matrix showing pass/fail/partial per category
- Identify the three highest-risk findings for executive summary
- Document systemic patterns that indicate root cause issues

**Output:** Complete OWASP Top 10 audit findings register with coverage matrix.

---

## Prioritize Remediations
**Action:** Produce a prioritized remediation plan.
- Sort all findings by severity: Critical → High → Medium → Low → Info
- Group findings by remediation owner: developers, DevOps/infrastructure, security team, management
- Identify quick wins: findings remediable in under one day
- Define phased remediation milestones: Sprint 1 (Critical), Sprint 2 (High), Sprint 3 (Medium)
- Estimate effort for each remediation (hours/days)
- Recommend retesting schedule after remediations

**Output:** Prioritized remediation roadmap with owner assignment, effort estimate, and milestone plan.

---

## Veto Conditions

- **VETO:** No authorization → "Cannot proceed with active testing without written authorization."
- **VETO:** SAST or manual results not triaged → "All findings must be manually validated. Do not report scanner output without verification."

---

## Output

Complete OWASP Top 10 audit report with findings register, coverage matrix, CVSS scores, evidence, and prioritized remediation roadmap with milestone plan.

---

## Quality Criteria

- [ ] All 10 OWASP Top 10 (2021) categories explicitly assessed
- [ ] Coverage matrix produced showing pass/fail/partial per category
- [ ] Every finding manually validated (no raw scanner output)
- [ ] CVSS v3.1 score assigned to every confirmed finding
- [ ] Evidence attached for every finding (screenshot, request/response, code snippet)
- [ ] Remediation recommendation provided for every finding
- [ ] Quick wins identified (remediable in under 1 day)
- [ ] Findings grouped by remediation owner
- [ ] Executive summary written in non-technical language
- [ ] Retest schedule included in report

---

*Task Version: 1.0 — owasp-top10-audit — @jim-manico*
