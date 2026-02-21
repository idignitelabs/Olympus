# Task: SOC Operations Setup

**Task ID:** soc-operations
**Version:** 1.0
**Purpose:** Design and implement a Security Operations Center (SOC) covering tool selection, log sources, alert rules, playbooks, and escalation procedures
**Specialist:** @chris-sanders
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization_size` | string | Yes | Number of employees and endpoints to monitor | "500 employees, 600 endpoints, 50 servers" |
| `environment` | string | Yes | Types of infrastructure to monitor | "On-prem Windows/Linux, AWS, Office 365, Salesforce" |
| `current_tools` | string | No | Existing security tools already deployed | "CrowdStrike EDR, Palo Alto firewall" |
| `soc_model` | enum | Yes | SOC staffing model | in-house, outsourced-MSSP, hybrid |
| `budget_tier` | enum | No | Available budget tier | small (startup), medium (SMB), large (enterprise) |
| `compliance_requirements` | string | No | Compliance frameworks requiring SOC capabilities | "PCI DSS, SOC 2, ISO 27001" |
| `soc_hours` | enum | Yes | Operating hours requirement | "8x5, 16x5, 24x7" |

---

## Steps

### Step 1: Tool Selection
**Action:** Select and justify the core security toolset appropriate for the organization's size, environment, and budget.
- SIEM selection: define requirements (EPS capacity, cloud-native vs on-prem, pricing model) — evaluate Splunk, Microsoft Sentinel, Elastic SIEM, Sumo Logic, or Chronicle
- EDR selection: evaluate CrowdStrike, SentinelOne, Microsoft Defender for Endpoint, Carbon Black
- Network monitoring: IDS/IPS, NDR (Darktrace, ExtraHop, Corelight/Zeek)
- Threat intelligence platform: MISP, OpenCTI, or commercial (Recorded Future, ThreatConnect)
- SOAR/automation: Splunk SOAR, Cortex XSOAR, or Microsoft Sentinel Automation Rules
- Vulnerability management: Tenable, Qualys, or Rapid7
- Ticketing/case management: ServiceNow, Jira, or TheHive
- Document tool selection rationale, licensing costs, integration dependencies

**Output:** SOC technology stack recommendation document with tool selections, rationale, integration map, and estimated costs.

### Step 2: Log Sources
**Action:** Define and implement all required log sources for comprehensive visibility.
- Endpoint logs: Windows Event Logs (Security, System, Application, PowerShell Script Block), Sysmon, EDR telemetry
- Network logs: firewall allow/deny, IDS alerts, DNS query logs, DHCP, proxy/web gateway
- Authentication logs: Active Directory / Azure AD (logon events, privilege use, group changes), VPN
- Application logs: web application logs, database query logs, email gateway (Office 365/Google Workspace)
- Cloud logs: AWS CloudTrail, Azure Activity Log, GCP Audit Log, cloud security posture findings
- Security tool logs: EDR alerts, vulnerability scanner findings, WAF alerts
- For each source: define log format, volume estimate (EPS), retention requirement, transport method (syslog, API, agent)
- Identify and document critical logging gaps

**Output:** Log source inventory with source type, volume, format, transport method, retention policy, and gap list.

### Step 3: Alert Rules
**Action:** Deploy a baseline set of detection rules to generate actionable, prioritized alerts.
- Import community rulesets: Sigma rules converted to SIEM-native syntax, vendor content packs
- Prioritize rules by MITRE ATT&CK coverage: focus on Initial Access, Execution, Persistence, Privilege Escalation
- High-fidelity rules (low false positive, high confidence): ransomware behavioral patterns, Mimikatz indicators, unusual admin tool usage
- Behavioral baselines: alert on deviation from established user/host behavior
- Authentication rules: brute force, credential stuffing, impossible travel, off-hours admin login
- Data exfiltration rules: large outbound transfers, unusual DNS activity, cloud storage uploads
- Tune each rule on historical data before enabling: measure false positive rate
- Create rule testing documentation with expected true positive and known false positive scenarios

**Output:** Alert rule catalog with severity levels, MITRE ATT&CK mapping, false positive rate, and tuning documentation.

### Step 4: Playbooks
**Action:** Develop response playbooks for the most common and highest-risk alert types.
- Playbook template: alert name, triage steps, escalation criteria, containment actions, evidence collection, resolution steps, communication templates
- Priority playbooks to create:
  - Ransomware / destructive malware
  - Phishing email report / credential compromise
  - Endpoint compromise (malware, C2 beacon)
  - Unauthorized access / data breach
  - Account compromise and takeover
  - DDoS / availability incident
  - Insider threat indicator
  - Privileged account abuse
- For each playbook: define decision points, escalation criteria, and approvals required
- Store playbooks in centralized, version-controlled repository accessible to SOC analysts

**Output:** Playbook library with at minimum 8 playbooks covering major incident types, version controlled and accessible to all SOC staff.

### Step 5: Escalation Procedures
**Action:** Define clear escalation paths, communication trees, and SLA-backed response expectations.
- Define severity tiers: P1 (Critical — active breach), P2 (High — confirmed compromise), P3 (Medium — suspected activity), P4 (Low — policy violation)
- Define response SLAs per tier: P1 — acknowledge in 15 min, contain in 1 hour; P2 — acknowledge in 30 min; P3 — acknowledge in 4 hours; P4 — acknowledge in 1 business day
- Create escalation tree: Analyst → Tier 2 → Incident Commander → CISO → Executive
- Define legal/regulatory notification triggers and responsible parties
- Define third-party escalation: MSSP contacts, law enforcement contacts, cyber insurance hotline
- Create contact roster: names, roles, phone numbers, backups, out-of-hours contacts
- Define war room procedure: how is a major incident command center activated?
- Document escalation procedures in the incident response policy and SOC runbook

**Output:** Escalation and communication plan with SLAs, escalation tree, contact roster, and notification trigger matrix.

---

## Veto Conditions

- **VETO:** Log sources cover less than 60% of the environment → "SOC cannot operate effectively with blind spots covering >40% of the environment. Expand log coverage before activating alert rules."
- **VETO:** No playbooks before SOC goes live → "Analysts cannot respond consistently without playbooks. Minimum 4 playbooks must exist before operations begin."
- **VETO:** No defined escalation procedure → "Without escalation paths, incidents will stall at analyst level. Define escalation before accepting alerts."

---

## Output

Complete SOC operations design package: technology stack recommendation, log source inventory, alert rule catalog, playbook library, and escalation procedures. Includes coverage gap analysis and 90-day maturity roadmap.

---

## Quality Criteria

- [ ] Technology stack covers SIEM, EDR, and at least one additional tool
- [ ] Log source inventory covers endpoints, network, authentication, and cloud
- [ ] Logging gaps documented with remediation plan
- [ ] Minimum 20 tuned alert rules deployed before go-live
- [ ] Alert rules mapped to MITRE ATT&CK techniques
- [ ] False positive rate measured and documented per rule
- [ ] Minimum 8 playbooks created for common incident types
- [ ] Playbooks version controlled and accessible to analysts
- [ ] Escalation SLAs defined for all severity tiers
- [ ] Contact roster current and tested (contact details verified)
- [ ] 90-day SOC maturity roadmap provided

---

*Task Version: 1.0 — soc-operations — @chris-sanders*
