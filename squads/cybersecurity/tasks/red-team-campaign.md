# Task: Red Team Campaign Simulation

**Task ID:** red-team-campaign
**Version:** 1.0
**Purpose:** Simulate a realistic adversary campaign to test the organization's detection, response, and resilience against targeted threats
**Specialist:** @peter-kim
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `objective` | string | Yes | Crown jewel or target goal of the campaign | "Access the financial reporting server and exfiltrate Q4 projections" |
| `threat_profile` | string | Yes | Adversary persona to emulate (APT group or profile) | "Nation-state APT, financially motivated ransomware group" |
| `scope` | string | Yes | Authorized targets: networks, buildings, people | "Corporate HQ network, all employees, offices in São Paulo" |
| `out_of_scope` | string | No | Explicitly excluded targets | "Production payment infrastructure, CEO personal devices" |
| `duration` | string | Yes | Campaign duration | "4 weeks" |
| `white_cells` | string | No | Personnel aware of the campaign (game master team) | "CISO, Head of IT Security" |
| `rules_of_engagement` | string | Yes | Constraints and emergency stop procedures | "ROE-Doc-2026-004.pdf" |
| `deconfliction_number` | string | Yes | Emergency contact to halt operations | "+55 11 99999-0000 — 24/7" |

---

## Steps

### Step 1: Define Objectives
**Action:** Establish clear, measurable campaign goals aligned with the threat profile and business risk.
- Define primary objective (flag): specific data, system, or capability to demonstrate compromise
- Define secondary objectives: lateral movement milestones, persistence indicators
- Create Concept of Operations (CONOP) document
- Map objectives to MITRE ATT&CK framework TTPs matching chosen threat profile
- Define success criteria and partial success conditions
- Brief white cell on campaign scope, objectives, and emergency procedures
- Establish secure communication channel with white cell

**Output:** Signed CONOP document with objectives, threat profile, TTP mapping, and rules of engagement.

### Step 2: Reconnaissance
**Action:** Gather comprehensive intelligence on the target organization and personnel.
- Passive OSINT: LinkedIn (employee enumeration, org chart reconstruction), job postings (tech stack exposure), social media
- Technical OSINT: DNS, WHOIS, certificate transparency, Shodan, Censys for external attack surface
- Physical reconnaissance: building layout, entry points, badge systems, parking areas, visitor procedures
- Email format discovery and email address enumeration for targeted personnel
- Identify high-value targets (HVTs): IT admins, executives, finance staff
- Research defensive tools and security vendors used by the organization (EDR, SIEM, email gateway)
- Develop target dossiers for key personnel

**Output:** Comprehensive intelligence package with org chart, technical attack surface, HVT profiles, and defensive technology map.

### Step 3: Initial Access
**Action:** Gain an initial foothold inside the target environment using adversary-realistic techniques.
- Develop custom phishing campaign targeting HVTs with contextual pretexts from OSINT
- Create malicious payloads: custom C2 implant bypassing identified EDR (test in isolated lab first)
- Attempt spearphishing with HTML smuggling, macro-enabled documents, or LNK file lures
- Test physical access: tailgating, USB drop, rogue access point in parking areas
- Attempt exploitation of exposed external services identified during reconnaissance
- Document all access attempts with timestamps, methods, and outcomes
- Establish initial C2 callback on first successful compromise

**Output:** Initial access documentation with method used, compromised host, C2 establishment confirmation, and detection status (detected or undetected).

### Step 4: Lateral Movement
**Action:** Expand access through the environment toward the campaign objective, emulating real adversary tradecraft.
- Harvest credentials from compromised host: credential dumping (LSASS, SAM, browser saved passwords)
- Perform internal reconnaissance: Active Directory enumeration with BloodHound
- Identify lateral movement paths: shortest path to objective, over-permissioned accounts
- Execute lateral movement using realistic techniques: Pass-the-Hash, Pass-the-Ticket, WMI, PSExec, RDP
- Establish persistence mechanisms: scheduled tasks, registry run keys, WMI subscriptions, implant on multiple hosts
- Evade defensive tools: process injection, living-off-the-land binaries (LOLBins), timestomping
- Document each hop with host, technique, timestamp, and detection status

**Output:** Lateral movement map with full attack path from initial access to objective, annotated with MITRE ATT&CK technique IDs.

### Step 5: Exfiltration Simulation
**Action:** Simulate data exfiltration to demonstrate impact without actually removing sensitive data.
- Identify objective data: locate the specific files, databases, or systems designated as campaign flags
- Demonstrate access and screenshot/document evidence of access to crown jewels
- Simulate exfiltration technique using benign canary files: DNS tunneling, HTTPS C2 channel, cloud storage upload
- Measure data volume that could realistically be exfiltrated within campaign timeframe
- Test DLP controls: did any alerts fire for canary file movement?
- Test egress filtering: what channels were available for data exfiltration?
- Document what a real attacker could have taken, volume, and classification level

**Output:** Exfiltration simulation report with evidence of crown jewel access, channels tested, DLP detection rates, and simulated data exposure impact statement.

### Step 6: Debrief
**Action:** Conduct structured debrief with the client to share findings and drive security improvements.
- Prepare executive debrief: campaign narrative, objectives achieved, business risk translation
- Prepare technical debrief: full attack path, TTPs used (MITRE ATT&CK navigator heatmap), detection gaps
- White cell debrief: what was detected, what was missed, mean time to detect (MTTD), mean time to respond (MTTR)
- Identify defensive gaps: detection rules missing, response playbooks absent, security controls bypassed
- Provide prioritized recommendations: quick wins (immediate fixes) and strategic improvements
- Deliver all campaign artifacts: C2 IOCs, payloads (for defensive team), attack path diagrams
- Define remediation milestones and optional retest scope

**Output:** Red team campaign report (executive + technical) with MITRE ATT&CK heatmap, detection gap analysis, and remediation roadmap.

---

## Veto Conditions

- **VETO:** No signed Rules of Engagement → "Campaign cannot begin. ROE must be signed by authorized executive before any offensive action."
- **VETO:** No deconfliction number established → "Cannot operate without emergency stop procedure. Establish 24/7 contact before proceeding."
- **VETO:** Activity detected causing unplanned incident response disruption → "Invoke emergency stop procedure immediately. Deconflict with white cell before resuming."
- **VETO:** Real sensitive data would be exfiltrated → "Use canary files only. Never exfiltrate actual production data."

---

## Output

Full red team campaign report including attack narrative, MITRE ATT&CK TTP mapping, detection gap analysis, and prioritized remediation roadmap. Delivered to white cell and executive stakeholders.

---

## Quality Criteria

- [ ] Signed CONOP and Rules of Engagement on file before campaign start
- [ ] Deconfliction emergency contact established and tested
- [ ] Threat profile mapped to specific MITRE ATT&CK TTPs
- [ ] All phases documented with timestamps and detection status
- [ ] MITRE ATT&CK Navigator heatmap generated
- [ ] Initial access, lateral movement, and objective achieved documented end-to-end
- [ ] Only canary/benign data used for exfiltration simulation
- [ ] DLP and detection control effectiveness measured
- [ ] Executive debrief and technical debrief both prepared
- [ ] All campaign IOCs and artifacts handed over to defender team

---

*Task Version: 1.0 — red-team-campaign — @peter-kim*
