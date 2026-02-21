# Task: Security Team Building

**Task ID:** security-team-building
**Version:** 1.0
**Purpose:** Design and execute a strategy to build a high-performing security team covering needs assessment, role definition, hiring, skill development, and retention
**Specialist:** @marcus-carey
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Organization name and context | "Example Corp — Series B startup, 200 employees" |
| `current_team` | string | No | Current security team composition | "1 Security Engineer, no dedicated manager" |
| `security_goals` | string | Yes | What the team must achieve | "SOC 2 Type II, 24x5 incident response capability, secure SDLC" |
| `budget` | string | No | Annual budget for team growth | "$800K total compensation + $200K tools" |
| `timeline` | string | No | Target timeline for team build-out | "Full team operational within 12 months" |
| `hiring_constraints` | string | No | Location, remote, or other hiring constraints | "Remote-first, US timezone, security clearance preferred" |

---

## Steps

### Step 1: Needs Assessment
**Action:** Define what capabilities the security team must deliver and what gaps currently exist.
- Map business security requirements to team capabilities: what risks need human-driven management?
- Identify capability gaps: what is the team failing to deliver today (or not attempting)?
- Assess security program stage: startup security vs scaling security vs mature enterprise security team
- Define operating model: in-house team, hybrid with MSSP, or full MSSP with small internal team
- Identify workload by function: estimated hours/week for AppSec, GRC, IR, detection, vulnerability management
- Survey leadership on security priorities for the next 12-24 months
- Document current team's strengths and development areas

**Output:** Needs assessment document with capability requirements, current gap analysis, operating model recommendation, and prioritized function list.

### Step 2: Role Definition
**Action:** Define the specific roles needed to fill identified capability gaps.
- Map capabilities to roles: which functions require dedicated headcount vs part-time allocation?
- Define each role with: title, level (IC or manager), primary responsibilities, secondary responsibilities, required skills, preferred skills
- Standard security team roles to consider:
  - Security Engineer (AppSec, CloudSec, Infrastructure Security)
  - SOC Analyst (Tier 1, Tier 2, Tier 3)
  - Incident Responder
  - GRC Analyst / Compliance Manager
  - Security Manager / Director
  - CISO (for organizations without one)
  - Threat Intelligence Analyst
  - Penetration Tester / Red Team
- Define reporting structure and career ladder
- Identify roles to hire immediately vs 6-12 month horizon

**Output:** Role definitions document with job descriptions, skill matrices, career ladder, and phased hiring plan.

### Step 3: Hiring Strategy
**Action:** Define where and how to source, attract, and evaluate security talent.
- Define ideal candidate profile per role: skills, experience level, certifications valued
- Sourcing channels: LinkedIn, security community job boards (Security BSides, DEFCON, Black Hat job boards), university partnerships, employee referral program
- Employer branding: what makes the organization attractive to security professionals? Interesting tech challenges, remote work, mission, learning opportunities
- Compensation benchmarking: research market rates for each role (Levels.fyi, industry salary surveys, ISSA salary survey)
- Define benefits important to security professionals: conference attendance budget, certification sponsorship, home lab stipend
- Build relationships with security communities before active hiring: sponsor local BSides, engage on LinkedIn
- Define diversity and inclusion commitments: underrepresented groups are underutilized talent pools in security

**Output:** Hiring strategy document with sourcing channels, compensation benchmarks, employer brand positioning, and D&I commitments.

### Step 4: Skill Development Plan
**Action:** Build a continuous learning and development program to grow the team's capabilities.
- Individual Development Plans (IDPs): each team member has documented learning goals and a development path
- Certification roadmap: map team coverage of key certifications (OSCP, CISSP, CISM, SANS GIAC, CEH, CKS)
- Training budget: allocate annual training budget per employee
- Learning formats: formal training (SANS, Offensive Security), CTF/hackathon participation, home lab budget, conference attendance, mentorship
- Knowledge sharing: internal tech talks, cross-training between security functions, incident post-mortems as learning events
- Threat intelligence upskilling: ensure all team members stay current on evolving threat landscape
- Career progression milestones: clear criteria for promotion from Analyst → Senior Analyst → Lead → Manager

**Output:** Skill development program with IDP template, certification roadmap, training budget allocation, and career progression criteria.

### Step 5: Retention Strategy
**Action:** Define strategies to retain top security talent, which is in extremely high demand.
- Understand retention risk: conduct stay interviews to understand what makes each person likely to leave
- Compensation reviews: annual market benchmarking and proactive compensation adjustments (not just reactive counter-offers)
- Career growth: clear promotion path, lateral growth opportunities (e.g., AppSec to Red Team rotation)
- Work environment: remote flexibility, reasonable on-call rotation, no constant firefighting culture
- Recognition: acknowledge impactful work publicly, nominate for awards (security community recognition)
- Challenge and autonomy: give team members ownership of problems, not just task lists
- Exit interview analysis: track reasons for voluntary departures and address systemic issues
- Define flight risk indicators and proactive intervention process

**Output:** Retention strategy document with stay interview process, compensation review cadence, recognition program, and flight risk indicators.

---

## Veto Conditions

- **VETO:** Hiring for roles without defined job descriptions → "Undefined roles lead to misaligned hires and early attrition. Define the role before posting."
- **VETO:** Compensation not benchmarked to market → "Below-market compensation guarantees high turnover in security. Benchmark before setting salary bands."
- **VETO:** No development budget for security staff → "Security professionals who cannot grow will leave. Allocate training budget before finalizing headcount."

---

## Output

Security team building package: needs assessment, role definitions, hiring strategy, skill development program, and retention strategy. Includes 12-month team build-out roadmap with milestones.

---

## Quality Criteria

- [ ] Needs assessment validated with at least 3 stakeholders (CISO, engineering lead, business leader)
- [ ] All roles have written job descriptions with clear responsibilities and skills matrix
- [ ] Compensation benchmarked against at minimum 2 salary data sources
- [ ] Sourcing strategy includes at least 3 channels beyond LinkedIn
- [ ] D&I considerations documented in hiring strategy
- [ ] Every team member has an Individual Development Plan within 30 days of joining
- [ ] Certification roadmap covers team's priority skill gaps
- [ ] Training budget allocated per employee
- [ ] Stay interview process defined and scheduled annually
- [ ] 12-month team build-out roadmap with milestones produced

---

*Task Version: 1.0 — security-team-building — @marcus-carey*
