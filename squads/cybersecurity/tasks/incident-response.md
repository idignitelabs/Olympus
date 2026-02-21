# Task: Incident Response

**Task ID:** incident-response
**Version:** 1.0
**Purpose:** Execute a structured incident response process to identify, contain, eradicate, and recover from a security incident while preserving evidence
**Specialist:** @chris-sanders
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `incident_summary` | string | Yes | Brief description of the reported incident | "Multiple endpoints generating ransomware alerts at 03:42 UTC" |
| `affected_systems` | string | Yes | Known affected hosts, users, or services | "WKSTN-047, WKSTN-082, FILESRV-01" |
| `detection_source` | string | Yes | How the incident was detected | "EDR alert: Cobalt Strike beacon detected" |
| `incident_severity` | enum | Yes | Initial severity classification | P1-Critical, P2-High, P3-Medium, P4-Low |
| `data_classification` | string | No | Types of data on affected systems | "PII, financial records, trade secrets" |
| `incident_commander` | string | Yes | Who is leading the response | "Jane Silva — CISO" |
| `ir_playbook` | string | No | Reference to applicable playbook | "Playbook-Ransomware-v2.pdf" |

---

## Steps

### Step 1: Identification
**Action:** Confirm the incident, establish initial scope, and activate the response team.
- Confirm incident is real (not false positive): review alert evidence, verify with secondary data source
- Classify incident type: ransomware, data breach, insider threat, DDoS, account compromise, malware infection
- Determine initial scope: affected systems, users, data stores, geographic regions
- Assign severity level (P1-P4) and trigger appropriate notification procedure
- Activate incident response team: notify incident commander, security analysts, IT operations, legal, PR as appropriate
- Open incident ticket and war room communication channel
- Document initial timeline: when did activity start? When detected? When first reported?
- Preserve initial evidence: capture screenshots of alerts, export relevant log entries before any remediation

**Output:** Incident declaration with confirmed type, initial scope, severity, activated team, and evidence preservation log.

### Step 2: Containment
**Action:** Limit the spread and impact of the incident without destroying evidence.
- Short-term containment: isolate affected hosts from network (EDR isolation, VLAN quarantine) without powering off
- Preserve volatile evidence before containment if possible: RAM dump, running processes, network connections
- Block known-bad IOCs at perimeter: firewall rules, DNS sinkholes for C2 domains
- Identify and contain affected user accounts: disable compromised accounts, revoke tokens
- Identify persistence mechanisms: scheduled tasks, registry keys, new services — document before removal
- Assess lateral movement: are additional hosts compromised? Expand containment as needed
- Preserve evidence: forensic images of key systems, log exports, memory dumps
- Maintain business continuity: identify minimum services to keep running during containment

**Output:** Containment actions log with timestamps, systems isolated, accounts disabled, IOCs blocked, and evidence preservation inventory.

### Step 3: Eradication
**Action:** Remove the threat from the environment completely.
- Identify root cause: initial access vector — phishing, unpatched vulnerability, compromised credential, insider
- Remove malicious artifacts: malware files, backdoors, web shells, attacker tools
- Remove persistence mechanisms: malicious scheduled tasks, registry keys, modified startup items, rogue accounts
- Patch the initial access vulnerability or change the compromised credential
- Scan all hosts in the environment for related IOCs to identify additional compromised systems
- Review and clean all affected systems: determine rebuild vs clean (rebuild preferred for confirmed compromises)
- Validate eradication: run full AV/EDR scan post-cleanup, verify IOCs no longer present
- Review and harden security controls that were bypassed: patch management, credential hygiene, network segmentation

**Output:** Eradication completion report with all removed artifacts, patched vulnerabilities, rebuilt systems, and validation scan results.

### Step 4: Recovery
**Action:** Restore affected systems and services to normal operation safely.
- Restore from clean backups (verified pre-incident): confirm backup integrity before restoration
- If no clean backup: rebuild from known-good OS image and reinstall applications
- Apply all security patches before bringing systems back online
- Implement enhanced monitoring on recovered systems: heightened logging, EDR alerts, integrity monitoring
- Phased restoration: bring back low-risk systems first, monitor for 24-48 hours before restoring critical systems
- Reset all potentially exposed credentials: affected users, service accounts, API keys
- Validate restored systems: run security scan, verify system integrity, confirm normal functionality
- Communicate recovery status to stakeholders and affected business units

**Output:** Recovery completion report with systems restored, credentials reset, patches applied, and enhanced monitoring configuration.

### Step 5: Lessons Learned
**Action:** Conduct structured post-incident review and drive security improvements.
- Schedule lessons learned meeting within 2 weeks of incident closure (include all response team members)
- Prepare incident timeline: complete chronological account from initial compromise to recovery
- Root cause analysis: what enabled the initial access? What detection controls failed or delayed detection?
- Response effectiveness: MTTD (mean time to detect), MTTR (mean time to respond), MTTC (mean time to contain)
- Identify gaps: detection gaps, playbook gaps, communication failures, tooling limitations
- Define improvement actions: prioritized list with owner, timeline, and success metric
- Update playbooks and runbooks based on lessons learned
- Update threat model based on actual attacker TTPs observed
- Share sanitized lessons learned with broader security team and relevant stakeholders

**Output:** Post-incident review report with full timeline, root cause analysis, response metrics, and security improvement action plan.

---

## Veto Conditions

- **VETO:** Eradication attempted before forensic evidence preserved → "STOP. Preserve forensic evidence first. Premature remediation destroys evidence needed for root cause analysis and legal proceedings."
- **VETO:** Legal or regulatory notification requirements triggered → "Immediately loop in Legal. Data breach notification laws may require action within 72 hours (GDPR) or 30 days."
- **VETO:** Incident involves insider threat → "Restrict response team to need-to-know. Legal and HR must be involved immediately. Do not alert the suspected insider."

---

## Output

Complete incident response documentation package: incident declaration, containment log, eradication report, recovery confirmation, and post-incident lessons learned report with improvement action plan.

---

## Quality Criteria

- [ ] Incident declared and severity assigned within 15 minutes of confirmation
- [ ] Incident commander designated before response actions begin
- [ ] Volatile evidence (RAM, network connections) preserved before containment
- [ ] Forensic images taken of key systems before eradication
- [ ] All IOCs documented and shared with security team
- [ ] Root cause identified and documented
- [ ] All persistence mechanisms found and removed
- [ ] Systems verified clean before returning to production
- [ ] Credentials rotated for all affected accounts and services
- [ ] Post-incident review conducted within 14 days of closure
- [ ] Improvement actions defined with owners and deadlines
- [ ] Playbooks updated based on lessons learned

---

*Task Version: 1.0 — incident-response — @chris-sanders*
