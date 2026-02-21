# Task: YouTube Thumbnail Optimization

**Task ID:** thumbnail-optimization
**Version:** 1.0
**Purpose:** Optimize YouTube thumbnails to maximize Click-Through Rate (CTR)
**Specialist:** @paddy-galloway
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `channel_url` | string | Yes | YouTube channel URL or handle | "https://youtube.com/@channelname" |
| `niche` | string | Yes | Channel topic or niche | "Personal finance for millennials" |
| `current_ctr` | number | No | Current average CTR percentage | 3.2 |
| `top_performing_videos` | list | No | URLs of best-performing videos | ["youtube.com/watch?v=xxx"] |
| `thumbnail_access` | enum | Yes | Can thumbnails be reviewed directly? | yes, no, screenshots-only |
| `target_ctr` | number | No | Target CTR to achieve | 6.0 |
| `upload_frequency` | string | No | How often videos are uploaded | "3x per week" |

---

## Steps

### Step 1: Channel Audit
**Action:** Conduct a comprehensive audit of the channel's current thumbnail state.
- Review the last 20 thumbnails as a grid (as a viewer would see them on the channel page)
- Assess visual consistency: color palette, font usage, face presence, branding elements
- Identify thumbnail style: talking head, graphic, lifestyle, text-only, hybrid
- Note which thumbnails visually "pop" vs. blend into the grid
- Check thumbnail performance against video view count (high views + low CTR = good video, bad thumbnail)
**Output:** Channel Audit Report — consistency score, style classification, top/bottom performers identified.

### Step 2: Thumbnail Analysis (CTR Data)
**Action:** Analyze performance data to find patterns that correlate with high CTR.
- Sort thumbnails by CTR (high to low)
- Find commonalities in top 20% CTR thumbnails: elements, colors, facial expressions, text style
- Find commonalities in bottom 20% CTR thumbnails: what they lack
- Cross-reference with impression volume (high impressions validate the sample)
- Identify the "CTR cliff" — where does CTR drop off and what changed?
**Output:** CTR Analysis Report — pattern findings, winning elements, losing elements.

### Step 3: Design Principles Application
**Action:** Apply the core thumbnail design principles to create a framework for the channel.
```
Contrast    → Every thumbnail must have a clear foreground/background separation
Faces       → Human faces with strong, clear emotions outperform non-face thumbnails in most niches
Text        → 3-5 words maximum; use text to add context the image doesn't provide (not repeat it)
Color       → Pick 2-3 dominant colors; avoid colors that blend with YouTube's red/white interface
Curiosity   → Create an open loop — thumbnail + title should make the click feel necessary
Zoom        → Faces should be large enough to read expression on mobile (test at thumbnail size)
```
- Score current thumbnails against each principle
- Identify the highest-leverage improvement for this specific channel
**Output:** Design Principles Scorecard for the channel with priority improvement areas.

### Step 4: A/B Test Plan
**Action:** Design a structured A/B test plan to validate improvements.
- Select 3-5 recent videos with at least 1,000 impressions for testing
- For each video, design an alternate thumbnail that changes ONE variable (color, face expression, text, background)
- Define test duration: minimum 7 days or 500 impressions after change
- Set success threshold: new thumbnail wins if CTR improves by 15%+
- Document current CTR as baseline for each test video
- Schedule test launch and review dates
**Output:** A/B Test Plan with test videos, variables, baselines, and review schedule.

### Step 5: Template Creation
**Action:** Build a reusable thumbnail template system for the channel.
- Design 2-3 master thumbnail templates based on winning elements identified
- Template must include: face zone, text zone, background zone, branding element
- Specify font: name, size, weight, color, and outline/shadow settings
- Specify color palette: primary, secondary, accent, and when to use each
- Document production checklist: steps to complete each thumbnail from template
- Export Figma/Canva/Photoshop file with locked structure and editable zones
**Output:** Thumbnail Template System (files + documentation) ready for production.

---

## Output

A complete YouTube Thumbnail Optimization Package containing:
1. Channel Audit Report
2. CTR Analysis Report
3. Design Principles Scorecard
4. A/B Test Plan
5. Thumbnail Template System

---

## Quality Criteria

- [ ] Audit covers minimum 20 most recent thumbnails
- [ ] CTR analysis based on actual data, not visual preference
- [ ] Design principles scored with evidence from the channel's own data
- [ ] A/B tests change one variable at a time — no multivariate confusion
- [ ] Templates are production-ready, not concept-only
- [ ] Templates include face zone large enough to read expression at mobile size
- [ ] Text in templates is 3-5 words maximum by design constraint

---

*Task Version: 1.0 — thumbnail-optimization*
