# Task: YouTube Visual Strategy

**Task ID:** youtube-strategy
**Version:** 1.0
**Purpose:** Build a cohesive YouTube visual strategy that drives recognition and CTR at scale
**Specialist:** @paddy-galloway
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `channel_url` | string | Yes | YouTube channel URL or handle | "https://youtube.com/@channelname" |
| `niche` | string | Yes | Channel topic and target audience | "Investing for beginners under 30" |
| `upload_frequency` | string | Yes | How often videos are published | "2x per week" |
| `team_size` | number | No | How many people produce thumbnails | 1 |
| `top_competitors` | list | No | 3-5 competitor channels to analyze | ["@MrBeast", "@GrahamStephan"] |
| `brand_colors` | list | No | Existing brand color codes | ["#FF5733", "#1A1A2E"] |
| `content_pillars` | list | No | Main content categories | ["Investing basics", "Stock picks", "Budgeting"] |

---

## Steps

### Step 1: Channel Branding Audit
**Action:** Evaluate the current visual identity of the channel as a whole system.
- Review channel art, profile picture, and thumbnail grid cohesion
- Score visual consistency across: color, typography, layout, face presence, branding element
- Identify which thumbnails immediately signal the channel vs. which look generic
- Assess mobile vs. desktop thumbnail readability
- Review video intros/outros and on-screen brand elements for consistency with thumbnails
**Output:** Channel Branding Audit with cohesion score (1-10) and primary inconsistencies.

### Step 2: Thumbnail System Design
**Action:** Design the full thumbnail system — not individual thumbnails, but the operating system behind them.
- Define the Visual Signature: the one element that appears in every thumbnail (color, shape, face framing, pattern)
- Design the Layout Grid: zones for face, text, and background element
- Establish the Typography System: primary font, secondary font, size hierarchy, treatment rules
- Define the Color System: brand color, contrast color, accent color, and neutrals
- Create thumbnail variants: Talking Head, Graphic-led, Lifestyle, Breaking News (for each content pillar)
**Output:** Thumbnail System Design Specification document.

### Step 3: Pattern Analysis of Top Performers
**Action:** Reverse-engineer what makes top-performing channels in the niche succeed visually.
- Select 3-5 competitor or aspirational channels
- For each: collect their top 10 thumbnails by view count
- Analyze across: composition, color temperature, face emotion, text style, visual hooks
- Identify patterns unique to high performers vs. mediocre channels in the niche
- Document the "niche visual conventions" — what viewers expect — and where there is room to differentiate
**Output:** Competitor Pattern Analysis with niche conventions and differentiation opportunities.

### Step 4: Style Guide Creation
**Action:** Document the complete visual style guide for YouTube content production.
- Brand Colors: hex codes, RGB, use cases, do/don't
- Typography: font names, weights, sizes, download links, fallbacks
- Photography/Capture Style: lighting direction, background style, wardrobe guidelines
- Facial Expression Guide: which emotions perform (curiosity, shock, excitement) vs. which don't (neutral, smiling only)
- Text Overlay Rules: max words, capitalization, outline vs. shadow, placement zones
- Icon & Graphic Style: flat vs. illustrated vs. photographic elements
**Output:** YouTube Style Guide (PDF or Figma doc) covering all visual elements.

### Step 5: Batch Production Workflow
**Action:** Build a production workflow that allows thumbnails to be created at scale without quality loss.
- Define the thumbnail production pipeline: shoot → select → edit → template → QA → publish
- Create a shot list for recurring thumbnail photo shoots (expressions, wardrobe, props by pillar)
- Build a file naming and organization convention for thumbnail assets
- Set up template files with pre-built components (text styles, color swatches, element library)
- Define QA checklist: 5-second test, mobile test, contrast check, brand consistency
- Estimate time-per-thumbnail target after system is operational
**Output:** Batch Production Workflow document + template file structure + QA checklist.

---

## Output

A complete YouTube Visual Strategy Package containing:
1. Channel Branding Audit
2. Thumbnail System Design Specification
3. Competitor Pattern Analysis
4. YouTube Style Guide
5. Batch Production Workflow

---

## Quality Criteria

- [ ] Visual Signature is defined — one element that appears consistently across all thumbnails
- [ ] Style guide covers all production needs without requiring daily design decisions
- [ ] Competitor analysis identifies at least 3 actionable differentiation opportunities
- [ ] Typography system includes font download links and size specifications
- [ ] Batch production workflow reduces per-thumbnail production time vs. current process
- [ ] QA checklist includes the 5-second test and mobile readability test
- [ ] Style guide is usable by a new team member without explanation

---

*Task Version: 1.0 — youtube-strategy*
