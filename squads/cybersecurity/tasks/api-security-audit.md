# Task: API Security Audit

**Task ID:** api-security-audit
**Version:** 1.0
**Purpose:** Perform a comprehensive security audit of API endpoints covering authentication, authorization, input validation, rate limiting, and data exposure
**Specialist:** @jim-manico
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `api_base_url` | string | Yes | Base URL of the API | "https://api.example.com/v2" |
| `api_spec` | string | No | OpenAPI/Swagger/RAML spec path or URL | "https://api.example.com/swagger.json" |
| `auth_credentials` | string | No | Test account tokens or credentials | "Bearer eyJhbGc... (standard user token)" |
| `admin_credentials` | string | No | Admin-level token for authorization comparison | "Bearer eyJhbGc... (admin token)" |
| `authorization_letter` | string | Yes | Reference to signed authorization document | "Auth-API-2026-008.pdf" |
| `api_type` | enum | No | API design style | REST, GraphQL, gRPC, SOAP |
| `repository_url` | string | No | Source code for code-level review | "https://github.com/org/api" |

---

## Steps

### Step 1: API Inventory
**Action:** Enumerate and document all API endpoints to establish complete audit scope.
- Parse OpenAPI/Swagger spec if available: extract all endpoints, methods, parameters, schemas
- If no spec: crawl the application, capture traffic through proxy, use Kiterunner for endpoint discovery
- Document each endpoint: method, path, authentication requirement, request body schema, response schema
- Identify undocumented or shadow API endpoints not in the official spec
- Identify versioning strategy: are old API versions (v1, v0) still accessible?
- Classify endpoints by sensitivity: authentication, user data, admin, payment, search
- Build endpoint inventory spreadsheet for use in remaining steps

**Output:** Complete API endpoint inventory with method, path, authentication requirement, and sensitivity classification.

### Step 2: Authentication Review
**Action:** Assess all API authentication mechanisms for security weaknesses.
- Identify authentication scheme: Bearer JWT, API Key, OAuth2, Basic Auth, mTLS
- JWT review: algorithm (reject 'none' and RSA-to-HMAC confusion), signature validation, claims validation, expiry (exp), issued-at (iat)
- API key review: key entropy, key rotation policy, key exposure in logs or URL parameters
- OAuth2 flow review: PKCE for public clients, state parameter validation, redirect URI validation, token scope enforcement
- Test authentication bypass: missing Authorization header, tampered tokens, expired tokens
- Check all endpoints — are any authenticated endpoints accessible without token?
- Test token reuse after logout: does server-side invalidation work?

**Output:** Authentication review findings with specific endpoint gaps, bypass PoCs, and token security recommendations.

### Step 3: Authorization Testing
**Action:** Test all authorization controls to find broken object-level and function-level authorization.
- Broken Object Level Authorization (BOLA/IDOR): for every resource endpoint, attempt to access another user's resource by modifying object IDs
- Broken Function Level Authorization (BFLA): attempt to call admin/privileged API functions with standard user token
- Broken Object Property Level Authorization (BOPLA): attempt to read or write undisclosed object properties
- Test horizontal privilege escalation: user A accessing user B's /users/{id}/profile, /orders/{id}, etc.
- Test vertical privilege escalation: standard user calling DELETE /admin/users, POST /admin/settings
- Verify authorization checks are server-side: modifying JWT claims or request headers does not grant access
- Mass assignment: attempt to set protected fields (isAdmin, role, balance) via request body

**Output:** Authorization test results with confirmed BOLA/BFLA instances, affected endpoints, and PoC request/response pairs.

### Step 4: Input Validation
**Action:** Test all API input vectors for injection and input handling weaknesses.
- SQL injection: test all query parameters and request body fields with SQLi payloads (error-based, boolean-based, time-based)
- NoSQL injection: for MongoDB/CouchDB backends, test operator injection ($where, $gt, $regex)
- Command injection: test parameters that might be used in system commands
- Server-Side Template Injection: test string fields used in template rendering
- GraphQL specific: introspection abuse, query depth limit bypass, batching attack, field suggestion enumeration
- Schema validation: test for missing type validation — send wrong types, very large values, special characters
- SSRF via API: test any URL-accepting fields for internal network access

**Output:** Input validation test results with injection vulnerability findings, affected parameters, and PoC payloads.

### Step 5: Rate Limiting
**Action:** Test API rate limiting controls for authentication, resource, and computational endpoints.
- Test authentication endpoint rate limiting: send 100+ login attempts — are they throttled or blocked?
- Test account enumeration via password reset: can email existence be confirmed by response differences?
- Test resource creation rate limits: mass object creation via POST endpoints
- Test computationally expensive endpoints: search, report generation — are they rate limited?
- Test rate limit bypass techniques: IP rotation simulation (X-Forwarded-For header manipulation), account rotation
- Check if rate limit responses leak information: do they reveal limit thresholds?
- Test GraphQL-specific: query batching to bypass per-request rate limits

**Output:** Rate limiting test results showing which endpoints have no limits, bypass techniques that work, and business risk of each gap.

### Step 6: Data Exposure Check
**Action:** Identify excessive data exposure in API responses.
- Inspect all API responses for sensitive data returned but not displayed in the UI
- Check for Personally Identifiable Information (PII) over-exposure: full SSN when masked in UI, full card number vs last 4
- Check for internal implementation details in responses: stack traces, internal IDs, database column names, server paths
- Review error responses: do 400/401/403/500 errors expose internal details?
- Test for insecure direct download: files, exports, reports accessible without proper authorization checks
- Check paginated endpoints: can page size be set to an unreasonably large value to extract bulk data?
- Identify fields returned that serve no client purpose (internal metadata, audit fields, deleted records)
- Check HTTP response headers for information disclosure: server version, framework identifiers

**Output:** Data exposure findings with examples of over-returned data, PII exposure instances, and response minimization recommendations.

---

## Veto Conditions

- **VETO:** No authorization → "Cannot perform API security testing without written authorization."
- **VETO:** API is production-facing with real user data and no staging environment → "Request staging environment with equivalent configuration. Do not run injection tests against production."
- **VETO:** BOLA/BFLA confirmed accessing another user's sensitive data → "Stop exploiting. Document single PoC. Notify client. Do not enumerate additional records."

---

## Output

Complete API security audit report with endpoint inventory, authentication and authorization findings, injection test results, rate limiting assessment, and data exposure analysis. Includes OWASP API Security Top 10 coverage matrix.

---

## Quality Criteria

- [ ] Complete endpoint inventory produced before testing begins
- [ ] Every endpoint tested for missing authentication
- [ ] BOLA/IDOR tested on all resource endpoints (minimum 3 per resource type)
- [ ] Admin endpoints tested with non-admin token
- [ ] JWT security validated (algorithm, expiry, invalidation)
- [ ] All high-risk input parameters tested for SQL/NoSQL injection
- [ ] Rate limiting tested on authentication endpoints
- [ ] API responses checked for PII over-exposure
- [ ] OWASP API Security Top 10 coverage matrix produced
- [ ] Every finding includes exact request/response evidence

---

*Task Version: 1.0 — api-security-audit — @jim-manico*
