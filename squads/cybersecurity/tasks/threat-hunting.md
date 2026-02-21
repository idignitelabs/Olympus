# Task: Threat Hunting

**Task ID:** threat-hunting
**Version:** 1.0
**Purpose:** Proactively search for undetected threats and adversary activity within the environment using hypothesis-driven investigation techniques
**Specialist:** @chris-sanders
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `hunt_trigger` | string | Yes | What is driving this hunt: intel report, anomaly, periodic, or specific concern | "Threat intel report: APT29 targeting financial sector" |
| `environment` | string | Yes | Environment to hunt in: endpoints, network, cloud, or all | "Windows endpoints, corporate network" |
| `time_range` | string | Yes | Historical data range to search | "Last 90 days" |
| `data_sources` | string | Yes | Available log sources and tools | "Splunk (EDR, Windows Events, firewall), Zeek network logs" |
| `threat_actor` | string | No | Specific threat actor or malware family to hunt for | "Cobalt Strike, APT29, LockBit" |
| `mitre_focus` | string | No | Specific MITRE ATT&CK techniques to investigate | "T1059 (Command Execution), T1078 (Valid Accounts)" |

---

## Steps

### Step 1: Hypothesis Formation
**Action:** Define a specific, testable hypothesis about adversary behavior to guide the hunt.
- Review threat intelligence: current threat reports, sector-specific advisories (CISA, ISACs), vendor threat intel
- If threat actor specified: pull MITRE ATT&CK profile for known TTPs of that actor
- Define hypothesis: "I believe [threat actor / technique] is present because [indicator / intelligence trigger], and evidence would appear as [observable in data source]"
- Map hypothesis to specific MITRE ATT&CK technique IDs
- Define success criteria: what would confirm or refute the hypothesis?
- Identify required data sources and verify availability and completeness
- Prioritize by: likelihood of presence, potential business impact, data availability

**Output:** Hunt hypothesis document with threat actor profile, MITRE ATT&CK TTP mapping, observable definition, and data source requirements.

### Step 2: Data Collection
**Action:** Gather and prepare the data required to investigate the hypothesis.
- Verify data source availability and log completeness for the defined time range
- Check for logging gaps: are required event types actually being collected? (e.g., PowerShell Script Block Logging, process creation events)
- Export or query relevant log subsets: endpoint telemetry, network flows, authentication events
- Normalize data formats if aggregating from multiple sources
- Establish baselines for normal behavior: typical process parent-child chains, normal network destinations, usual working hours
- Prepare hunting toolset: SIEM queries (SPL, KQL, Sigma rules), EDR threat hunting console, network analysis tools (Zeek, Suricata)
- Document data gaps that may affect hunt completeness

**Output:** Data collection summary with sources, time range covered, volume of records, logging gap documentation, and baseline behavioral profile.

### Step 3: Investigation
**Action:** Execute the hunt by searching for indicators of the hypothesized adversary behavior.
- Search for anomalous process executions: unusual parent-child relationships, LOLBin abuse (PowerShell, WMI, certutil, regsvr32)
- Hunt for credential access indicators: LSASS access, SAM hive reads, unusual authentication patterns
- Investigate persistence mechanisms: unusual scheduled tasks, registry run keys, new services created
- Analyze lateral movement patterns: unusual authentication to new hosts, admin share usage, remote execution traces
- Examine network anomalies: unusual outbound connections, beaconing patterns, DNS tunneling, large data transfers
- Investigate privilege escalation: token manipulation, UAC bypass, privilege use anomalies
- Check for defense evasion: event log clearing, timestamp manipulation, process injection indicators
- Pivot on any indicators found: use initial finding to expand search for related activity across the environment

**Output:** Investigation notes with search queries used, results found, pivots performed, and timeline of potential adversary activity.

### Step 4: Findings Documentation
**Action:** Document all findings from the investigation in a structured, actionable format.
- Create incident timeline for any confirmed or suspected adversary activity
- Classify findings: Confirmed Compromise, Suspected Activity, Anomaly Requiring Monitoring, No Evidence of Technique
- For each finding: timestamp, host/user affected, technique (MITRE ATT&CK ID), evidence source, confidence level
- Identify any policy violations or security control failures observed during the hunt (even if no active threat found)
- Document Indicators of Compromise (IOCs): file hashes, IP addresses, domain names, registry keys, process names
- Assess dwell time: when did the suspected activity begin? Has it spread?
- Determine whether escalation to incident response is required

**Output:** Hunt findings report with timeline, MITRE ATT&CK mapping, IOC list, confidence levels, and escalation recommendation.

### Step 5: Detection Rule Creation
**Action:** Convert hunt findings into persistent detection rules to catch future occurrences.
- For every confirmed TTP found: develop a Sigma rule, SIEM detection query, or EDR behavioral rule
- Test rule against historical data: measure true positive rate and false positive rate
- Tune rules to minimize false positives to actionable levels
- Document rule logic, test results, and tuning rationale
- Prioritize new rules by: likelihood of recurrence, business impact, confidence in detection
- Submit rules to SIEM/EDR rule management process for deployment
- Document coverage improvement on MITRE ATT&CK Navigator heatmap

**Output:** Detection rule package with Sigma rules or SIEM queries, test results, false positive rate, and ATT&CK coverage map update.

---

## Veto Conditions

- **VETO:** Confirmed active threat found → "Stop hunt. Initiate incident response immediately. Preserve evidence. Do not remediate before forensic collection."
- **VETO:** Logging gaps prevent meaningful investigation → "Document gap. Escalate to security engineering for logging improvement. Note hunt limitations in report."

---

## Output

Threat hunt report including hypothesis documentation, data collection summary, investigation findings with MITRE ATT&CK mapping, IOC list, and detection rule package for persistent coverage improvement.

---

## Quality Criteria

- [ ] Hypothesis explicitly defined before data collection begins
- [ ] Hypothesis mapped to specific MITRE ATT&CK technique IDs
- [ ] Data source completeness verified before hunting begins
- [ ] Logging gaps documented
- [ ] Baseline established before anomaly detection
- [ ] At least three different search angles per hypothesis investigated
- [ ] All findings assigned confidence level (High/Medium/Low)
- [ ] IOC list produced for all confirmed or suspected activity
- [ ] Detection rules created for all confirmed techniques found
- [ ] Rules tested for false positive rate before deployment
- [ ] ATT&CK Navigator heatmap updated with new coverage

---

*Task Version: 1.0 — threat-hunting — @chris-sanders*
