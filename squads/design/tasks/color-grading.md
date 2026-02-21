# Task: Color Grading

**Task ID:** color-grading
**Version:** 1.0
**Purpose:** Apply professional color grading to create a cohesive, intentional look across a photo set or video
**Specialist:** @peter-mckinnon
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `media_type` | enum | Yes | Type of media being graded | photo, video, mixed |
| `project_name` | string | Yes | Project or client name | "Acme Brand Campaign 2026" |
| `mood` | string | Yes | Desired emotional tone of the final look | "Cinematic, slightly cool, high contrast" |
| `image_count` | number | No | Number of images in the set | 80 |
| `software` | enum | Yes | Grading software to use | lightroom, capture-one, davinci-resolve, premiere-pro |
| `reference_look` | string | No | Film, photographer, or visual reference for the look | "Arrival (2016), teal shadows, desaturated mids" |
| `skin_tone_subjects` | string | No | Description of skin tones present | "Mix of fair and medium skin tones" |
| `lut_delivery` | boolean | No | Does the client need a LUT file at the end? | true |

---

## Steps

### Step 1: Mood Definition
**Action:** Translate the emotional brief into a precise technical color direction.
- Define the look in three layers:
  - **Tonal:** Bright/dark? High contrast/flat? Lifted blacks or crushed?
  - **Temperature:** Warm/cool/neutral in highlights? In shadows? Cross-processed?
  - **Saturation:** Vibrant/natural/desaturated? Which colors are emphasized or muted?
- Create a Look Sheet: select 5-10 reference images that capture the desired mood
- Identify the signature elements: what makes this grade immediately recognizable?
- Define what this grade is NOT: helps avoid scope creep and subjective disagreements
**Output:** Mood Definition document with Look Sheet and "signature elements" list.

### Step 2: White Balance
**Action:** Establish a consistent white balance baseline across the entire set.
- Identify the "neutral reference" in the set: a gray card, white shirt, or neutral surface
- Set white balance using the neutral reference for each lighting scenario
- If the set was shot in mixed lighting: decide whether to neutralize everything or let each scenario breathe
- For intentional warm/cool grades: start from neutral white balance and apply the cast through color grading tools — not white balance sliders
- Document white balance values (Kelvin + Tint) for each lighting scenario
**Output:** White Balance baseline applied; scenarios documented with Kelvin and Tint values.

### Step 3: Tone Curve Shaping
**Action:** Use the tone curve to establish the contrast and dynamic range signature of the grade.
- **Overall curve shape:** S-curve (standard contrast), flat (low contrast/film/matte), lifted S (vibrant/punchy)
- **Shadow roll-off:** Lift the bottom-left anchor to create a faded/matte look; leave at 0 for deep blacks
- **Highlight roll-off:** Create a gentle shoulder in the upper right to avoid harsh highlight clipping
- **Per-channel curves:** Introduce color casts through individual RGB curves:
  - Red curve up in midtones → warm overall
  - Blue curve up in shadows, down in highlights → blue shadows / warm highlights (film look)
  - Green curve subtle tweaks → color temperature fine-tuning
- Test curve on a deliberately varied selection: one bright image, one dark, one with skin tones
**Output:** Tone Curve configuration with per-channel values documented.

### Step 4: Color Wheels (Primary Correction + Secondary Grade)
**Action:** Use three-way color wheels for precise shadow, midtone, and highlight color control.
- **Primary correction (Shadow wheel):** Add the shadow color signature — cool blue for cinematic, amber/brown for golden, slightly green for film stock
- **Primary correction (Highlight wheel):** Complement shadows — warm highlights to contrast cool shadows; or cool highlights for uniform cool grade
- **Primary correction (Midtone wheel):** Fine-tune the overall temperature; usually subtle
- **Luminance adjustments:** Use Luma vs. Saturation curves or HSL to selectively saturate/desaturate specific colors
- **Secondary color work:** Target specific color ranges for selective changes — pull cyans more teal, push magentas toward red, desaturate greens
**Output:** Color Wheel settings documented (Shadow/Midtone/Highlight color direction + saturation).

### Step 5: Skin Tone Protection
**Action:** Verify the grade does not distort skin tones, and protect them if needed.
- Check skin tones across ALL subjects present: pale, medium, dark skin all react differently to the same grade
- In Lightroom: use the HSL Orange and Red sliders to keep skin tones in a natural range despite the grade
- In DaVinci Resolve: use a Qualifier or mask to isolate skin and protect it from aggressive grade
- Verify: green cast on skin is almost always a problem — address immediately
- Verify: skin should retain texture and warmth even in cool grades
- Review 3-5 close-up selects of faces before approving the grade
**Output:** Skin tone review notes — any adjustments made to protect skin across subject range.

### Step 6: Consistency Across the Set
**Action:** Apply the grade consistently and verify set-wide cohesion.
- Sync the grade across all images from the same lighting setup
- Compare images side by side: group shots with individual shots, indoor with outdoor transitions
- Adjust for exposure differences: the grade should look consistent even when exposure varies slightly
- Flag any images that need individual attention despite the sync (different lighting setup, extreme exposure)
- Final review: scroll through the full set quickly — any outlier will be immediately obvious
**Output:** Grade applied and synced across full set; outlier list with individual adjustments.

### Step 7: LUT Creation
**Action:** Export the grade as a LUT for client use, video application, or future reference.
- In Lightroom Classic: use Preset Export as .xmp; convert to .cube LUT using a LUT generator (Dehancer, IWLTBAP LUT Creator, or similar)
- In DaVinci Resolve: Color → Stills → export LUT from the node with the grade
- LUT size: 33-point cube for standard use; 65-point for high-precision work
- Test the LUT: apply it to images NOT in the graded set to verify it generalizes well
- Name: `[ProjectName]-[Look]-[Software].cube`
- Provide the LUT with a README: what it was designed for, recommended adjustments on top
**Output:** `.cube` LUT file exported and tested + README documentation.

---

## Output

A complete Color Grading Package containing:
1. Mood Definition Document + Look Sheet
2. White Balance Baseline (per lighting scenario)
3. Tone Curve Configuration
4. Color Wheel Settings
5. Skin Tone Review Notes
6. Graded Set with Consistency Review
7. LUT File (`.cube`) + README

---

## Quality Criteria

- [ ] Mood definition was approved before grading began
- [ ] White balance is consistent — no green or magenta skin cast from WB errors
- [ ] Tone curve lifts or crushes are intentional and documented
- [ ] Skin tones checked across all subject skin tones represented in the set
- [ ] Grade applied via sync — no individual grading of similar-lighting shots without a reason
- [ ] Final set reviewed as a scroll-through — no obvious outliers
- [ ] LUT tested on images outside the graded set before delivery
- [ ] LUT file named correctly and accompanied by a README

---

*Task Version: 1.0 — color-grading*
