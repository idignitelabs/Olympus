# Task: Detection Engineering

**Task ID:** detection-engineering
**Version:** 1.0
**Purpose:** Develop, test, and tune high-fidelity detection rules using a structured engineering process from threat modeling through deployment
**Specialist:** @chris-sanders
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `detection_focus` | string | Yes | What threat or TTP to detect | "Cobalt Strike beacon, credential dumping, ransomware pre-encryption" |
| `mitre_technique` | string | No | Specific MITRE ATT&CK technique IDs | "T1003.001 (LSASS Memory), T1059.001 (PowerShell)" |
| `siem_platform` | string | Yes | Target SIEM for rule deployment | "Splunk, Microsoft Sentinel, Elastic SIEM" |
| `available_logs` | string | Yes | Log sources available for rule development | "Windows Security Event Log, Sysmon, CrowdStrike EDR telemetry" |
| `environment_baseline` | string | No | Known normal behavior that may cause false positives | "IT team uses PSExec regularly, PowerShell Remoting used by admins" |
| `priority` | enum | No | Detection priority driving this work | urgent, planned, improvement |

---

## Steps

### Step 1: Threat Modeling
**Action:** Define exactly what adversary behavior needs to be detected and why.
- Pull MITRE ATT&CK entry for the target technique: procedure examples, detection guidance, data sources required
- Review threat intelligence for the specific adversary or malware family if applicable
- Define the behavioral model: what does this attack look like at the process, network, and file system level?
- Identify detection opportunities: multiple points in the attack chain where detection is feasible
- Assess detection feasibility per log source: which available data sources contain the required signals?
- Document known adversary variations and evasion techniques that the rule should cover
- Define what a true positive looks like with a concrete example

**Output:** Threat model document with behavioral description, MITRE ATT&CK mapping, available detection opportunities, and true positive definition.

### Step 2: Log Analysis
**Action:** Examine available log data to understand the signal and establish baseline behavior.
- Query available log sources for the target event types over the past 30-90 days
- Identify the specific log fields that contain the detection signal
- Establish baseline: how frequently does legitimate activity generate similar log entries?
- Identify legitimate use cases that would generate false positives (IT tools, admin scripts)
- Measure data volume: how many events per day in the relevant data source?
- Identify data quality issues: missing fields, inconsistent formats, sampling gaps
- Test data source availability: verify required events are actually being logged (use atomic test or known benign equivalent)

**Output:** Log analysis findings with relevant field identification, baseline volume, false positive sources, and data quality assessment.

### Step 3: Rule Development
**Action:** Write detection logic that identifies the target behavior with maximum precision.
- Write rule in Sigma format first (platform-agnostic, version-controlled)
- Convert to SIEM-native query language (SPL, KQL, EQL, Lucene)
- Structure rule to minimize false positives: use AND conditions to require multiple corroborating signals
- Apply allowlisting for known-legitimate use cases from baseline analysis
- Include enrichment logic: join with asset inventory, threat intel feeds, user context
- Add rule metadata: title, description, severity, MITRE ATT&CK ID, data source requirements, author, version, creation date
- Write multiple rule variants if the technique has multiple detection angles (defense in depth)

**Output:** Sigma rule(s) and SIEM-native query with full metadata, allowlist, and multi-signal logic.

### Step 4: Testing
**Action:** Validate the rule detects true positives and measures false positive rate.
- Test true positive: use Atomic Red Team atomic for the target technique, or replay known-malicious log sample
- Verify rule fires on the true positive test
- Test false positive: run rule against 30 days of historical production data
- Count and analyze all rule hits: classify each as TP, FP, or Benign Informational
- Calculate false positive rate: number of FPs per day or per week
- Identify systematic false positive sources (specific hosts, users, applications)
- Document test methodology and results in rule testing log

**Output:** Test report with true positive confirmation, false positive rate, false positive source analysis, and sample alert output.

### Step 5: Tuning
**Action:** Refine the rule until the false positive rate is operationally acceptable.
- Define acceptable false positive threshold: for high-severity rules, target < 1 FP/day; medium < 5/day
- Add suppression logic: exclude known-benign sources identified in testing (specific hosts, users, hashes)
- Tighten detection logic: add additional AND conditions to improve precision
- Consider risk scoring: instead of binary alert, score and alert only above threshold
- Re-test after each tuning iteration: confirm true positive still fires, re-measure FP rate
- Document all tuning decisions and suppression logic rationale
- Peer review: have a second analyst review the rule logic before production deployment

**Output:** Tuned rule with suppression logic, tuning decision log, final false positive rate, and peer review sign-off.

---

## Veto Conditions

- **VETO:** Rule has no true positive test → "A rule with no validated true positive is security theater. Test before deployment."
- **VETO:** False positive rate exceeds 10 per day for a P2+ rule → "High FP rate causes alert fatigue and analyst desensitization. Tune further before deployment."
- **VETO:** Rule relies on a log source that is not universally deployed → "Document coverage gap. Rule will silently miss detections on unsupported hosts."

---

## Output

Production-ready detection rule package including Sigma rule, SIEM-native query, test report, tuning documentation, ATT&CK coverage contribution, and deployment runbook.

---

## Quality Criteria

- [ ] Sigma rule created and stored in version control
- [ ] MITRE ATT&CK technique ID included in rule metadata
- [ ] True positive test executed and confirmed (using Atomic Red Team or log replay)
- [ ] False positive rate measured against 30+ days of production data
- [ ] False positive rate below defined threshold before deployment
- [ ] Allowlist logic documented with rationale
- [ ] Peer review completed before production deployment
- [ ] Rule includes all required metadata fields (author, date, severity, data sources)
- [ ] ATT&CK Navigator heatmap updated with new detection coverage
- [ ] Rule added to detection catalog and assigned owner for ongoing maintenance

---

*Task Version: 1.0 — detection-engineering — @chris-sanders*
