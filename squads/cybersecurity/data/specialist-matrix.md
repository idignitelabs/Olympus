# Data: Specialist Matrix

> **Data ID:** specialist-matrix
> **Version:** 1.0
> **Purpose:** Map cybersecurity problem types to the appropriate squad specialist with decision criteria for routing requests
> **Used By:** Squad routing logic, @aios-master, squad coordinator

---

## Specialist Roster

| Specialist | Handle | Domain | Primary Strength |
|------------|--------|--------|-----------------|
| Georgia Weidman | @georgia-weidman | Offensive Security / Pentesting | Web, infrastructure, and mobile penetration testing |
| Peter Kim | @peter-kim | Red Team / Adversary Simulation | Red team campaigns, attack surface mapping, social engineering |
| Jim Manico | @jim-manico | Application Security / Secure Development | Code audits, OWASP, secure coding, API and auth security |
| Chris Sanders | @chris-sanders | Blue Team / Detection & Response | Threat hunting, incident response, SOC operations, detection engineering |
| Omar Santos | @omar-santos | Security Strategy / GRC | Security program design, compliance, policy, risk assessment, vendor security |
| Marcus Carey | @marcus-carey | Security Leadership / Community | Team building, hiring, career development, community engagement |

---

## Problem-to-Specialist Routing Matrix

### Category 1: Offensive Security (Pentesting)

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Web application vulnerability assessment | @georgia-weidman | @peter-kim | Does the request involve a web app? → Georgia |
| Infrastructure / network penetration test | @georgia-weidman | @peter-kim | Does the request involve IPs, servers, network? → Georgia |
| Mobile application security testing | @georgia-weidman | @jim-manico | Does the request involve iOS or Android app? → Georgia; if code-focused → Jim |
| Firewall / network device testing | @georgia-weidman | @peter-kim | Network infrastructure → Georgia |
| Physical security testing | @peter-kim | @georgia-weidman | Physical access, social engineering element → Peter |
| Cloud infrastructure pentesting | @georgia-weidman | @peter-kim | Cloud service (AWS/Azure/GCP) attack surface → Georgia |

**Decision Rule:** If the request asks "how do I break this?" or "find vulnerabilities in X" → start with @georgia-weidman. If it involves human or physical attack vectors → @peter-kim.

---

### Category 2: Red Team / Adversary Simulation

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Full red team campaign | @peter-kim | @georgia-weidman | Multi-phase, detection-testing campaign → Peter |
| APT emulation | @peter-kim | @georgia-weidman | Threat actor TTP simulation → Peter |
| Attack surface mapping and discovery | @peter-kim | @georgia-weidman | External exposure enumeration → Peter |
| Social engineering (phishing, vishing) | @peter-kim | @georgia-weidman | Human-targeted attack → Peter |
| Physical access / tailgating simulation | @peter-kim | @georgia-weidman | Physical security → Peter |
| OSINT collection | @peter-kim | Automated (recon-full) | Open-source intelligence gathering → Peter or automated |
| C2 infrastructure and malware development | @peter-kim | @georgia-weidman | Adversary tooling → Peter |

**Decision Rule:** If the request simulates a realistic attacker campaign, tests detection/response, or involves human manipulation → @peter-kim.

---

### Category 3: Application Security

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Source code security review | @jim-manico | @georgia-weidman | Code available for review → Jim; no code, black-box only → Georgia |
| OWASP Top 10 audit | @jim-manico | @georgia-weidman | OWASP framework explicitly requested → Jim |
| Secure coding guidance | @jim-manico | N/A | "How should I code this securely?" → Jim |
| Authentication / session management review | @jim-manico | @georgia-weidman | Auth system design or code review → Jim; black-box auth testing → Georgia |
| API security review | @jim-manico | @georgia-weidman | API spec or code available → Jim; API black-box testing → Georgia |
| Cryptography implementation review | @jim-manico | N/A | Cryptographic design or implementation question → Jim |
| Developer security training | @jim-manico | N/A | Security education for developers → Jim |
| SAST/DAST tooling guidance | @jim-manico | @georgia-weidman | Tool selection or configuration → Jim; running it → either |
| Dependency vulnerability analysis | @jim-manico | Automated (secrets-detection, vulnerability-scanning) | SCA / dependency CVE review → Jim or automated |

**Decision Rule:** If the request involves code, developer guidance, or a standards-based application security review → @jim-manico. If black-box testing without code → @georgia-weidman.

---

### Category 4: Blue Team / Detection & Response

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Active incident response | @chris-sanders | @georgia-weidman (forensics) | Active incident with triage needed → Chris |
| Threat hunting campaign | @chris-sanders | N/A | Proactive hunt hypothesis → Chris |
| SIEM detection rule creation | @chris-sanders | N/A | Detection engineering, Sigma rules → Chris |
| SOC design or assessment | @chris-sanders | @omar-santos | Technical SOC setup → Chris; SOC as part of broader program → Omar |
| Log analysis and investigation | @chris-sanders | N/A | Log source analysis, anomaly investigation → Chris |
| Forensic analysis (disk, memory, network) | @chris-sanders | N/A | Forensic investigation → Chris |
| Incident response playbook development | @chris-sanders | @omar-santos | Technical playbooks → Chris; policy-level IR planning → Omar |
| Security monitoring requirements | @chris-sanders | @omar-santos | Technical monitoring → Chris; compliance monitoring requirements → Omar |
| Threat intelligence analysis | @chris-sanders | @peter-kim | CTI for defensive purposes → Chris; CTI for offensive simulation → Peter |

