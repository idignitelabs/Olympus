# Task: Port Scanning

**Task ID:** port-scanning
**Version:** 1.0
**Purpose:** Perform systematic port scanning to discover all open ports, services, and operating systems across a target IP range or host list
**Specialist:** Automated
**Mode:** Automated

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `targets` | string | Yes | Target IPs, CIDRs, or host file | "192.168.1.0/24 or /targets/hosts.txt" |
| `scan_type` | enum | Yes | Depth of scan | fast (top 1000 TCP), full (all 65535 TCP + top 100 UDP), stealth |
| `rate_limit` | string | No | Max packet rate (masscan packets/sec) | "1000 (safe for prod), 10000 (lab/testing only)" |
| `authorization_letter` | string | Yes | Reference to authorization document | "Auth-Scan-2026-001.pdf" |
| `output_path` | string | Yes | Directory to save all scan output | "/reports/ports/example-corp-2026-02-21/" |
| `exclude_hosts` | string | No | IPs to exclude from scanning | "10.0.0.1, 10.0.0.254" |

---

## Steps

### Step 1: Host Discovery
**Action:** Identify which hosts in the target range are live before port scanning.
- ICMP ping sweep:
  ```bash
  nmap -sn -PE -PP -PM ${targets} -oG host-discovery.gnmap --excludefile ${exclude_hosts}
  ```
- ARP scan for local network (if applicable):
  ```bash
  arp-scan --localnet -o arp-results.txt
  ```
- TCP SYN ping to common ports for hosts that block ICMP:
  ```bash
  nmap -sn -PS22,80,443,3389 ${targets} -oG tcp-ping.gnmap
  ```
- Extract live hosts:
  ```bash
  grep "Up" host-discovery.gnmap | awk '{print $2}' | sort -u > live-hosts.txt
  grep "Up" tcp-ping.gnmap | awk '{print $2}' >> live-hosts.txt
  sort -u live-hosts.txt -o live-hosts.txt
  ```
- Document total host count: alive vs dead per subnet

**Output:** `live-hosts.txt` — deduplicated list of all live IP addresses. Host discovery statistics.

### Step 2: Port Scan
**Action:** Scan all live hosts for open TCP (and UDP) ports.
- Fast masscan for rapid initial discovery of all open TCP ports:
  ```bash
  masscan -iL live-hosts.txt -p1-65535 --rate=${rate_limit} --open-only -oJ masscan-tcp.json
  ```
- Extract open ports discovered by masscan:
  ```bash
  cat masscan-tcp.json | jq -r '.[] | .ip + ":" + (.ports[].port | tostring)' | sort -u > open-ports-list.txt
  python3 extract-masscan-ports.py masscan-tcp.json > unique-ports.txt  # comma-separated unique ports
  ```
- UDP scan of top 100 UDP ports on all live hosts:
  ```bash
  nmap -iL live-hosts.txt -sU --top-ports 100 -oA nmap-udp ${rate-opts}
  ```
- Store results to: `$output_path/ports/`

**Output:** `masscan-tcp.json`, `open-ports-list.txt` (host:port pairs), `nmap-udp.xml`.

### Step 3: Service Detection
**Action:** Identify services and versions running on all discovered open ports.
- Nmap service version detection on all open TCP ports found by masscan:
  ```bash
  nmap -iL live-hosts.txt -p$(cat unique-ports.txt) -sV --version-intensity 9 -sC -oA nmap-service-detection
  ```
- Banner grabbing for non-HTTP services:
  ```bash
  for port in 21 22 23 25 110 143 3306; do
    nmap -iL live-hosts.txt -p${port} --script banner -oG banner-${port}.gnmap
  done
  ```
- HTTP/HTTPS service enrichment with httpx:
  ```bash
  cat open-ports-list.txt | grep ":80\|:443\|:8080\|:8443\|:8888" | httpx -title -tech-detect -status-code -json -o httpx-web.json
  ```
- Store results to: `$output_path/services/`

**Output:** `nmap-service-detection.xml`, `httpx-web.json`, service inventory CSV.

### Step 4: OS Fingerprinting
**Action:** Determine the operating system of each discovered host.
- Nmap OS detection:
  ```bash
  nmap -iL live-hosts.txt -O --osscan-guess --fuzzy -oA nmap-os-detection
  ```
- Note: OS detection requires at minimum one open and one closed port per host; accuracy may vary
- Extract OS guesses per host:
  ```bash
  python3 parse-nmap-os.py nmap-os-detection.xml > os-inventory.csv
  ```
- Validate OS hints from banner grabbing and service detection (SSH banner contains OS hints, SMB version implies Windows version)
- Store results to: `$output_path/os/`

**Output:** `nmap-os-detection.xml`, `os-inventory.csv` (host, OS guess, confidence %).

### Step 5: Reporting
**Action:** Generate a structured port scan report.
- Statistics:
  - Total hosts alive, total hosts scanned
  - Total open TCP ports found, total open UDP ports
  - Port distribution: top 10 most common open ports
  - Service distribution: top 10 most common services identified
  - OS distribution: breakdown by OS type (Windows/Linux/Network device)
- Risk highlights: unusually exposed or interesting ports and services:
  - Management interfaces: 23 (Telnet), 161 (SNMP), 3389 (RDP), 5900 (VNC), 8080-8443 (web admin panels)
  - Legacy protocols: FTP (21), unencrypted SMTP (25), HTTP (80)
  - Database ports: 1433 (MSSQL), 3306 (MySQL), 5432 (PostgreSQL), 27017 (MongoDB), 9200 (Elasticsearch)
- Host inventory table: host | open ports | services | OS guess
- Generate report: `$output_path/port-scan-report-YYYY-MM-DD.html`

**Output:** `port-scan-report-YYYY-MM-DD.html`, `host-service-inventory.csv`, `risk-highlights.txt`.

---

## Output

Complete port scanning results: live host list, open port matrix, service version inventory, OS fingerprinting results, and structured scan report with risk highlights.

---

## Quality Criteria

- [ ] Authorization verified before any scanning begins
- [ ] Exclude list applied to avoid scanning out-of-scope hosts
- [ ] Both masscan (speed) and nmap (accuracy) used in combination
- [ ] UDP scan completed for top 100 ports
- [ ] Service version detection run on all open ports
- [ ] OS fingerprinting attempted on all live hosts
- [ ] HTTP/HTTPS services enriched with httpx title and technology detection
- [ ] Management interface ports (Telnet, RDP, VNC, SNMP) explicitly flagged in report
- [ ] Database ports explicitly flagged if exposed
- [ ] Scan duration and tool versions documented in methodology section

---

*Task Version: 1.0 — port-scanning — Automated*
