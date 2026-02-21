# Task: Authentication System Review

**Task ID:** authentication-review
**Version:** 1.0
**Purpose:** Perform an in-depth review of an authentication system covering credential storage, session management, MFA, password policy, and OAuth/OIDC implementation
**Specialist:** @jim-manico
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `application_url` | string | Yes | URL of the application to review | "https://app.example.com" |
| `repository_url` | string | No | Source code repository for code-level review | "https://github.com/org/app" |
| `auth_type` | string | Yes | Authentication mechanisms in use | "Username/Password + TOTP MFA, Google OAuth" |
| `tech_stack` | string | No | Programming language and framework | "Python / Django with django-allauth" |
| `test_credentials` | string | No | Test account credentials | "testuser@example.com / TestPass123" |
| `threat_context` | string | No | Known threat actors or attack scenarios | "Account takeover via credential stuffing" |

---

## Steps

### Step 1: Credential Storage
**Action:** Assess how credentials are stored and protected against compromise.
- Review password hashing: must use adaptive hashing — bcrypt (cost >= 12), Argon2id, or scrypt
- Reject: MD5, SHA1, SHA256/512 without work factor, unsalted hashes
- Check for pepper (server-side secret in hash computation): present, stored securely, rotation plan
- Review credential database schema: are hashes the only stored credential artifact?
- Check for cleartext passwords in application logs, debug output, or error messages
- Review credential exposure in memory: how long are plaintext passwords held in memory?
- Check for hardcoded test/default credentials in codebase
- Verify credentials are not stored in environment variables accessible to all processes (use secrets manager)

**Output:** Credential storage findings with hashing algorithm verification, exposure risk assessment, and hardened implementation guidance.

### Step 2: Session Management
**Action:** Assess session token security through the full session lifecycle.
- Session token generation: must be cryptographically random, minimum 128 bits of entropy
- Verify session tokens are not predictable or sequential
- Cookie security flags: HttpOnly (prevents XSS token theft), Secure (HTTPS only), SameSite=Strict or Lax (CSRF prevention)
- Session expiry: idle timeout (e.g., 15-30 min for sensitive apps), absolute max lifetime (e.g., 8 hours)
- Session invalidation on logout: server-side session destruction confirmed — not just client-side cookie deletion
- Session fixation: new token issued on successful authentication, not reused from pre-auth session
- Concurrent sessions: policy defined — single session enforced, or multiple sessions with visibility to user
- Session token in URL: verify tokens never appear in URL query strings (referrer header exposure)

**Output:** Session management review findings with token entropy assessment, cookie flag verification, and lifecycle gap identification.

### Step 3: MFA Assessment
**Action:** Assess multi-factor authentication implementation and bypass resilience.
- MFA coverage: is MFA available? Is it enforced for privileged accounts? Is it optional for regular users?
- TOTP implementation: correct time window tolerance (1-2 periods), counter-based TOTP attack resilience
- SMS OTP risks: SIM swap vulnerability documented, OTP expiry and single-use enforcement
- MFA bypass via account recovery: can MFA be bypassed through "forgot password" flow?
- Backup codes: generation method (cryptographically random), one-time use enforcement, secure storage
- MFA enrollment security: is the enrollment process itself protected against unauthorized MFA registration?
- MFA rate limiting: limited OTP guessing attempts before lockout
- Phishing-resistant MFA: assessment of whether FIDO2/WebAuthn is available or planned

**Output:** MFA assessment findings with bypass path identification, implementation quality rating, and phishing-resistant MFA roadmap recommendation.

### Step 4: Password Policy
**Action:** Assess password policy against modern security standards (NIST SP 800-63B).
- Minimum length: minimum 8 characters required; 15+ recommended for sensitive applications
- Complexity rules: NIST recommends against mandatory complexity rules — verify policy alignment
- Breached password detection: check passwords against known breach databases (HIBP Pwned Passwords API)
- Maximum length: ensure no unreasonably low maximum (some systems truncate at 16-20 chars)
- Password hints: should not be used — hints expose password information
- Password history: prevent reuse of recent N passwords
- Password change flow: current password required to set new password (no unauthenticated change)
- Admin password reset: verify admins cannot see or set user passwords to known values

**Output:** Password policy review findings with NIST SP 800-63B alignment gaps and recommended policy updates.

### Step 5: OAuth/OIDC Review
**Action:** Assess OAuth 2.0 and OpenID Connect implementation security.
- Authorization code flow with PKCE: required for public clients (mobile, SPA) — implicit flow must be rejected
- State parameter: generated per-request, cryptographically random, validated on callback (CSRF prevention)
- Redirect URI validation: exact match required — reject wildcard, open redirects, or unregistered URIs
- Token storage: access tokens in memory (not localStorage); refresh tokens in HttpOnly cookie or secure storage
- ID token validation: signature, issuer (iss), audience (aud), expiry (exp), nonce
- Scope principle of least privilege: request minimum scopes needed, validate scopes server-side
- Token revocation: refresh token revocation on logout implemented and tested
- Third-party authorization server trust: review all configured OAuth providers and their configuration

**Output:** OAuth/OIDC review findings with flow diagram, parameter validation gaps, token storage recommendations, and PKCE enforcement status.

---

## Veto Conditions

- **VETO:** Passwords stored with MD5, SHA1, or any unsalted algorithm → "Critical finding. Escalate immediately. Data breach risk is immediate. Do not continue without client notification."
- **VETO:** MFA completely bypassable via account recovery without any secondary factor → "Critical finding. Escalate immediately. Account takeover risk is realized."
- **VETO:** OAuth implicit flow with access tokens in URL fragments → "High finding. Implicit flow is deprecated. Prioritize migration to authorization code with PKCE."

---

## Output

Complete authentication system review report covering all five areas with severity-rated findings, NIST SP 800-63B and OWASP ASVS alignment assessment, and prioritized remediation recommendations with corrected implementation examples.

---

## Quality Criteria

- [ ] Password hashing algorithm confirmed — cost factor verified
- [ ] Session token entropy verified (source code or measurement)
- [ ] All three cookie security flags (HttpOnly, Secure, SameSite) verified
- [ ] Session invalidation on logout tested end-to-end
- [ ] MFA bypass via account recovery flow explicitly tested
- [ ] OTP rate limiting tested
- [ ] Password policy assessed against NIST SP 800-63B
- [ ] Breached password detection presence verified
- [ ] OAuth state parameter validation tested
- [ ] Redirect URI allowlist confirmed as exact-match
- [ ] PKCE enforcement confirmed for public OAuth clients
- [ ] All findings mapped to OWASP ASVS control references

---

*Task Version: 1.0 — authentication-review — @jim-manico*
