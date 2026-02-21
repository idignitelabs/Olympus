# Task: Secrets Detection

**Task ID:** secrets-detection
**Version:** 1.0
**Purpose:** Scan repositories, file systems, and environment configurations for exposed secrets including API keys, passwords, tokens, and private keys, and track remediation
**Specialist:** Automated
**Mode:** Automated

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `scan_targets` | string | Yes | What to scan: git repos, directories, or both | "git repos: github.com/org/*, /srv/apps/, CI/CD pipeline" |
| `github_org` | string | No | GitHub organization to scan (all repos) | "my-org" |
| `local_paths` | string | No | Local filesystem paths to scan | "/opt/apps/, /etc/nginx/conf.d/" |
| `scan_git_history` | boolean | No | Scan full git history (not just HEAD) | true (recommended) |
| `output_path` | string | Yes | Directory to save all results | "/reports/secrets/2026-02-21/" |
| `baseline_file` | string | No | Path to existing baseline (known false positives) | "/baselines/secrets-baseline.json" |
| `notify_owners` | boolean | No | Send notifications to repo owners upon critical find | false |

---

## Steps

### Step 1: Repository Scanning
**Action:** Scan all Git repositories for secrets in current code and full commit history.
- Clone or access all target repositories
- Run Gitleaks on each repository (full history scan):
  ```bash
  gitleaks detect --source=. --report-path=$output_path/repos/${repo_name}-gitleaks.json --report-format=json --log-level=warn
  ```
- Run TruffleHog for additional pattern coverage:
  ```bash
  trufflehog git file://. --json > $output_path/repos/${repo_name}-trufflehog.json
  ```
- Scan entire GitHub organization (if github_org provided):
  ```bash
  trufflehog github --org=${github_org} --json > $output_path/github-org-scan.json
  ```
- Check for secrets in GitHub Actions workflow files, Dockerfile, docker-compose, CI config files
- Merge and deduplicate findings across tools
- Apply baseline exclusions if baseline_file provided

**Output:** `repos/` directory with per-repo scan results, `github-org-scan.json`, merged findings list.

### Step 2: File System Scanning
**Action:** Scan local file system paths for secrets in configuration files and application directories.
- Gitleaks filesystem scan:
  ```bash
  for path in ${local_paths}; do
    gitleaks detect --source="${path}" --no-git --report-path=$output_path/fs/$(basename ${path})-gitleaks.json --report-format=json
  done
  ```
- TruffleHog filesystem scan:
  ```bash
  trufflehog filesystem ${path} --json > $output_path/fs/${path_name}-trufflehog.json
  ```
- Custom grep patterns for common secrets formats not covered by default rules:
  ```bash
  grep -rn --include="*.conf" --include="*.yaml" --include="*.yml" --include="*.env" --include="*.properties" \
    -E "(password|passwd|secret|api_key|api-key|token|private_key)\s*[=:]\s*['\"]?[A-Za-z0-9+/]{8,}" \
    ${path} > $output_path/fs/custom-grep.txt
  ```
- Scan backup files, log files, and temporary directories commonly forgotten: `.bak`, `.old`, `.log`, `/tmp/`
- Check web root for exposed sensitive files: `.env`, `.git/`, `config.php`, `database.yml`, `credentials.json`

**Output:** `fs/` directory with per-path scan results and custom grep output.

### Step 3: Environment Variable Audit
**Action:** Audit environment variables and configuration management for secrets exposure.
- Container environment variable scan: check Docker/Kubernetes secrets management
  - Verify Kubernetes Secrets are not stored as plaintext in pod specs or Helm values files
  - Check for secrets in Kubernetes ConfigMaps (should only use Secrets)
  ```bash
  kubectl get pods --all-namespaces -o json | jq '.items[].spec.containers[].env[]? | select(.value != null) | select(.value | length > 8)' > k8s-env-vars.json
  ```
- CI/CD pipeline audit:
  - Check GitHub Actions for hardcoded secrets in workflow YAML files
  - Verify CircleCI / Jenkins / GitLab CI configs do not contain inline secrets
  - Audit CI/CD secret store configuration: are all secrets referenced as variables?
