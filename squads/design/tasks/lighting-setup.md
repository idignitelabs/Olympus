# Task: Lighting Setup Guide

**Task ID:** lighting-setup
**Version:** 1.0
**Purpose:** Design and execute a professional lighting setup for any photography scenario
**Specialist:** @joe-mcnally
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `subject_type` | string | Yes | What is being lit | "Single person, corporate portrait" |
| `mood` | string | Yes | Desired lighting mood/feel | "Clean, professional, approachable" |
| `location` | enum | Yes | Shooting environment | studio, indoor-window, outdoor-shade, outdoor-sun, mixed |
| `available_lights` | list | Yes | Light sources available | ["2x Godox AD200", "1x 5-in-1 reflector"] |
| `camera_settings_range` | string | No | Approximate aperture/ISO range needed | "f/4-f/8, ISO 100-400" |
| `background` | string | No | Background type and color | "Gray seamless paper" |
| `shoot_time` | string | No | Time of day (for outdoor/window work) | "2pm golden hour" |

---

## Steps

### Step 1: Subject Analysis
**Action:** Analyze the subject to determine what lighting approach serves them best.
- Assess subject characteristics: skin tone, face shape, features to flatter or minimize
- For products: identify surface texture (matte vs. glossy), form complexity, and color
- Identify the primary emotional tone to convey (approachable, powerful, soft, dramatic)
- Note any subject sensitivities or preferences
- Determine if the subject needs to look like they are lit (editorial) or naturally illuminated (lifestyle)
**Output:** Subject Analysis note — key characteristics and recommended lighting philosophy.

### Step 2: Light Source Selection
**Action:** Select the optimal light source(s) for the subject and mood.
```
Continuous LED   → Best for video hybrid, product, slow-paced shoots
Speedlights      → Best for portability, location work, low-power fill needs
Monolights       → Best for studio work, medium power, ease of use
Pack-and-Head    → Best for high-power studio, fast recycle, professional environments
Natural Window   → Best for soft, directional, organic portraits (no equipment needed)
Mixed            → Flash balanced with ambient; requires sync speed awareness
```
- Consider: portability needs, power needs (distance to subject, aperture target), recycle time
- Select primary source and secondary (fill) source
**Output:** Light Source Selection with rationale.

### Step 3: Modifier Selection
**Action:** Choose the light modifiers that shape the quality of light needed.
```
Octobox (large)    → Soft, wrapping light; excellent for beauty and headshots
Softbox (large)    → Directional soft light; portrait standard
Softbox (small)    → More contrast; editorial, fashion
Umbrella (shoot)   → Broad, soft; affordable fill light solution
Umbrella (beauty)  → Large, wrapping; beauty and glamour
Grid               → Narrows beam spread; controls spill
Snoot              → Tight spot; rim lights, hair lights, background accents
Reflector (silver) → Hard bounce; dramatic fill
Reflector (white)  → Soft bounce; natural fill
Bare bulb          → Maximum hardness; shadows are defined; dramatic
```
- Select modifiers for: key light, fill, rim/hair, background (if applicable)
**Output:** Modifier Selection list per light position.

### Step 4: Placement — Key, Fill, Rim
**Action:** Position all lights using professional placement principles.
- **Key Light (primary):** 45-degree angle from subject, 45-degree elevation above eye line (standard portrait position). Adjust closer for softer light, farther for harder.
- **Fill Light:** Opposite side from key, ratio to key is the "mood dial": 1:1 (flat), 1:2 (low contrast), 1:4 (dramatic). Fill can be a reflector, LED panel, or second strobe.
- **Rim/Hair Light:** Behind and above subject, aimed at hair/shoulder to separate from background. Power: approximately half of key.
- **Background Light:** If used, placed to illuminate background evenly or create gradient; must not spill onto subject.
- Document exact positions as a light diagram
**Output:** Lighting Diagram with all light positions, modifiers, and power ratios.

### Step 5: Test Shots
**Action:** Execute test exposures to validate the lighting plan.
- Set camera to: target ISO, sync speed or below (1/200s for flash)
- Start with key light only — expose for key, ignore fill
- Add fill — adjust until contrast ratio feels right
- Add rim/hair light — check for halo separation
- Add background light if applicable
- Check histogram for clipping; check shadows for detail
- Review test on calibrated monitor or tethered laptop
- Adjust any light that is not performing as planned
**Output:** Test shot review notes — what was adjusted and final settings per light.

### Step 6: Documentation
**Action:** Document the final setup for repeatability.
- Photograph the set from above (or use a lighting diagram app)
- Record: camera settings (ISO, aperture, shutter), each light's power setting and distance, modifier used, and grid/diffusion settings
- Note any environmental factors: ambient light contribution, time of day, window distance
- Save to a "Setup Library" so this look can be recreated exactly
**Output:** Lighting Setup Card — photo of set + all settings documented.

---

## Output

A complete Lighting Setup Guide containing:
1. Subject Analysis
2. Light Source Selection
3. Modifier Selection List
4. Lighting Diagram (Key + Fill + Rim + Background)
5. Test Shot Review Notes
6. Lighting Setup Card (for repeatability)

---

## Quality Criteria

- [ ] Lighting diagram is clear enough to reconstruct the setup without the photographer present
- [ ] Key-to-fill ratio is documented and intentional, not accidental
- [ ] Test shots reviewed on a calibrated display before principal shooting begins
- [ ] Rim light is positioned to separate subject from background without creating a halo
- [ ] All power settings recorded in the Setup Card
- [ ] Histogram checked — no highlight clipping on subject's skin
- [ ] Setup Card is saved in a reusable format

---

*Task Version: 1.0 — lighting-setup*
