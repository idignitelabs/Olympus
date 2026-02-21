# Task: Photo Editing Workflow

**Task ID:** photo-editing
**Version:** 1.0
**Purpose:** Execute a professional photo editing workflow from import through final export
**Specialist:** @peter-mckinnon
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `photo_count` | number | Yes | Number of images to edit | 150 |
| `shoot_type` | string | Yes | Type of shoot | "Corporate headshots" |
| `editing_software` | enum | Yes | Primary editing tool | lightroom-classic, lightroom-cc, capture-one, photoshop, darktable |
| `deliverable_use` | string | Yes | Where final images will be used | "Website, LinkedIn, print brochure" |
| `style_reference` | string | No | Link or description of desired look | "Clean, neutral, slightly warm skin tones" |
| `client_selects` | number | No | Number of images client expects to receive | 20 |
| `deadline` | string | No | Delivery deadline | "3 business days" |

---

## Steps

### Step 1: Import and Cull
**Action:** Import all images and cull to the selects before any editing.
- Import RAW files into Lightroom/Capture One with the correct color profile applied
- Rename files on import using a consistent convention: `YYYYMMDD_ClientName_001`
- Apply import preset if one exists for this lighting scenario
- Cull in passes using Photo Mechanic or the Culling module:
  - Pass 1: eliminate technical rejects (eyes closed, motion blur, missed focus, bad expression) — rate 1 or reject
  - Pass 2: from remaining images, pick the best of similar frames — rate 4 or 5
  - Pass 3: from top picks, select the final edit count matching the deliverable
- Document cull ratio: images imported → images culled → selects
**Output:** Import catalog with selects flagged and culling ratio documented.

### Step 2: Global Adjustments
**Action:** Apply global (whole-image) adjustments to establish a consistent baseline.
- **White Balance:** Set precisely — use skin tone as reference; neutral skin is the goal unless stylized
- **Exposure:** Correct to place faces within 0 to +0.5 EV on the histogram
- **Contrast:** Start conservatively — use curve for precision rather than slider
- **Highlights & Shadows:** Recover blown highlights; open blocked shadows; retain dynamic range
- **Whites & Blacks:** Clip whites and blacks intentionally to anchor the tonal range
- **Clarity:** Use sparingly — 0 to +15 for commercial; negative for beauty/softness
- **Vibrance vs. Saturation:** Prefer Vibrance for natural skin; use Saturation with restraint
- Apply global settings as a sync base across all images from the same setup
**Output:** Global adjustment applied to all selects; sync baseline documented.

### Step 3: Local Adjustments
**Action:** Use local adjustment tools to refine specific areas of each image.
- **Gradient Filters:** Darken bright skies, balance uneven exposure from window light
- **Radial Filters:** Subtle vignette toward edges; brighten subject's face if shadowed
- **Brush Adjustments:** Brighten eyes (+exposure, +clarity, -shadows on whites); smooth harsh shadows under chin
- **Spot Healing:** Remove obvious distractions: sensor dust, power lines, temporary blemishes
- Target: each select should take no more than 3-5 minutes in local adjustments
**Output:** Local adjustments applied to all selects.

### Step 4: Retouching
**Action:** Perform skin retouching and cleanup appropriate for the deliverable.
- Corporate headshots: clean, natural retouching — remove blemishes and temporary imperfections; retain texture, lines, and character
- Beauty/commercial: frequency separation technique for skin smoothing while preserving pores
- Teeth: subtle brightening with the Adjustment Brush (Exposure +0.3 to +0.5, Saturation -20)
- Eyes: enhance sharpness with Clarity brush; brighten whites gently
- Flyaway hair: remove the most distracting ones; retain natural hairline
- NEVER over-retouch: the subject should look like themselves on their best day
**Output:** Retouching complete on all selects.

### Step 5: Color Grading
**Action:** Apply intentional color grading to create a cohesive look.
- Tone Curve: set the overall contrast signature — S-curve for standard, flat for matte look
- HSL Panel: adjust specific hues — bring skin tones into range (warm Orange/Red), calm oversaturated backgrounds
- Color Grading Panel (Split Toning): add warmth to shadows (amber/brown), keep highlights clean or slightly cool
- Camera Calibration: fine-tune the base color profile rendering
- Apply the same grade across all images from the same lighting setup via sync
**Output:** Color grading applied consistently across all selects.

### Step 6: Export Settings
**Action:** Configure and execute final export for all deliverables.
- **For Web/Digital:** JPEG, sRGB, Quality 85-90%, resize to longest edge as specified (e.g., 2048px)
- **For Print:** TIFF, AdobeRGB, maximum quality, no resize (full resolution)
- **File Naming:** `ClientName_ImageNumber_[web/print].[ext]`
- **Sharpening:** Output sharpening for screen (standard) or print (low/standard based on paper)
- Export to organized folder: `/Delivery/[ClientName]/web/` and `/Delivery/[ClientName]/print/`
- Count exported files against expected deliverable count before sending
**Output:** Export folder with all files organized by use case and format.

---

## Output

A complete Photo Editing Package containing:
1. Import Catalog with Selects Flagged
2. Global Adjustments Baseline
3. Local Adjustments Applied
4. Retouching Complete
5. Color Grade Applied
6. Export Folder (web + print, organized)

---

## Quality Criteria

- [ ] Culling pass eliminates all technical rejects before editing begins
- [ ] White balance is consistent across all images from the same setup
- [ ] Retouching is natural — subject looks like themselves, not over-processed
- [ ] Color grade is consistent across images from the same lighting scenario
- [ ] Exported file count matches agreed deliverable count
- [ ] Web exports are sRGB; print exports are AdobeRGB
- [ ] All exports are checked for consistent brightness — no dark outliers in the delivery folder

---

*Task Version: 1.0 — photo-editing*