- Infrastructure as Code audit: scan Terraform, CloudFormation, Pulumi for hardcoded credentials
  ```bash
  tfsec . --format json > $output_path/iac/tfsec-results.json
  checkov -d . --framework terraform,cloudformation --output json > $output_path/iac/checkov-results.json
  ```
- Application configuration files: `.env`, `appsettings.json`, `application.properties`, `config.yaml`

**Output:** `k8s-env-vars.json`, CI/CD audit results, IaC scan results, configuration file scan results.

### Step 4: API Key Detection
**Action:** Specifically target API keys and service credentials using provider-specific patterns.
- Run Nuclei exposure templates targeting credential exposure:
  ```bash
  nuclei -l web-targets.txt -t /nuclei-templates/exposures/tokens/ -json -o $output_path/api-keys/nuclei-tokens.json
  ```
- Validate discovered API keys against their respective services (carefully and with client permission):
  ```bash
  # Example: validate AWS key pair
  AWS_ACCESS_KEY_ID=${found_key} aws sts get-caller-identity 2>&1 | grep -q "Account" && echo "VALID: ${found_key}" || echo "INVALID"
  ```
- Common key patterns to specifically search for:
  - AWS: `AKIA[0-9A-Z]{16}` and accompanying secret key
  - GitHub Personal Access Token: `ghp_[A-Za-z0-9]{36}`
  - Slack Token: `xoxb-[0-9]{11,13}-[0-9]{11,13}-[a-zA-Z0-9]{24}`
  - Stripe: `sk_live_[0-9a-zA-Z]{24}`
  - Twilio: `SK[0-9a-fA-F]{32}`
  - Generic JWT: `eyJ[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*`
- Do NOT attempt to use found credentials beyond identity verification. Document and report only.

**Output:** `api-keys/` directory with detected keys by provider, validation results (valid/invalid/unknown).

### Step 5: Remediation Tracking
**Action:** Prioritize, assign, and track remediation of all confirmed secret exposures.
- Triage all findings:
  - Critical: validated active credential with confirmed access (AWS key, DB password)
  - High: credential pattern strongly matching known format in code or config (unvalidated)
  - Medium: generic secret-like pattern (may be test data, placeholder, or false positive)
  - Low: commented-out credential, historical commit secret (already rotated likely)
- For each confirmed finding: create remediation ticket with secret type, file/repo location, line number, commit hash (if historical)
- Immediate actions for Critical findings:
  1. Rotate/revoke the credential immediately — do not wait for code fix
  2. Audit access logs for the compromised credential for unauthorized use
  3. Remove from code and purge from git history: `git filter-repo --path-glob '*.env' --invert-paths`
  4. Update to use secrets manager (Vault, AWS Secrets Manager, GitHub Actions Secrets)
- Track remediation status: Open, In Progress, Remediated, Verified Closed
- Re-scan after remediation to confirm closure
- Generate baseline file for future scans to exclude confirmed false positives

**Output:** Remediation tracking register with finding, severity, owner, status, and verification date. Updated baseline file.

---

## Output

Complete secrets detection report: scan results from repositories, file system, environment variables, and API keys; triaged finding list with severity; remediation tracking register; and updated baseline for ongoing scanning.

---

## Quality Criteria

- [ ] Full git history scanned (not only HEAD)
- [ ] Multiple detection tools used (Gitleaks + TruffleHog minimum)
- [ ] IaC files scanned (Terraform, CloudFormation, Kubernetes)
- [ ] CI/CD pipeline configuration files scanned
- [ ] API keys validated (valid/invalid) where safe to do so
- [ ] Critical findings escalated immediately for credential rotation
- [ ] Access logs reviewed for any confirmed exposed active credentials
- [ ] Git history purge instructions provided for historical secrets
- [ ] Remediation tracking register created with owners and deadlines
- [ ] Baseline file updated and committed to prevent future false positive noise
- [ ] Re-scan confirmation step defined in remediation workflow

---

*Task Version: 1.0 — secrets-detection — Automated*
