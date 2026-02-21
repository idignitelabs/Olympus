# Task: Subdomain Enumeration

**Task ID:** subdomain-enumeration
**Version:** 1.0
**Purpose:** Perform exhaustive subdomain enumeration combining passive and active techniques to discover the complete subdomain surface of target domains
**Specialist:** Automated
**Mode:** Automated

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `target_domains` | string | Yes | Target domain(s) to enumerate | "example.com, example.io" |
| `passive_only` | boolean | No | Restrict to passive techniques only (no brute force) | false |
| `wordlist_size` | enum | No | Wordlist size for brute force | small (10K), medium (100K), large (1M) |
| `resolvers` | string | No | Path to custom resolver list | "/resolvers/public-resolvers-validated.txt" |
| `takeover_check` | boolean | No | Run subdomain takeover detection | true |
| `authorization_letter` | string | Yes | Reference to authorization document | "Auth-Sub-2026-001.pdf" |
| `output_path` | string | Yes | Output directory for all results | "/reports/subdomains/example-com/" |

---

## Steps

### Step 1: Passive Enumeration
**Action:** Collect subdomains from non-intrusive third-party sources without touching the target.
- Certificate Transparency logs:
  ```bash
  curl -s "https://crt.sh/?q=%.${domain}&output=json" | jq -r '.[].name_value' | sed 's/\*\.//g' | sort -u > crt-subdomains.txt
  ```
- Subfinder (aggregates 50+ passive sources):
  ```bash
  subfinder -d ${domain} -all -silent -o subfinder-results.txt
  ```
- Amass passive mode:
  ```bash
  amass enum -passive -d ${domain} -o amass-passive.txt
  ```
- theHarvester:
  ```bash
  theHarvester -d ${domain} -b all -f theharvester-output
  ```
- VirusTotal, SecurityTrails, Shodan (via API keys if configured)
- Merge and deduplicate all passive sources:
  ```bash
  cat *.txt | sort -u > passive-all.txt
  ```

**Output:** `passive-all.txt` — deduplicated list of all passively discovered subdomain candidates.

### Step 2: Active Enumeration
**Action:** Discover additional subdomains through DNS zone-related active techniques.
- DNS zone transfer attempt (expected to fail, but must try):
  ```bash
  dig axfr @ns1.example.com example.com
  ```
- Amass active mode with brute force:
  ```bash
  amass enum -active -d ${domain} -brute -w /wordlists/subdomains-top1million-5000.txt -o amass-active.txt
  ```
- DNSX for valid resolution check of passive results:
  ```bash
  dnsx -l passive-all.txt -silent -o resolved-passive.txt
  ```
- Web crawling for additional subdomains in JS files and HTML:
  ```bash
  httpx -l resolved-passive.txt -silent | getJS --complete | linkfinder -i - -o - | grep -oP 'https?://[a-zA-Z0-9\-\.]+\.example\.com' | sort -u > crawled-subs.txt
  ```
- Merge active results with passive:
  ```bash
  cat resolved-passive.txt amass-active.txt crawled-subs.txt | sort -u > all-candidates.txt
  ```

**Output:** `all-candidates.txt` — combined subdomain candidates from passive and active techniques.

### Step 3: DNS Brute Force
**Action:** Discover additional subdomains not appearing in passive sources through wordlist-based brute force.
- Select wordlist based on wordlist_size parameter:
  - small: `best-dns-wordlist-10k.txt`
  - medium: `subdomains-top1million-110000.txt`
  - large: `dns-jhaddix-all.txt`
- Run puredns brute force:
  ```bash
  puredns bruteforce ${wordlist} ${domain} -r ${resolvers} --write puredns-brute.txt --write-wildcards wildcards.txt
  ```
- Permutation enumeration based on found subdomains:
  ```bash
  alterx -l resolved-passive.txt -silent | dnsx -silent > alterx-results.txt
  ```
- Merge with previous results:
  ```bash
  cat all-candidates.txt puredns-brute.txt alterx-results.txt | sort -u > all-resolved.txt
  ```

**Output:** `puredns-brute.txt`, `all-resolved.txt` — all discovered live subdomains including brute force results.

### Step 4: Validation
**Action:** Validate and enrich all discovered subdomains.
- Full DNS resolution of all candidates:
  ```bash
  dnsx -l all-resolved.txt -a -aaaa -cname -mx -ns -txt -resp -json -o dns-records.json
  ```
- HTTP/HTTPS probing:
  ```bash
  httpx -l all-resolved.txt -ports 80,443,8080,8443 -title -status-code -tech-detect -content-length -follow-redirects -json -o httpx-live.json
  ```
- Extract final live subdomain list:
  ```bash
  cat httpx-live.json | jq -r '.url' | sort -u > live-web-subdomains.txt
  ```
- Subdomain takeover check:
  ```bash
  subjack -w all-resolved.txt -ssl -c /fingerprints.json -o takeover-candidates.txt -v
  ```
- Dangling CNAME check: DNS entries with CNAME pointing to deprovisioned cloud services

**Output:** `dns-records.json`, `httpx-live.json`, `live-web-subdomains.txt`, `takeover-candidates.txt`.

### Step 5: Reporting
**Action:** Generate a structured subdomain enumeration report.
- Statistics summary:
  - Total candidates discovered (passive, active, brute force per source)
  - Total live resolved subdomains
  - Total HTTP/HTTPS live web endpoints
  - Subdomain takeover candidates count
- Top-level domain breakdown: how many subdomains per root domain
- Service breakdown: HTTP vs HTTPS, port distribution
- Technology summary: top 10 technologies identified across subdomains
- Takeover candidates: detailed list with affected subdomain, CNAME target, and risk explanation
- Scope for next phase: `live-web-subdomains.txt` as input to port scanning or vulnerability scanning
- Generate report: `$output_path/subdomain-enum-report-YYYY-MM-DD.md`

**Output:** `subdomain-enum-report-YYYY-MM-DD.md` with statistics, findings summary, takeover candidates, and methodology notes.

---

## Output

Complete subdomain enumeration results: passive candidates list, brute force results, validated live subdomains, HTTP/HTTPS probe results, subdomain takeover candidates, and enumeration report.

---

## Quality Criteria

- [ ] Authorization verified before active enumeration begins
- [ ] Passive enumeration uses at minimum crt.sh and subfinder
- [ ] DNS zone transfer attempted on all discovered nameservers
- [ ] Brute force wordlist size matches requested parameter
- [ ] All discovered subdomains resolved via dnsx to validate liveness
- [ ] HTTP/HTTPS probing completed on all resolved subdomains
- [ ] Subdomain takeover detection run if enabled
- [ ] Permutation enumeration run on discovered subdomains
- [ ] All tools and wordlists documented in methodology section
- [ ] Final live subdomain list ready as input for next assessment phase

---

*Task Version: 1.0 — subdomain-enumeration — Automated*
