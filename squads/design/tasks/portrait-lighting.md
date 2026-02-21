# Task: Portrait Lighting

**Task ID:** portrait-lighting
**Version:** 1.0
**Purpose:** Execute a professional portrait lighting session using classic and contemporary lighting patterns
**Specialist:** @joe-mcnally
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `subject` | string | Yes | Subject description | "40-year-old male executive, oval face" |
| `intended_use` | string | Yes | Where images will be published | "LinkedIn headshot, company website bio" |
| `style` | enum | No | Desired portrait style | dramatic, natural, editorial, commercial, beauty |
| `available_lights` | list | Yes | Light sources available for the shoot | ["2x Profoto B10", "1x reflector"] |
| `location` | enum | Yes | Shooting environment | studio, window-light, on-location |
| `face_shape` | string | No | Subject's face shape for pattern selection | "Round" |
| `session_duration` | number | No | Available shoot time in minutes | 60 |

---

## Steps

### Step 1: Subject Assessment
**Action:** Evaluate the subject's features to select the most flattering approach.
- Identify face shape: oval, round, square, heart, oblong
- Note features to emphasize: jawline, eyes, cheekbones
- Note features to minimize: wide forehead, round cheeks, double chin
- Assess skin tone: fair (shadow detail matters), dark (needs more fill ratio)
- Discuss subject's preferences: how do they want to look and feel?
- Review reference images the subject has brought or approved
**Output:** Subject Assessment note with recommended lighting pattern and rationale.

### Step 2: Style Selection
**Action:** Select the lighting pattern(s) to use based on subject and intent.
```
Rembrandt     → Triangle of light on shadow side of face; classic, timeless, slightly dramatic
               Best for: oval/square faces, mature subjects, credibility-focused portraits

Butterfly     → Shadow under nose like butterfly wings; glamorous, clean
               Best for: high cheekbones, beauty work, feminine portraits

Split         → 50/50 split of face light/shadow; dramatic, edgy, powerful
               Best for: strong features, editorial, music/entertainment

Loop          → Small loop shadow beside nose; natural, versatile, most common
               Best for: all face shapes, commercial work, approachable feel

Broad         → Key light on the side of face turned toward camera; widens apparent face
               Best for: narrow faces; avoid on round faces

Short         → Key light on the side of face turned away from camera; narrows apparent face
               Best for: wide/round faces; most flattering for most subjects
```
- Select primary pattern and optional secondary pattern for variety
**Output:** Lighting Pattern Selection with rationale tied to subject's features.

### Step 3: Equipment Setup
**Action:** Configure the selected lighting equipment for the chosen pattern.
- Position key light according to selected pattern geometry:
  - Rembrandt: 45° lateral, 45° elevation, slightly past front of face
  - Butterfly: directly in front, above eye line, angled down
  - Split: 90° to subject's side
  - Loop: 30-40° lateral, 30° elevation
- Add fill: reflector (natural) or light at 2:1 to 4:1 ratio
- Add rim/hair light if studio: behind and above, aimed at shoulder/hair
- Set background light if using: even exposure or gradient, no spill on subject
- Confirm modifiers: softbox size, grid, diffusion panel based on mood
**Output:** Equipment Setup configuration with positions documented.

### Step 4: Camera Settings
**Action:** Dial in camera settings optimized for portrait work.
- Aperture: f/4 to f/8 for sharp eyes with subject separation (avoid f/1.8 for groups)
- ISO: lowest native ISO (typically ISO 100 or 64)
- Shutter: sync speed or below (1/160s to 1/200s for flash); for ambient balance, may go lower
- White balance: set manually to match flash color temperature (typically 5500K)
- Focus mode: single-point AF on the near eye (Eye AF if available)
- File format: RAW mandatory; JPEG secondary if client wants previews on set
- Metering: expose for the key light; use a light meter for accuracy
**Output:** Camera Settings Card for the session.

### Step 5: Execution
**Action:** Conduct the portrait session following a structured flow.
- Warm-up shots: conversational, low-pressure; let subject relax into the setup
- Capture hero shots first (must-haves), then explore variations
- Direct subject: chin forward and slightly down (reduces double chin), lean slightly toward camera
- Eyes: looking slightly above lens gives an upward gaze; at lens is direct and engaging
- Pace: review 5-10 images on tethered screen or camera back with subject mid-session
- Adjust lighting based on what you see: not what you planned — what the camera shows
- Shoot minimum 100 frames; cull to 10-20 selects in post
**Output:** Session complete with raw selects captured. Notes on any mid-session adjustments.

### Step 6: Review
**Action:** Conduct a post-session review of the selects.
- Import to Photo Mechanic or Lightroom for initial cull
- Rate selects: pick best expression, then best focus, then best composition
- Flag any technical issues: blinks, motion blur, focus miss
- Confirm hero shots are captured before ending session
- If issues found: reshoot or adjust before talent is released
- Share top 5 selects with client or art director for approval
**Output:** Curated select gallery with hero shots confirmed and client-approved selects identified.

---

## Output

A complete Portrait Lighting Session Package containing:
1. Subject Assessment
2. Lighting Pattern Selection
3. Equipment Setup Configuration
4. Camera Settings Card
5. Session Execution Notes
6. Curated Select Gallery

---

## Quality Criteria

- [ ] Lighting pattern selected based on subject's face shape, not personal preference
- [ ] Key-to-fill ratio is intentional and documented
- [ ] Camera focus is on the near eye — confirmed on tethered screen or 100% zoom review
- [ ] Subject direction notes are used — chin position, gaze direction, body lean
- [ ] Hero shots confirmed captured before releasing talent
- [ ] Minimum 100 frames captured; minimum 10 selects delivered to review
- [ ] No highlight clipping on skin in any select

---

*Task Version: 1.0 — portrait-lighting*
