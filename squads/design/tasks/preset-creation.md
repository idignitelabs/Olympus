# Task: Lightroom Preset Creation

**Task ID:** preset-creation
**Version:** 1.0
**Purpose:** Create a professional Lightroom preset or preset pack with a defined, reproducible look
**Specialist:** @peter-mckinnon
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `style_name` | string | Yes | Name for the preset or pack | "Golden Hour Film" |
| `mood` | string | Yes | Describe the desired mood or feel | "Warm, slightly faded, cinematic, nostalgic" |
| `primary_use_case` | enum | Yes | What type of photos will use this preset | portrait, landscape, street, travel, product, lifestyle |
| `reference_images` | string | No | Links to reference images or photographers | "Instagram: @vsco_reference, Peter McKinnon's film look" |
| `software_version` | string | No | Lightroom version | "Lightroom Classic 13.x" |
| `pack_size` | number | No | How many presets in the pack | 5 |
| `distribution` | enum | No | How presets will be shared | personal, commercial-sale, team-use |

---

## Steps

### Step 1: Style Definition
**Action:** Define the visual style in precise technical terms before touching any slider.
- Describe the look: shadows (warm/cool/neutral), highlights (clean/blown/warm), skin tones (natural/golden/faded)
- Reference analysis: identify the key characteristics of reference images — what makes them look that way?
- Define the "signature moves" of this style: what will be consistently different from a standard edit?
- Set expectations: which photo types will this work best on? What will it struggle with (mixed lighting, blue/green dominance)?
**Output:** Style Definition document — mood, technical characteristics, ideal subject types, limitations.

### Step 2: Base Adjustments
**Action:** Establish the foundation of the preset using global adjustment panels.
- **Exposure:** Set a slight exposure offset if the style is intentionally bright or dark
- **Contrast:** Low contrast for faded/film look; moderate for crisp editorial; high for dramatic
- **Highlights:** Pull down for film look (avoids clipping), push up for airy/bright style
- **Shadows:** Lift for faded look (crushed blacks → gray); deepen for moody/dark
- **Whites and Blacks:** Set intentional clipping points that define the tonal range
- **Clarity and Texture:** Negative clarity for dreamy/soft; positive for gritty/editorial
- **Dehaze:** Use sparingly — small positive adds contrast and depth
**Output:** Base adjustments set and stable across multiple test images.

### Step 3: Tone Curve
**Action:** Shape the contrast and color independently using the Point Curve.
- **Parametric Curve:** Set overall contrast shape (S-curve vs. flat)
- **Point Curve — RGB:** Lift the blacks (raise the bottom-left point) for a faded look; adjust shoulder for highlight softness
- **Point Curve — Red Channel:** Add warmth to midtones by pulling red up in the midrange
- **Point Curve — Green Channel:** Subtle green in shadows for film-like cross-processing
- **Point Curve — Blue Channel:** Lift blue in shadows (cool shadows); pull down in highlights (warm highlights)
- Test the curve: how does it behave on skin tones? On neutral grays? On blue skies?
**Output:** Tone Curve configuration documented as point coordinates for all four curves.

### Step 4: Color Mixer (HSL)
**Action:** Fine-tune individual colors for the style's color signature.
- **Orange (skin tones):** Hue shift (toward yellow for golden, toward red for warm), Saturation, Luminance
- **Red:** Adjust for skin, lips, and warm elements
- **Yellow:** Adjust for golden hour light, foliage
- **Green:** Desaturate slightly for muted, film-like greens
- **Aqua and Blue:** Key for skies — shift hue for stylized blues; adjust saturation for cinematic look
- **Purple and Magenta:** Control for shadows, artificial light, and skin correction
- Test against a diverse set of images: pale skin, dark skin, green foliage, blue sky
**Output:** HSL settings documented with rationale for each channel adjustment.

### Step 5: Split Toning (Color Grading Panel)
**Action:** Add the final color cast to shadows and highlights for cohesive mood.
- **Shadows:** Choose a color direction — warm (amber/brown for golden), cool (blue/teal for cinematic), green (for film)
- **Highlights:** Usually opposite or neutral — warm highlights + neutral shadows for natural; warm highlights + cool shadows for film cross-process
- **Balance:** Adjust the balance slider — favor shadow toning for darker, moodier images; favor highlight toning for bright, airy styles
- **Midtone tint (global):** Use the Calibration panel for an overall midtone shift
**Output:** Split Toning/Color Grading settings documented with Hue, Saturation, and Balance values.

### Step 6: Effects, Preset Export, and Organization
**Action:** Add finishing effects and package the preset(s) for delivery.
- **Grain:** Film presets benefit from grain — Amount 15-30, Size 25-40, Roughness 50 for analog feel; 0 for digital-clean style
- **Vignette:** Subtle vignette draws the eye — Amount -10 to -25, Feather 80+, Midpoint 50+
- **Lens Corrections:** Decide whether to include Enable Profile Corrections in the preset
- **Calibration:** Set Camera Calibration Profile (e.g., Camera Standard, Camera Neutral, Adobe Standard)
- **Export Preset:**
  - In Lightroom Classic: Develop module → Presets panel → (+) → Save settings
  - Choose which settings to include (typically: everything except exposure, white balance, and spot healing)
  - Name consistently: `[PackName]-[Style]-[Variant].xmp`
- **Organize Presets:** Group into a named folder in the Presets panel; export as `.xmp` files for sharing
- **Test across 20+ diverse images** before declaring the preset complete
**Output:** Preset `.xmp` files exported and organized; test gallery showing preset applied to diverse images.

---

## Output

A complete Preset Creation Package containing:
1. Style Definition Document
2. Base Adjustment Settings
3. Tone Curve Configuration
4. HSL Color Mixer Settings
5. Split Toning/Color Grading Settings
6. Exported `.xmp` Preset Files + Test Gallery

---

## Quality Criteria

- [ ] Style definition was written before any sliders were moved
- [ ] Preset tested on minimum 20 diverse images before finalization
- [ ] Skin tones checked: works on at least 3 different skin tone ranges
- [ ] Tone curve documented with point coordinates — not just described
- [ ] Preset `.xmp` file exports and imports cleanly in Lightroom
- [ ] Grain and vignette settings are subtle — not distracting
- [ ] Preset name follows the naming convention and is organized in a named folder
- [ ] Test gallery provided so the client/user knows what to expect

---

*Task Version: 1.0 — preset-creation*
