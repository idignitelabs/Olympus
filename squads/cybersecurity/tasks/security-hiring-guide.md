# Task: Security Hiring Guide

**Task ID:** security-hiring-guide
**Version:** 1.0
**Purpose:** Create a structured hiring process for a specific security role including role profiling, sourcing, interview framework, technical assessment, and onboarding plan
**Specialist:** @marcus-carey
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `role_title` | string | Yes | Title of the security role to hire for | "Senior Security Engineer — AppSec" |
| `level` | enum | Yes | Experience level | junior, mid, senior, staff, manager, director, CISO |
| `responsibilities` | string | Yes | Core responsibilities for the role | "Threat modeling, secure code review, security tooling, developer education" |
| `required_skills` | string | Yes | Must-have technical and soft skills | "Python or Go, OWASP Top 10, threat modeling, communication skills" |
| `preferred_skills` | string | No | Nice-to-have skills | "Bug bounty experience, SAST tool expertise, cloud security" |
| `compensation_range` | string | No | Approved salary band | "$140K–$180K base + equity" |
| `timeline` | string | No | Target hire date | "Within 60 days" |

---

## Steps

### Step 1: Role Profiling
**Action:** Build a comprehensive profile of the ideal candidate for this specific role.
- Define success criteria: what does success look like in this role after 30, 90, and 180 days?
- Define must-have skills vs nice-to-have: resist inflating requirements with wish-list items that eliminate good candidates
- Define experience depth vs breadth tradeoffs: specialist vs generalist for this particular role
- Map the role to career stage expectations: what has a strong candidate at this level typically accomplished?
- Define red flags: behaviors, skill gaps, or work history patterns that indicate poor fit
- Define cultural fit: how does this role interact with engineering, legal, compliance, leadership?
- Document role profile in structured format for use in job posting and interview rubric

**Output:** Candidate profile document with success criteria, required/preferred skills, experience expectations, red flags, and cultural fit criteria.

### Step 2: Sourcing Strategy
**Action:** Build a multi-channel strategy to find qualified security candidates.
- Job boards: LinkedIn, Indeed, Dice, CyberSecJobs, security-specific boards (HackerOne, Bugcrowd community jobs)
- Security community: BSides local chapters, DEF CON/Black Hat networking, OWASP chapter meetups
- University partnerships: target universities with strong CS/cybersecurity programs for junior roles
- Employee referral program: activate existing security team network — offer meaningful referral bonus
- Social media sourcing: identify active contributors on Twitter/X, LinkedIn, GitHub, CTF scoreboards
- Recruiting agencies: identify agencies that specialize in cybersecurity (not general IT staffing)
- Passive candidate outreach: identify contributors to open source security projects, speakers at security conferences
- Define outreach message: personalized, role-specific, compelling — not a copy-paste job description

**Output:** Sourcing playbook with activated channels, outreach templates, recruiter briefing, and sourcing timeline.

### Step 3: Interview Framework
**Action:** Design a structured, fair interview process that assesses the skills that actually matter for the role.
- Interview stages:
  1. Recruiter screen (30 min): motivation, role fit, compensation alignment, availability
  2. Hiring manager conversation (45 min): background, career goals, team fit, role expectations
  3. Technical interview 1 (60 min): core technical skills assessment with prepared questions and rubric
  4. Technical interview 2 (60 min): practical scenario or case study
  5. Team interviews (2x 30 min): cross-functional collaboration assessment
  6. Final offer conversation
- For each interview: define specific questions, what each question assesses, and a scoring rubric (1-5 scale)
- Use consistent rubrics across all candidates to reduce bias
- Define who conducts each interview: different perspectives reduce groupthink
- Debrief process: structured debrief within 24 hours, each interviewer submits written assessment before group discussion

**Output:** Interview guide with stage definitions, question bank with rubrics, interviewer assignments, and debrief process.

### Step 4: Technical Assessment
**Action:** Design a technical assessment that measures actual security skills without being unnecessarily burdensome.
- Assessment format options:
  - Take-home challenge (4-6 hours max): realistic security task — code review, CTF challenge, threat model a simple system
  - Live technical discussion (60 min): walk through candidate's past work, no whiteboard algorithm puzzles
  - Practical lab exercise (45-60 min): hands-on security tooling task in provided environment
- Prefer practical assessments over theoretical quizzes: assess what they can do, not what they can memorize
- Design assessment to mirror actual work: if the role involves code review, the assessment should involve code review
- Compensate candidates for significant take-home work: $50-200 gift card for assessments over 2 hours
- Assessment scoring rubric: define what distinguishes a Strong Hire from a Hire from a No Hire
- Avoid discriminatory assessment design: no assessments that unfairly disadvantage protected groups

**Output:** Technical assessment package with assessment prompt, scoring rubric, expected solution elements, and Strong Hire/Hire/No Hire criteria.

### Step 5: Onboarding Plan
**Action:** Design a structured first-90-days plan to set the new hire up for success.
- Pre-boarding (before Day 1): access provisioning request, equipment shipping, reading list, team announcement
- Week 1: team introductions, security tool access, culture orientation, 1:1s with key stakeholders
- Month 1: complete required security and compliance training, shadow experienced team members, attend key meetings, begin learning the technology environment
- Month 2: take ownership of first project or responsibility area, deliver first meaningful output, identify learning goals
- Month 3: operating independently in core responsibilities, propose one improvement to team process or tooling, 90-day review
- Assign an onboarding buddy from the security team
- Define 30/60/90 day milestones with clear success criteria
- Schedule regular check-ins with hiring manager: weekly in month 1, bi-weekly in months 2-3

**Output:** Onboarding plan with pre-boarding checklist, week 1 schedule, 30/60/90 day milestones, and first project assignment.

---

## Veto Conditions

- **VETO:** Job posting requires credentials that would eliminate qualified candidates (e.g., CS degree required when experience is equivalent) → "Revise requirements. Discriminatory or unnecessarily restrictive requirements reduce talent pool and may expose legal risk."
- **VETO:** Technical assessment exceeds 6 hours without compensation → "Burdensome unpaid assessments filter out experienced candidates who have options. Cap at 4 hours or compensate."
- **VETO:** Interview process has no structured rubric → "Unstructured interviews produce biased decisions. Define rubrics before interviews begin."

---

## Output

Complete security hiring guide for the specified role: candidate profile, sourcing playbook, interview framework with question bank and rubrics, technical assessment, and onboarding plan.

---

## Quality Criteria

- [ ] 30/60/90 day success criteria defined for the role
- [ ] Required and preferred skills clearly distinguished (not everything required)
- [ ] Sourcing strategy activates at least 4 channels
- [ ] Interview process has at minimum 3 distinct stages
- [ ] Every interview question has a written scoring rubric
- [ ] Technical assessment reflects actual job responsibilities
- [ ] Assessment duration is 4 hours or less (or compensated if longer)
- [ ] Debrief process uses written assessments before group discussion
- [ ] Onboarding plan covers first 90 days with milestones
- [ ] Onboarding buddy assigned before Day 1

---

*Task Version: 1.0 — security-hiring-guide — @marcus-carey*
