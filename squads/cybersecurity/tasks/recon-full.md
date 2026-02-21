# Task: Full Reconnaissance

**Task ID:** recon-full
**Version:** 1.0
**Purpose:** Perform comprehensive automated reconnaissance against a target to produce a complete external intelligence picture prior to security assessment
**Specialist:** Automated
**Mode:** Automated

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `target_domain` | string | Yes | Primary target domain | "example.com" |
| `organization_name` | string | Yes | Organization name for OSINT correlation | "Example Corp" |
| `additional_domains` | string | No | Additional in-scope domains | "example.io, examplecorp.net" |
| `ip_ranges` | string | No | Known IP ranges or ASN | "203.0.113.0/24, AS12345" |
| `authorization_letter` | string | Yes | Reference to authorization document | "Auth-Recon-2026-001.pdf" |
| `output_path` | string | Yes | Directory to save all output files | "/reports/recon/example-corp-2026-02-21/" |

---

## Steps

### Step 1: OSINT
**Action:** Collect passive open-source intelligence without sending requests to the target.
- Tools: theHarvester, Maltego (passive transforms), SpiderFoot, Recon-ng
- Collect: email addresses, employee names, job postings, technology mentions
- Check: Shodan for attributed assets, Censys organization search, FOFA
- Review: LinkedIn, GitHub, Pastebin, breach databases (via HIBP API)
- Google dorks: `site:example.com filetype:pdf`, `site:example.com inurl:admin`, `"example.com" password`
- Output all findings to: `$output_path/osint/`

**Output:** `osint-report.json` with email addresses, employee names, technology mentions, public breaches, and exposed documents.

### Step 2: Subdomain Enumeration
**Action:** Enumerate all subdomains of target domains passively and actively.
- Passive: `subfinder -d example.com -all -o passive-subdomains.txt`
- Certificate Transparency: `curl "https://crt.sh/?q=%.example.com&output=json"` → extract unique names
- DNS Dumpster, SecurityTrails API, VirusTotal subdomains (if API keys configured)
- Active brute force: `puredns bruteforce /wordlists/dns-subdomains-top1m.txt example.com -r /resolvers.txt`
- Permutation enumeration: `altdns -i passive-subdomains.txt -w /wordlists/altdns.txt -o permutations.txt && puredns resolve permutations.txt`
- DNS resolution: resolve all candidates, retain only live subdomains
- Check for subdomain takeover: `subjack -w live-subdomains.txt -ssl -c /fingerprints.json`
- Output all findings to: `$output_path/subdomains/`

**Output:** `live-subdomains.txt` (resolved), `takeover-candidates.txt`, `all-subdomains.txt` (unresolved full list).

### Step 3: Port Scanning
**Action:** Scan all live hosts for open ports.
- Host discovery: `nmap -sn 203.0.113.0/24 -oG alive-hosts.txt`; resolve subdomains to IPs, deduplicate
- Fast scan: `masscan -iL all-ips.txt -p1-65535 --rate=10000 -oJ masscan-results.json`
- Nmap service scan on ports found by masscan: `nmap -iL all-ips.txt -p$(ports-from-masscan) -sV -sC -O -oA nmap-full`
- UDP scan top 100: `nmap -iL all-ips.txt -sU --top-ports 100 -oA nmap-udp`
- Output all findings to: `$output_path/ports/`

**Output:** `nmap-full.xml`, `masscan-results.json`, `open-ports-summary.csv` (host, port, service, version).

### Step 4: Technology Fingerprinting
**Action:** Identify technologies, frameworks, and services across all live web endpoints.
- Enumerate live web services: `httpx -l live-subdomains.txt -ports 80,443,8080,8443,8888 -title -tech-detect -status-code -json -o httpx-results.json`
- Screenshot all web services: `gowitness file -f live-subdomains.txt -P $output_path/screenshots/`
- Technology detection: `whatweb -i live-subdomains.txt -a 3 --log-json $output_path/tech/whatweb.json`
- Security header check: `shcheck.py` or custom httpx header extraction for all HTTPS endpoints
- JS file extraction for additional endpoints and secrets: `getJS --input live-subdomains.txt | httpx | python3 linkfinder.py`
- SSL/TLS scan on all HTTPS endpoints: `testssl.sh --jsonfile $output_path/tls/testssl.json target`
- Output all findings to: `$output_path/tech/`

**Output:** `httpx-results.json`, `whatweb.json`, `screenshots/` directory, `tls-results.json`, `security-headers-summary.csv`.

### Step 5: Vulnerability Scanning
**Action:** Run automated vulnerability scanning against all discovered assets.
- Web vulnerability scan: `nuclei -l live-urls.txt -t /nuclei-templates/ -severity medium,high,critical -json -o nuclei-results.json`
- CVE-specific scan: `nuclei -l live-urls.txt -t /nuclei-templates/cves/ -json -o nuclei-cves.json`
- Exposed panels and services: `nuclei -l live-urls.txt -t /nuclei-templates/exposed-panels/ -json -o exposed-panels.json`
- Default credentials: `nuclei -l live-urls.txt -t /nuclei-templates/default-logins/ -json -o default-logins.json`
- Secrets in responses: `nuclei -l live-urls.txt -t /nuclei-templates/exposures/ -json -o exposures.json`
- Output all findings to: `$output_path/vulns/`

**Output:** `nuclei-results.json` with all findings, `high-critical-findings.json` filtered for triage.

### Step 6: Report Generation
**Action:** Generate a structured reconnaissance report from all collected data.
- Aggregate all outputs into unified data model
- Generate asset inventory: domains, IPs, open ports, services, technologies
- Generate finding summary: critical/high nuclei findings, takeover candidates, exposed panels
- Generate statistics: total subdomains, live hosts, open ports, technologies identified
- Produce executive summary: top 5 risk findings with explanation
- Produce technical appendix: full raw outputs and tool commands used
- Export to: `$output_path/report/recon-report-YYYY-MM-DD.html` (and `.json` for tool consumption)

**Output:** `recon-report-YYYY-MM-DD.html` with asset inventory, findings summary, statistics, and full technical appendix.

---

## Output

Complete automated reconnaissance package: subdomain list, port scan results, technology fingerprints, nuclei vulnerability findings, screenshots, and HTML reconnaissance report.

---

## Quality Criteria

- [ ] Written authorization verified before any active scanning
- [ ] All tool outputs saved to organized output directory
- [ ] Subdomain takeover candidates identified and validated
- [ ] All live subdomains resolved to current IPs
- [ ] All open ports have service version information
- [ ] Technology fingerprinting completed on all HTTP/HTTPS services
- [ ] Screenshots captured for all web endpoints
- [ ] Nuclei scan completed with high/critical filter applied
- [ ] Report generated in both HTML and JSON formats
- [ ] Total reconnaissance time and tools used documented

---

*Task Version: 1.0 — recon-full — Automated*
