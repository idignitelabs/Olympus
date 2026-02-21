# Data Quality Gate Checklist

**Checklist ID:** DATA-QG-001
**Version:** 1.0
**Purpose:** Validate data quality before any analysis, model, or report is produced or shared
**Owner:** @data-chief / Data Intelligence Squad
**Usage:** Run this checklist on every dataset before proceeding with any task in `tasks/`

---

## How to Use

Before starting any data-dependent task:
1. Run through all sections of this checklist
2. Mark each item as `[x]` (pass), `[!]` (warning — document and proceed with caution), or `[X]` (fail — stop and resolve before proceeding)
3. Any `[X]` (fail) item is a hard blocker. Do not proceed until resolved.
4. Any `[!]` (warning) item must be documented in the analysis caveats section

**Gate Decision:**
- All `[x]` → Green Light: proceed with analysis
- Any `[!]` with no `[X]` → Yellow Light: proceed with documented caveats
- Any `[X]` → Red Light: stop and resolve before proceeding

---

## Section 1: Data Freshness

Validates that the data is current enough for the intended analysis.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 1.1 | Data source last updated date is confirmed | [ ] | |
| 1.2 | Data is within the required freshness window for this task | [ ] | |
| 1.3 | No unexpected data freeze or pipeline interruption in last 7 days | [ ] | |
| 1.4 | Real-time or near-real-time signals have latency within acceptable range | [ ] | |
| 1.5 | Analysis date is clearly defined and matches the dataset reference date | [ ] | |

**Freshness Standard by Analysis Type:**

| Analysis | Maximum Acceptable Data Age |
|----------|-----------------------------|
| CLV / RFM segmentation | 24 hours from last transaction |
| Health score calculation | 24 hours from last usage event |
| Churn risk scoring | 24 hours from last behavioral signal |
| Attribution / dashboard | 48 hours from last channel report |
| Community metrics | 7 days from last platform export |
| PMF survey analysis | Data must be from active collection window |

---

## Section 2: Completeness

Validates that all required fields are present and sufficiently populated.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 2.1 | All required fields for this task are present in the dataset | [ ] | |
| 2.2 | Customer/user ID field has 0% null values | [ ] | |
| 2.3 | Date/timestamp field has < 1% null values | [ ] | |
| 2.4 | Monetary/value field has < 2% null values | [ ] | |
| 2.5 | No required join key is missing between tables | [ ] | |
| 2.6 | Record count matches expected volume (no silent truncation) | [ ] | |
| 2.7 | All customer segments defined in scope are represented in the data | [ ] | |

**Completeness Thresholds:**

| Field Type | Hard Fail Threshold | Warning Threshold |
|------------|--------------------|--------------------|
| Primary key (customer_id, user_id) | > 0% null | N/A |
| Date fields | > 1% null | > 0.1% null |
| Monetary fields | > 2% null | > 0.5% null |
| Categorical fields (segment, channel) | > 5% null | > 2% null |
| Behavioral fields (feature flags, events) | > 10% null | > 5% null |

---

## Section 3: Accuracy

Validates that the data values are within expected and logical ranges.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 3.1 | Transaction values are all positive (no negative revenue unless intentional) | [ ] | |
| 3.2 | Date values are within logical range (no future dates in historical data) | [ ] | |
| 3.3 | Date values are not suspiciously old (no transactions from before product launched) | [ ] | |
| 3.4 | Customer ID format is consistent across all records | [ ] | |
| 3.5 | Monetary values are within expected distribution (no 10x outliers without explanation) | [ ] | |
| 3.6 | Percentages and rates are within 0–100% range (or 0–1 for decimal) | [ ] | |
| 3.7 | Categorical values match the expected enumeration (no typos or unmapped values) | [ ] | |
| 3.8 | Geographic or segment codes are valid and mapped to known categories | [ ] | |
| 3.9 | Metric totals reconcile against known source-of-truth figures (spot check) | [ ] | |

