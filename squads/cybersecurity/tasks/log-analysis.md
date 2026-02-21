# Task: Log Analysis

**Task ID:** log-analysis
**Version:** 1.0
**Purpose:** Perform structured log analysis to establish visibility baselines, identify anomalies, and produce actionable security findings
**Specialist:** @chris-sanders
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `analysis_goal` | string | Yes | Purpose of this analysis: investigation, baseline, compliance, or general review | "Investigate suspicious lateral movement alerts from last week" |
| `log_sources` | string | Yes | Log sources to analyze | "Windows Security Event Log, Sysmon, Palo Alto firewall, Azure AD" |
| `time_range` | string | Yes | Time window for analysis | "2026-02-14 to 2026-02-21" |
| `siem_platform` | string | No | SIEM or log analysis platform in use | "Splunk, Elastic, Microsoft Sentinel" |
| `focus_assets` | string | No | Specific hosts, users, or services to prioritize | "FILESRV-01, domain admin accounts" |
| `incident_context` | string | No | Context if this analysis supports an active incident | "Possible ransomware precursor activity on WKSTN-047" |

---

## Steps

### Step 1: Log Source Inventory
**Action:** Document all available log sources, their coverage, and data quality.
- List all available log sources: source type, host coverage (% of endpoints/servers logging), fields present
- Verify log completeness: check for gaps in the time range (missing hours, failed log shipping)
- Assess log quality: are required fields present and populated? (timestamps, host, user, process, network fields)
- Identify logging gaps: hosts not enrolled in central logging, event types not enabled
- Document log volume: events per second per source, total volume for the analysis period
- Verify time synchronization: consistent UTC timestamps across all sources?
- Note any log integrity concerns: evidence of tampering, cleared event logs

**Output:** Log source inventory with coverage percentage, completeness assessment, gap list, and integrity status.

### Step 2: Normalization
**Action:** Standardize log formats to enable cross-source correlation.
- Map each log source to a common schema: timestamp (UTC), source host, destination host, user, process, action, result
- Convert source-specific field names to normalized names (e.g., EventID 4624 → Authentication:Success)
- Handle timestamp normalization: convert all timestamps to UTC, flag inconsistent timezone settings
- Deduplicate records: identify and remove exact duplicates from log shipping failures
- Parse multi-line log entries and structured data (JSON, XML) into flat queryable format
- Enrich with context: resolve IPs to hostnames, map user SIDs to usernames, join with asset inventory
- Document normalization decisions and any data loss from parsing failures

**Output:** Normalized log dataset with enrichment applied, ready for analysis. Normalization decisions log documenting any data loss.

### Step 3: Baseline Establishment
**Action:** Define normal behavior patterns to enable meaningful anomaly detection.
- Authentication baseline: normal working hours per user, typical source IPs, typical target systems
- Process baseline: normal processes per host type (workstation vs server), normal parent-child relationships
- Network baseline: normal destinations per host, normal protocols and ports, typical data transfer volumes
- Privileged account baseline: normal usage patterns for admin accounts, service accounts
- Alert on deviation parameters: define what constitutes "unusual" for each baseline metric
- Segment by population: separate baselines for workstations, servers, domain controllers, cloud instances
- Document baseline period and sample size to validate statistical significance

**Output:** Baseline profile per log source category with normal ranges, deviation thresholds, and population segmentation.

### Step 4: Anomaly Detection
**Action:** Identify deviations from established baselines that may indicate security incidents.
- Authentication anomalies: off-hours logins, logins from new geographies or IPs, impossible travel, brute force patterns
- Privilege anomalies: admin account usage outside normal hours, new members added to privileged groups, privilege escalation events
- Process anomalies: unusual parent-child process relationships, LOLBin abuse, processes spawned from unexpected locations
- Network anomalies: new outbound connections, large data transfers, connections to known-bad IPs/domains, beaconing patterns
- Lateral movement indicators: new admin share access, remote service installation, WMI/RPC connections between workstations
- Persistence indicators: new scheduled tasks, registry run key modifications, new services installed
- For each anomaly: calculate anomaly score, identify affected entities, pivot to related events for context

**Output:** Anomaly findings list with affected entities, time of occurrence, anomaly description, severity estimate, and supporting evidence.

### Step 5: Reporting
**Action:** Compile analysis findings into a clear, actionable report.
- Executive summary: overall security posture from this log review, top 3 findings in plain language
- Findings section: each anomaly or confirmed issue with timestamp, affected entities, event chain, severity, and recommended action
- Logging health report: coverage percentage, identified gaps, data quality issues
- Baseline documentation: for future comparison and automated alerting
- Recommended follow-on actions: items requiring investigation, alerting improvements, logging configuration changes
- Data visualization: authentication heatmaps, network connection graphs, timeline charts where applicable

**Output:** Log analysis report with executive summary, findings, logging health assessment, and recommended actions.

---

## Veto Conditions

- **VETO:** Log completeness below 50% for a required source → "Analysis results will be unreliable. Document gap. Escalate to resolve logging failure before drawing conclusions."
- **VETO:** Evidence of log tampering detected → "Escalate immediately to incident response. Cleared or modified event logs indicate active adversary presence."

---

## Output

Log analysis report with log source inventory, normalization documentation, baseline profiles, anomaly findings, logging health assessment, and recommended follow-on actions.

---

## Quality Criteria

- [ ] All log sources enumerated with coverage percentage
- [ ] Log completeness gaps documented
- [ ] Timestamps verified for UTC consistency
- [ ] Normalization decisions documented
- [ ] Baseline established separately per host population type
- [ ] Anomaly detection performed across authentication, process, network, and privilege categories
- [ ] Every anomaly finding includes supporting evidence (log entries, query, count)
- [ ] Findings assigned severity level
- [ ] Logging gaps and quality issues reported with remediation recommendations
- [ ] Report includes actionable follow-on steps for each finding

---

*Task Version: 1.0 — log-analysis — @chris-sanders*
