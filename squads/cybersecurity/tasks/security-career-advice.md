# Task: Security Career Advice

**Task ID:** security-career-advice
**Version:** 1.0
**Purpose:** Provide structured, personalized security career guidance covering skill assessment, career path mapping, certification roadmap, portfolio development, and networking strategy
**Specialist:** @marcus-carey
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `current_role` | string | Yes | Current job title and responsibilities | "Junior IT Support Technician, 1 year experience" |
| `experience_level` | enum | Yes | Years in security or adjacent field | entry (0-2), mid (3-5), senior (6-10), expert (10+) |
| `target_role` | string | No | Desired role or security domain | "Penetration Tester, Cloud Security Engineer, CISO" |
| `current_skills` | string | No | Technical and soft skills already developed | "Python basics, networking fundamentals, CompTIA Security+" |
| `current_certifications` | string | No | Certifications already held | "CompTIA Security+, AWS Cloud Practitioner" |
| `constraints` | string | No | Time, budget, or geographic constraints | "Part-time study only, $2,000/year training budget, based in Brazil" |
| `timeline` | string | No | Target timeline to reach career goal | "Land first security role within 12 months" |

---

## Steps

### Step 1: Current Skill Assessment
**Action:** Honestly assess the person's current security knowledge and skills across key domains.
- Technical domains to assess: networking, operating systems, programming, cryptography, security tools, cloud, web application security, offensive security, defensive security, GRC
- Assess depth (novice/familiar/proficient/expert) per domain based on what the person shares
- Identify strongest existing skills that transfer to security: IT ops, development, networking, compliance
- Identify critical gaps for target role
- Assess soft skills: communication, writing, problem-solving, continuous learning mindset
- Give honest assessment: identify both genuine strengths and areas requiring significant development
- Calibrate against what entry/mid/senior professionals in the target role typically possess

**Output:** Skill assessment summary with proficiency ratings per domain, top strengths, critical gaps for target role, and transferable skills identified.

### Step 2: Career Path Mapping
**Action:** Define concrete career steps from current position to target goal.
- Map multiple viable paths to the target: not all security careers follow the same route
- Define stepping stone roles: what intermediate positions build toward the target?
  - Entry to AppSec: Developer → Junior Security Engineer → Security Engineer → Senior AppSec
  - Entry to Pentesting: IT Support → Helpdesk → Junior SOC Analyst → Jr Pentester → Pentester
  - Entry to GRC: IT Auditor → Compliance Analyst → GRC Analyst → Compliance Manager
  - Entry to Security Leadership: any technical role → Senior Engineer → Security Manager → Director → CISO
- Define realistic timeline for each path based on typical industry progression
- Identify non-linear opportunities: bug bounty, open source contribution, CTF rankings that accelerate entry
- Highlight current job actions: what can the person do in their current role to build security experience?
- Recommend the most achievable path given the person's constraints

**Output:** Career path map with 2-3 viable routes, stepping stone roles, realistic timelines, and recommended starting path.

### Step 3: Certification Roadmap
**Action:** Recommend a prioritized, realistic certification roadmap aligned to the target role.
- Certification strategy by domain:
  - General security foundation: CompTIA Security+, (ISC)2 CC
  - Offensive/Pentesting: eJPT → OSCP → OSED/OSEP → OSEE
  - Defensive/Blue Team: CompTIA CySA+, SANS GIAC (GCIH, GCFE, GREM), BTL1
  - Cloud Security: AWS Security Specialty, Google PCSE, Azure Security Engineer, CCSP
  - GRC/Compliance: CompTIA CASP+, CISM, CISSP (after 5 years experience), CISA
  - Application Security: GWEB, GWAP, CSSLP
- Prioritize by: ROI for target role, cost, time investment, hands-on vs theoretical
- Recommend free/low-cost options for budget-constrained learners
- Avoid certification trap: certifications supplement experience, not replace it — balance with hands-on practice
- Sequence recommendations: what to earn now vs in 1-2 years

**Output:** Certification roadmap with prioritized recommendations, cost estimates, time estimates, and sequencing guidance.

### Step 4: Portfolio Development
**Action:** Guide development of a public portfolio that demonstrates practical security skills.
- Portfolio components by target role:
  - Pentesting/Red Team: CTF writeups (HackTheBox, TryHackMe), Bug Bounty reports (HackerOne, Bugcrowd), GitHub with custom tools
  - AppSec/Secure Coding: code review examples, SAST rule contributions, security library contributions, blog posts
  - Blue Team/SOC: detection rules (Sigma), home lab writeups, incident response simulations, threat hunting notebooks
  - GRC: published policy templates, compliance gap analysis examples, blog on governance topics
- Platform guidance: GitHub (code and writeups), personal blog (Medium, Substack, or personal site), LinkedIn articles
- Content creation strategy: document learning in public — one writeup per week is better than nothing
- Home lab recommendations: TryHackMe, HackTheBox, DVWA, DetectionLab, cloud free tier projects
- Quality over quantity: one excellent detailed CTF writeup beats ten brief ones

**Output:** Portfolio development plan with recommended platforms, content types for the target role, 90-day content creation schedule, and home lab setup recommendations.

### Step 5: Networking Strategy
**Action:** Build a deliberate networking strategy to create career opportunities and accelerate growth.
- Online communities: Twitter/X security community, LinkedIn, Reddit (r/netsec, r/AskNetsec), Discord servers (TryHackMe, TCM Security, Hacker0x1)
- Local communities: BSides events, OWASP local chapter, ISACA chapter, DEFCON groups
- Content contribution: share knowledge publicly — comments, posts, conference talks, podcasts
- Mentorship: seek mentors who are 2-3 levels ahead in the target role — approach genuinely with specific asks
- Conference strategy: attend security conferences — DEF CON, Black Hat, BSides local are high-value for networking
- Informational interviews: reach out to practitioners in target roles for 30-minute conversations to learn about their day-to-day
- Giving back: help beginners once you advance — teaching solidifies knowledge and builds reputation
- Define specific networking goals: 2 new connections per week, attend 1 meetup per month, 1 blog post per month

**Output:** Networking strategy with target communities, monthly action commitments, conference attendance plan, and mentorship approach guidance.

---

## Veto Conditions

- **VETO:** Person asks for shortcuts that compromise learning depth → "Certifications without skill development create credential-holders who cannot perform. Focus on building real ability."
- **VETO:** Person is discouraged by imposter syndrome to the point of giving up → "Acknowledge the feeling, then redirect. Every expert was once a beginner. Focus on the next concrete step."

---

## Output

Personalized security career guidance package: skill assessment, career path map with realistic timelines, certification roadmap, portfolio development plan, and networking strategy with monthly action commitments.

---

## Quality Criteria

- [ ] Skill assessment covers all major security domains
- [ ] Career path provides at least 2 viable routes to target role
- [ ] Certification roadmap prioritized by ROI for target role (not just prestige)
- [ ] Certification roadmap includes cost and time estimates
- [ ] Portfolio recommendations specific to target role (not generic)
- [ ] Home lab or free practice platform recommended
- [ ] Networking strategy includes both online and local community engagement
- [ ] All recommendations account for stated constraints (budget, time, location)
- [ ] Honest assessment of timeline — do not over-promise rapid career change
- [ ] Specific next 3 actions defined so the person can start immediately

---

*Task Version: 1.0 — security-career-advice — @marcus-carey*