**Outlier Protocol:**
- Values beyond 3 standard deviations must be investigated before inclusion
- Identified outliers: document in analysis caveats and decide to include or exclude
- Never silently remove outliers — document all exclusions

---

## Section 4: Consistency

Validates that data is consistent within the dataset and across sources.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 4.1 | The same customer_id refers to the same customer across all tables | [ ] | |
| 4.2 | Revenue figures match between CRM, billing system, and analytics (within 2% tolerance) | [ ] | |
| 4.3 | Session counts from analytics match platform-reported MAU/DAU (within 5% tolerance) | [ ] | |
| 4.4 | Time zones are consistent across all date fields (or explicitly converted to UTC) | [ ] | |
| 4.5 | Currency is consistent (or explicitly converted to a single currency) | [ ] | |
| 4.6 | Duplicate records have been identified and handled | [ ] | |
| 4.7 | Deduplication method is documented (which record was kept and why) | [ ] | |
| 4.8 | Segment or cohort definitions are consistent with previous analyses | [ ] | |
| 4.9 | Test accounts, internal users, and bot traffic have been excluded | [ ] | |

**Reconciliation Tolerance:**

| Metric Type | Acceptable Variance | Hard Fail Variance |
|-------------|--------------------|--------------------|
| Revenue / financial | < 2% | >= 5% |
| User counts | < 5% | >= 10% |
| Event counts | < 5% | >= 15% |
| Conversion rates | < 2pp | >= 5pp |

---

## Section 5: Documentation

Validates that the data is documented well enough to be understood, reproduced, and audited.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 5.1 | Data source and extraction method are documented | [ ] | |
| 5.2 | SQL query or transformation script is saved and version-controlled | [ ] | |
| 5.3 | All field definitions are documented (what does "active user" mean here?) | [ ] | |
| 5.4 | Filters and exclusions applied are documented with reasons | [ ] | |
| 5.5 | Analysis window (date range) is explicitly defined | [ ] | |
| 5.6 | Known data limitations are documented as caveats | [ ] | |
| 5.7 | The person who prepared the data and the preparation date are recorded | [ ] | |
| 5.8 | Previous version of this dataset (if applicable) is stored for comparison | [ ] | |

---

## Section 6: Test Accounts & Contamination

Validates that internal, test, or non-representative data is excluded.

| # | Check | Status | Notes |
|---|-------|--------|-------|
| 6.1 | Internal/employee accounts are identified and excluded | [ ] | |
| 6.2 | Test accounts (test@, qa@, staging users) are identified and excluded | [ ] | |
| 6.3 | Bot traffic and non-human sessions are filtered (if applicable) | [ ] | |
| 6.4 | Sandbox or development environment data is not mixed with production data | [ ] | |
| 6.5 | Churned accounts excluded where analysis is restricted to active customers | [ ] | |

---

## Final Gate Decision

| Section | Status | Blocker? |
|---------|--------|----------|
| 1. Freshness | [ ] Pass / [ ] Warning / [ ] Fail | |
| 2. Completeness | [ ] Pass / [ ] Warning / [ ] Fail | |
| 3. Accuracy | [ ] Pass / [ ] Warning / [ ] Fail | |
| 4. Consistency | [ ] Pass / [ ] Warning / [ ] Fail | |
| 5. Documentation | [ ] Pass / [ ] Warning / [ ] Fail | |
| 6. Test Contamination | [ ] Pass / [ ] Warning / [ ] Fail | |

**Overall Gate Status:** [ ] Green (proceed) / [ ] Yellow (proceed with caveats) / [ ] Red (stop)

**Documented Caveats (if Yellow):**
1. [Caveat 1: description and impact on analysis]
2. [Caveat 2]

**Resolved Blockers (if previously Red):**
- [Blocker] → [Resolution] → [Date resolved]

**Analyst Sign-Off:** _____________________ Date: ___________

---

*Data Quality Gate Checklist v1.0 — Data Intelligence Squad*