**Decision Rule:** If the request is about detecting, investigating, or responding to threats → @chris-sanders.

---

### Category 5: Security Strategy & GRC

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Security program design | @omar-santos | N/A | Building or maturing a security program → Omar |
| Compliance framework implementation | @omar-santos | N/A | ISO 27001, SOC 2, PCI DSS, HIPAA implementation → Omar |
| Security policy development | @omar-santos | N/A | Writing or reviewing security policies → Omar |
| Risk assessment | @omar-santos | N/A | Information security risk assessment → Omar |
| Vendor / third-party security assessment | @omar-santos | N/A | Supplier or vendor security evaluation → Omar |
| Regulatory compliance questions | @omar-santos | N/A | GDPR, HIPAA, CCPA, NIS2 compliance → Omar |
| Security architecture review | @omar-santos | @jim-manico | Strategic architecture → Omar; technical security architecture → Jim |
| Board / executive security reporting | @omar-santos | N/A | CISO-level reporting, board deck → Omar |
| Security budget planning | @omar-santos | @marcus-carey | Program budget → Omar; team headcount budget → Marcus |
| Security metrics and KPIs | @omar-santos | @chris-sanders | Program-level metrics → Omar; operational/SOC metrics → Chris |

**Decision Rule:** If the request involves governance, risk, compliance, strategy, or executive communication → @omar-santos.

---

### Category 6: Security Leadership & Community

| Problem Type | Primary Specialist | Fallback Specialist | Key Criteria |
|--------------|-------------------|---------------------|--------------|
| Security team building | @marcus-carey | @omar-santos | Team structure, headcount, org design → Marcus |
| Security hiring and recruitment | @marcus-carey | N/A | Specific hire, job description, interview process → Marcus |
| Security career advice | @marcus-carey | N/A | Career path, certifications, breaking into security → Marcus |
| Security community engagement | @marcus-carey | N/A | Conference speaking, content creation, community presence → Marcus |
| Mentorship programs | @marcus-carey | N/A | Security mentorship design → Marcus |
| Diversity in security | @marcus-carey | N/A | DEI in security hiring and culture → Marcus |
| Security culture and awareness programs | @marcus-carey | @omar-santos | Culture and people programs → Marcus; formal awareness policy → Omar |
| Security leadership development | @marcus-carey | @omar-santos | Training security leaders → Marcus; CISO development → both |

**Decision Rule:** If the request is about people, culture, careers, or community in security → @marcus-carey.

---

### Category 7: Automated Tasks (No Specialist Required)

| Problem Type | Primary Task | Notes |
|--------------|-------------|-------|
| Full external reconnaissance | recon-full | No specialist needed — run automated |
| Subdomain enumeration only | subdomain-enumeration | Automated, fast turnaround |
| Port scanning only | port-scanning | Automated, fast turnaround |
| Vulnerability scanning (automated) | vulnerability-scanning | Run first; escalate results to @georgia-weidman for triage |
| Secrets detection in repositories | secrets-detection | Automated; Critical findings escalate to @jim-manico or @omar-santos |

**Decision Rule:** For scoping, discovery, and data collection tasks → run automated first, then involve specialist for analysis and triage.

---

## Decision Tree Summary

```
Received security request
│
├── Is it about BREAKING or FINDING VULNERABILITIES in systems?
│   ├── Web/App/Infrastructure/Mobile → @georgia-weidman
│   └── Campaign/Simulation/Social Engineering/Physical → @peter-kim
│
├── Is it about CODE or DEVELOPMENT security?
│   └── @jim-manico
│
├── Is it about DETECTING, INVESTIGATING, or RESPONDING to threats?
│   └── @chris-sanders
│
├── Is it about GOVERNANCE, COMPLIANCE, RISK, or STRATEGY?
│   └── @omar-santos
│
├── Is it about PEOPLE, CAREERS, HIRING, or COMMUNITY?
│   └── @marcus-carey
│
└── Is it DISCOVERY / ENUMERATION / SCANNING?
    └── Automated tasks (recon-full, subdomain-enumeration, port-scanning, vulnerability-scanning, secrets-detection)
```

---

## Ambiguous Cases: Tie-Breaking Rules

| Ambiguous Situation | Resolution |
|--------------------|------------|
| Web app pentest + code available | Start with @jim-manico (code review), then @georgia-weidman (dynamic testing) |
| API security (code + black box) | @jim-manico leads; @georgia-weidman supports dynamic testing |
| SOC + compliance requirement | @chris-sanders for technical; @omar-santos for policy/compliance aspect |
| Threat modeling for architecture | @jim-manico (application-level) or @omar-santos (enterprise-level) |
| Bug bounty program design | @peter-kim (scope/rules) + @georgia-weidman (technical validation) |
| Purple team exercise | @peter-kim (red) + @chris-sanders (blue) — coordinate jointly |
| Security awareness training | @marcus-carey (program design) + @omar-santos (policy backing) |

---

*Data: specialist-matrix v1.0 — Cybersecurity Squad*
