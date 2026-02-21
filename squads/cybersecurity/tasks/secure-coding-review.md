# Task: Secure Coding Review

**Task ID:** secure-coding-review
**Version:** 1.0
**Purpose:** Systematically review application code against secure coding best practices across all major security control categories
**Specialist:** @jim-manico
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `repository_url` | string | Yes | Source code repository URL or path | "https://github.com/org/app" |
| `language` | string | Yes | Primary programming language(s) | "Node.js, TypeScript" |
| `framework` | string | No | Framework(s) in use | "Express.js, Next.js" |
| `review_focus` | string | No | Specific categories to prioritize if limited time | "Authentication, Input Validation" |
| `data_classification` | string | No | Types of sensitive data the application handles | "PII, health records, financial data" |

---

## Steps

### Step 1: Review Authentication
**Action:** Assess all authentication mechanisms for secure implementation.
- Password storage: verify use of adaptive hashing (bcrypt, Argon2, scrypt) — reject MD5, SHA1, SHA256 unsalted
- Password requirements: minimum length, complexity policy, breach password checking (HIBP API)
- Login brute-force protection: rate limiting, account lockout, CAPTCHA
- Default credential elimination: verify no default usernames or passwords in codebase
- Credential transmission: passwords sent only over TLS, never in URL parameters or logs
- Multi-factor authentication: MFA available for sensitive operations, TOTP implementation quality
- Token-based auth: JWT signature algorithm (reject 'none', reject symmetric secret sharing), expiry enforcement
- Review authentication bypass patterns: developer backdoors, debug modes left enabled

**Output:** Authentication security findings with severity ratings and corrected implementation examples.

### Step 2: Review Authorization
**Action:** Assess access control enforcement throughout the application.
- Verify all endpoints enforce authorization checks (no missing @Auth decorators or middleware gaps)
- Test for Insecure Direct Object Reference (IDOR): do object IDs get validated against the requesting user?
- Verify vertical privilege escalation is prevented: regular users cannot access admin functions
- Verify horizontal privilege escalation is prevented: user A cannot access user B's data
- Review role-based access control (RBAC) implementation: role assignment, role inheritance, least privilege
- Identify any client-side only authorization enforcement (must have server-side checks)
- Review API authorization: every API endpoint must enforce the same checks as the UI
- Check for mass assignment vulnerabilities: request body binding to model objects

**Output:** Authorization review findings with IDOR test cases, missing check locations, and remediation patterns.

### Step 3: Review Input Validation
**Action:** Assess all user-controlled input handling to prevent injection and input-based attacks.
- SQL injection prevention: parameterized queries or ORM — no string concatenation in queries
- Command injection prevention: no shell execution with user-controlled input, use safe API alternatives
- XSS prevention: output encoding for HTML context, CSP header implementation, use of framework-provided escaping
- Path traversal prevention: canonicalization of file paths, allowlist of accessible directories
- XML/JSON injection: safe parser configuration, XXE protection (disable external entity processing)
- SSRF prevention: URL allowlist or deny-list for outbound requests initiated by user input
- Upload validation: file type verification (magic bytes not just extension), size limits, storage outside web root
- Header injection: CR/LF sanitization for any user-controlled values placed in HTTP headers

**Output:** Input validation review with injection vulnerability findings, unsafe code patterns, and parameterization examples.

### Step 4: Review Cryptography
**Action:** Assess all cryptographic implementations for algorithm strength and correct usage.
- Symmetric encryption: AES-256-GCM or AES-256-CBC with proper IV management — reject DES, 3DES, RC4
- Asymmetric encryption: RSA-2048+ or ECC P-256+ — reject RSA-512/1024
- Hashing: SHA-256+ for data integrity, bcrypt/Argon2 for passwords — reject MD5, SHA1 for security purposes
- Key management: keys not hardcoded, stored in secrets manager (Vault, AWS KMS, Azure Key Vault)
- Random number generation: use cryptographically secure PRNG (crypto.randomBytes, SecureRandom) — reject Math.random()
- TLS configuration: minimum TLS 1.2, strong cipher suites, certificate validation enforced in code
- Data at rest encryption: sensitive fields encrypted in database if applicable
- IV/nonce uniqueness: verify IVs are randomly generated per encryption, never reused

**Output:** Cryptography review findings with algorithm weakness identification, key management gaps, and secure implementation examples.

### Step 5: Review Session Management
**Action:** Assess session token lifecycle and security.
- Session token generation: sufficient entropy (128+ bits), cryptographically random
- Session token transmission: HttpOnly flag, Secure flag, SameSite attribute (Strict or Lax)
- Session expiry: idle timeout, absolute timeout, implementation verified server-side
- Session invalidation on logout: server-side session destruction, token not merely deleted client-side
- Session fixation prevention: new session token issued after successful authentication
- Concurrent session handling: policy defined and enforced (single session or limited concurrent)
- CSRF protection: SameSite cookies, synchronizer tokens, or double-submit cookie pattern
- Session storage: server-side (preferred) or client-side (JWT — verify claims not modified)

**Output:** Session management review findings with token security gaps and cookie configuration recommendations.

### Step 6: Review Error Handling
**Action:** Assess error handling to prevent information disclosure and ensure secure failure modes.
- Generic error messages: user-facing errors must not reveal stack traces, internal paths, or SQL queries
- Logging: sensitive data (passwords, tokens, PII, card numbers) must not appear in logs
- Exception handling: unhandled exceptions verified — global exception handler catches all
- Secure failure mode: failed operations should deny access, not grant it (fail-closed)
- Debug mode: verify debug flags and verbose error modes disabled in production configuration
- Third-party error details: API error responses to clients do not include upstream service details
- Error logging completeness: security events (auth failures, access violations) logged with context for SIEM
- Log injection prevention: user-controlled data sanitized before writing to logs

**Output:** Error handling review findings with information disclosure examples and secure logging patterns.

---

## Veto Conditions

- **VETO:** Passwords found stored in plaintext or with weak hashing → "Escalate immediately. This is a data breach risk. Notify security lead before continuing."
- **VETO:** Hardcoded credentials found in repository → "Flag as Critical immediately. Check git history. Rotate credentials before remediation."
- **VETO:** No authorization enforcement found on any endpoint → "Stop. This is a Critical systemic issue requiring architectural review, not a code fix."

---

## Output

Secure coding review report covering all six control categories with per-category findings, severity ratings, corrected code examples, and a prioritized remediation checklist.

---

## Quality Criteria

- [ ] All six control categories reviewed (Authentication, Authorization, Input Validation, Cryptography, Session Management, Error Handling)
- [ ] Password hashing algorithm confirmed as adaptive (bcrypt, Argon2, or scrypt)
- [ ] At least three IDOR test scenarios tested
- [ ] SQL query construction verified across all database-interaction code
- [ ] Cryptographic algorithm choices verified against NIST recommendations
- [ ] Session cookie flags (HttpOnly, Secure, SameSite) verified in code
- [ ] Log output reviewed for sensitive data exposure
- [ ] Every finding includes corrected code example in the same language
- [ ] Hardcoded secrets scan completed
- [ ] Report maps findings to OWASP Cheat Sheet Series references

---

*Task Version: 1.0 — secure-coding-review — @jim-manico*
