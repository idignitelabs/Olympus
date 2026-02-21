# Campaign Brief Template

> **Template ID:** campaign-brief-tmpl
> **Used By:** traffic-masters (*create-campaign)
> **Format:** Complete paid advertising campaign brief

---

## Meta

| Field | Value |
|-------|-------|
| **Date:** | {date} |
| **Campaign Name:** | {campaign_name} |
| **Platform:** | {platform} |
| **Product:** | {product_name} |
| **Monthly Budget:** | {budget} |
| **Author:** | @traffic-masters (Blitz) |

---

## 1. Campaign Objective

| Field | Value |
|-------|-------|
| **Funnel Stage:** | {TOFU / MOFU / BOFU} |
| **Objective:** | {campaign_objective — e.g., Conversions} |
| **Conversion Event:** | {specific_event — e.g., TrialSignup} |
| **ROAS Target:** | {target}x |
| **CPA Ceiling:** | ${ceiling} |
| **Duration:** | {start_date} → {end_date} |

---

## 2. Audience Architecture

| Ad Set | Audience | Targeting | Budget Share | Daily Spend |
|--------|----------|-----------|-------------|-------------|
| {AS1} | {audience_name} | {targeting_params} | {%} | ${daily} |
| {AS2} | {audience_name} | {targeting_params} | {%} | ${daily} |
| {AS3} | {audience_name} | {targeting_params} | {%} | ${daily} |
| {AS4} | {audience_name} | {targeting_params} | {%} | ${daily} |

### Negative Audiences
- {exclusion_1}
- {exclusion_2}
- {exclusion_3}

---

## 3. Creative Plan

| Variant | Format | Copy Angle | CTA | Audience |
|---------|--------|------------|-----|----------|
| {V1} | {image/video/carousel} | {angle} | {cta_text} | {target_ad_set} |
| {V2} | {format} | {angle} | {cta_text} | {target_ad_set} |
| {V3} | {format} | {angle} | {cta_text} | {target_ad_set} |

### Creative Requirements
- **Dimensions:** {platform_dimensions}
- **Video Length:** {max_seconds}
- **Character Limits:** Headline {N} / Description {N} / CTA {N}

---

## 4. Landing Page

| Field | Value |
|-------|-------|
| **URL:** | {landing_page_url} |
| **Message Match:** | {how ad copy aligns with landing page} |
| **Conversion Action:** | {what user does on page} |

---

## 5. Tracking Setup

| Component | Details |
|-----------|---------|
| **Pixel:** | {pixel_id} on {pages} |
| **UTM Scheme:** | `utm_source={source}&utm_medium=paid&utm_campaign={campaign}&utm_content={variant}` |
| **Server-Side:** | {CAPI / GTM / none} |
| **Events:** | {list_of_conversion_events} |

---

## 6. A/B Test Plan

| Week | Test Variable | Variants | Success Metric |
|------|--------------|----------|----------------|
| 1 | {variable} | {A vs B} | {metric} |
| 2 | {variable} | {A vs B} | {metric} |
| 3 | {variable} | {A vs B} | {metric} |
| 4 | Scale winner | — | {metric} |

---

## 7. Kill Criteria

| Condition | Action |
|-----------|--------|
| CPA > {2x target} for 7 days | Pause ad set |
| ROAS < 1.0x after learning phase | Review and restructure |
| Budget pacing > 130% | Reduce daily budget |
| Frequency > 4.0 | Refresh creatives |

---

## 8. Reporting Cadence

| Period | Frequency | Report |
|--------|-----------|--------|
| Week 1 | Daily | Key metrics check |
| Week 2-4 | Every 3 days | Performance review |
| Monthly | Monthly | Full ROI analysis |

---

*Template: campaign-brief-tmpl v1.0 — @traffic-masters*
