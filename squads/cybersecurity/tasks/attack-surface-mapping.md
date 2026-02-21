# Task: Attack Surface Mapping

**Task ID:** attack-surface-mapping
**Version:** 1.0
**Purpose:** Enumerate and map the complete external and internal attack surface of an organization to identify exposure before attackers do
**Specialist:** @peter-kim
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `organization` | string | Yes | Organization name for OSINT seeding | "Example Corp" |
| `seed_domains` | string | Yes | Known root domains owned by the organization | "example.com, example.io, examplecorp.net" |
| `seed_ips` | string | No | Known IP ranges or ASN numbers | "203.0.113.0/24, AS12345" |
| `scope_type` | enum | Yes | Type of assessment | external-only, internal-only, full |
| `internal_ranges` | string | No | Internal IP ranges if internal scope included | "10.0.0.0/8, 172.16.0.0/12" |
| `authorization_letter` | string | Yes | Reference to authorization document | "Auth-ASM-2026-005.pdf" |
| `report_depth` | enum | No | Level of report detail | summary, detailed, full |

---

## Steps

### Step 1: Asset Discovery
**Action:** Identify all digital assets owned by or associated with the organization.
- Enumerate known domains from seed list
- Reverse WHOIS: find all domains registered to same registrant email, name, or organization
- ASN lookup: identify all IP ranges registered to the organization's ASN
- Shodan/Censys organization search: find all internet-facing assets attributed to the org
- Google search operators for org-attributed infrastructure
- Certificate transparency: extract SANs from issued certificates to find additional hosts
- Identify cloud assets: S3 buckets (permutation search), Azure blobs, GCP storage
- Enumerate SaaS and third-party services (Office 365, G-Suite, Salesforce) from MX/TXT records

**Output:** Master asset inventory with domains, IP ranges, cloud assets, and SaaS services.

### Step 2: Subdomain Enumeration
**Action:** Discover all subdomains across identified domains to map the complete web surface.
- Passive enumeration: Certificate Transparency (crt.sh, Cert Spotter), DNS Dumpster, SecurityTrails, VirusTotal
- Active DNS resolution: resolve all discovered subdomains, identify dead/dangling DNS
- DNS brute force: wordlist-based subdomain guessing with common prefixes (dev, staging, api, vpn, mail, etc.)
- Permutation enumeration: altdns permutations on known subdomains
- JavaScript file analysis: crawl live subdomains and extract new hostnames from JS source
- Check for subdomain takeover: identify CNAMEs pointing to unclaimed cloud services
- Virtual host enumeration: identify additional subdomains sharing the same IP

**Output:** Verified subdomain list with IP resolution, HTTP/HTTPS status codes, and subdomain takeover candidates flagged.

### Step 3: Port Scanning
**Action:** Identify all open ports and network services across the discovered asset inventory.
- Ping sweep and host liveness check across all identified IPs
- Fast port scan: top 1000 TCP ports across all live hosts (masscan for speed)
- Full port scan: 1-65535 TCP on high-priority targets
- UDP scan: top 100 UDP ports on all hosts
- Firewall and WAF detection: ACK probe, TTL analysis, banner analysis
- Identify network devices: load balancers, CDN edge nodes, VPN gateways
- Map port-to-host matrix for visual attack surface representation

**Output:** Port scan results matrix showing open ports per host, prioritized by exposure risk.

### Step 4: Service Identification
**Action:** Identify and version-fingerprint all services running behind open ports.
- Service version detection with Nmap -sV across all open ports
- Banner grabbing for custom or non-standard services
- HTTP/HTTPS title and technology enumeration (Httpx)
- Identify login portals, admin panels, development tools (Jenkins, Kibana, Grafana, Jupyter)
- Identify exposed databases: MongoDB, Elasticsearch, Redis, Memcached without authentication
- Enumerate email infrastructure: SMTP/IMAP open relays, SPF/DKIM/DMARC gaps
- Identify exposed remote access services: RDP, VNC, SSH, Telnet, RPC
- Document all externally exposed management interfaces

**Output:** Detailed service inventory with host, port, service, version, and risk classification.

### Step 5: Technology Fingerprinting
**Action:** Identify all technologies, frameworks, and software in use across the attack surface.
- Web technology detection: Wappalyzer, WhatWeb, HTTP header analysis
- CMS identification: WordPress, Drupal, Joomla, SharePoint, Confluence
- Framework versions: React, Angular, jQuery, Bootstrap — check for outdated versions
- Server software: Apache, Nginx, IIS — identify versions and EOL status
- Application server identification: Tomcat, JBoss, WebLogic, WebSphere
- Security header analysis: Missing CSP, X-Frame-Options, HSTS, Referrer-Policy
- SSL/TLS configuration: protocol versions, cipher suites, certificate details, expiry dates
- JavaScript dependency enumeration: extract libraries from HTML and JS files, check for known CVEs

**Output:** Technology stack map per asset, EOL and outdated component list, security header gaps summary.

### Step 6: Risk Assessment
**Action:** Assess, classify, and prioritize attack surface exposure by business risk.
- Score each exposed asset by: criticality, exposure level, vulnerability indicators, exploitability
- Identify the highest-risk "crown jewel" exposures (admin panels, dev tools, unauthenticated databases)
- Map exposure to business impact: what can an attacker do with each exposed service?
- Identify quick wins: assets that can be remediated immediately (subdomain takeovers, default credentials, open databases)
- Create risk heatmap: likelihood vs impact per asset category
- Compare findings to industry benchmarks (average external exposure for sector)
- Prioritize remediation backlog: P1 (immediate), P2 (30 days), P3 (90 days)

**Output:** Risk-ranked attack surface report with remediation priorities, quick wins, and executive risk heatmap.

---

## Veto Conditions

- **VETO:** No authorization for active scanning → "Passive OSINT only until authorization confirmed. Do not run active scans without written approval."
- **VETO:** Out-of-scope assets discovered and flagged → "Document but do not scan third-party assets even if DNS-related. Flag for client awareness."

---

## Output

Complete attack surface map including asset inventory, subdomain list, open port matrix, technology stack fingerprints, and risk-prioritized exposure report with remediation roadmap.

---

## Quality Criteria

- [ ] Written authorization on file before active scanning begins
- [ ] Passive OSINT completed before active enumeration
- [ ] Subdomain takeover candidates identified and validated
- [ ] All discovered assets verified as organization-owned before scanning
- [ ] SSL/TLS configuration assessed on all HTTPS services
- [ ] Security headers assessed on all web services
- [ ] Exposed admin panels and management interfaces documented
- [ ] Outdated and EOL components identified
- [ ] Risk scores assigned to all findings
- [ ] Remediation priorities defined as P1/P2/P3 with timeframes

---

*Task Version: 1.0 — attack-surface-mapping — @peter-kim*
