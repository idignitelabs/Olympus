# Task: Social Engineering Assessment

**Task ID:** social-engineering-assessment
**Version:** 1.0
**Purpose:** Assess organizational resilience against social engineering attacks including phishing, pretexting, and physical access attempts
**Specialist:** @peter-kim
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Target organization name | "Example Corp" |
| `assessment_types` | string | Yes | Types of social engineering to test | "phishing, vishing, physical access" |
| `employee_scope` | string | Yes | Which employees are in scope | "All employees, or specific departments: Finance, IT" |
| `phishing_domains` | string | No | Whether attacker-controlled phishing domains are permitted | "Yes — lookalike domains approved" |
| `physical_scope` | string | No | Authorized buildings for physical testing | "HQ only — Rua das Flores 100, São Paulo" |
| `authorization_letter` | string | Yes | Reference to signed authorization document | "Auth-SE-2026-006.pdf" |
| `excluded_personnel` | string | No | Personnel excluded from testing | "CEO, Legal team" |
| `notification_contact` | string | Yes | Emergency contact if real incident triggered | "security@example.com, +55 11 99999-0001" |

---

## Steps

### Step 1: OSINT
**Action:** Collect open-source intelligence on the organization and its employees to build realistic attack scenarios.
- LinkedIn: enumerate employees, roles, reporting structure, tenure, technologies used
- Company website: org chart, leadership bios, office locations, job postings (reveal tech stack and processes)
- Social media: employee personal accounts for lifestyle details useful in pretexts
- Data breach databases: check if employee emails/passwords appear in prior breaches (HaveIBeenPwned, DeHashed)
- Email format discovery: confirm naming convention (firstname.lastname@domain, f.lastname@domain)
- Identify high-value targets: IT helpdesk, finance approvers, executive assistants, system administrators
- Map security posture signals: security job postings, conference attendance, published security policies

**Output:** Intelligence package with employee roster, HVT profiles, email format, breach exposure summary, and attack scenario seed data.

### Step 2: Pretext Development
**Action:** Create realistic, contextually appropriate attack scenarios for each test type.
- Phishing pretexts: IT helpdesk password reset, HR benefits enrollment, executive invoice approval, delivery notification, security alert
- Vishing pretexts: IT support technician, vendor representative, internal auditor, recruiting call
- Physical pretexts: HVAC maintenance technician, fire safety inspector, delivery courier, new employee needing access
- For each pretext: define cover story, visual props or email templates needed, credential harvesting method
- Test pretext plausibility: would target employee reasonably believe this scenario?
- Create tracking infrastructure: phishing site clones, credential capture server, unique tracking links per target
- Review all pretexts against Rules of Engagement for compliance

**Output:** Pretext playbook with scenario scripts, supporting materials, and tracking infrastructure details.

### Step 3: Phishing Simulation
**Action:** Execute email-based phishing campaign against in-scope employees.
- Configure phishing infrastructure: GoPhish or similar platform, sending domain with SPF/DKIM configured
- Send campaign to in-scope recipients with realistic sender and pretext
- Track metrics in real time: emails delivered, opens, link clicks, credential submissions, attachment opens
- Capture credentials on landing page (do not store plaintext; notify employees post-assessment)
- Track which employees clicked and submitted data for awareness training targeting
- Test email gateway controls: how many phishing emails were blocked?
- Run targeted spearphishing against HVTs with personalized content from OSINT
- Document bypass techniques used (HTML smuggling, lookalike domain, trusted cloud storage links)

**Output:** Phishing campaign metrics (delivery rate, click rate, credential submission rate) and analysis of bypass techniques that succeeded.

### Step 4: Physical Access Testing
**Action:** Attempt unauthorized physical access to in-scope facilities to test physical security controls.
- Tailgating / piggybacking: attempt to follow authorized employee through secured entry point without badge
- Pretext access: use maintenance or vendor pretext to gain legitimate access request from receptionist
- Visitor management: assess visitor registration, escort policies, badge issuance controls
- Secure area access: attempt to access server rooms, network closets, HR files using pretext
- USB drop: place labeled USB drives in parking lot, lobby, common areas — track if any are plugged in
- Test dumpster security: review accessible trash for sensitive information
- Rogue device: attempt to plug in rogue network access device (if authorized in scope)
- Document all attempts with timestamps, method, outcome (success/failure), and security control observed

**Output:** Physical security assessment report with each attempt, technique, outcome, and identified control gaps.

### Step 5: Awareness Reporting
**Action:** Compile assessment results into an actionable security awareness improvement plan.
- Executive summary: click rates, physical breach success, key risk findings in plain language
- Phishing results dashboard: click rate vs industry benchmark, susceptibility by department, vulnerability heatmap by role
- Most effective pretext types: what worked, why it worked, what that reveals about security culture
- Physical security gaps: which controls failed, which controls worked, recommended improvements
- Employee segmentation: identify highest-risk population segments for targeted training
- Positive recognition: departments/individuals that correctly reported suspicious activity
- Awareness training recommendations: specific modules for specific vulnerability patterns
- Metrics for re-testing: baseline established, recommended retest schedule (6-12 months)

**Output:** Social engineering assessment report with executive dashboard, technical findings, employee segmentation, and awareness training roadmap.

---

## Veto Conditions

- **VETO:** No signed authorization → "Social engineering testing without authorization is unethical and likely illegal. Obtain written approval before any action."
- **VETO:** Test causes genuine distress to an employee → "Stop that test vector immediately. Notify notification contact. Do not collect further data from distressed individual."
- **VETO:** Physical test could involve confrontation or unsafe situation → "Withdraw safely. Do not escalate. Document and report outcome."
- **VETO:** Excluded personnel targeted → "Check exclusion list before sending. Remove and document if error occurred."

---

## Output

Complete social engineering assessment report including OSINT summary, phishing campaign metrics, physical access findings, and security awareness improvement plan.

---

## Quality Criteria

- [ ] Written authorization on file with explicit approval of all test types used
- [ ] Excluded personnel list verified before campaign launch
- [ ] Emergency notification contact confirmed active before testing begins
- [ ] No actual passwords stored in plaintext
- [ ] Physical tests conducted without endangering employees or causing real incidents
- [ ] Click rate and submission rate benchmarked against industry data
- [ ] Phishing gateway controls documented (what was blocked vs what got through)
- [ ] Department-level segmentation in results (not just individual names)
- [ ] Positive reporter recognition included in report
- [ ] Training recommendations specific to identified vulnerability patterns

---

*Task Version: 1.0 — social-engineering-assessment — @peter-kim*
