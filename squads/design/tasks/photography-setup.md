# Task: Photography Setup

**Task ID:** photography-setup
**Version:** 1.0
**Purpose:** Plan and configure a complete photography setup for a shoot or studio
**Specialist:** @joe-mcnally
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `shoot_type` | enum | Yes | Type of photography | portrait, product, editorial, event, documentary |
| `location_type` | enum | Yes | Where the shoot takes place | studio, outdoor, indoor-natural, on-location |
| `subject` | string | Yes | Primary subject description | "Corporate headshots for a 20-person team" |
| `intended_use` | string | Yes | Where images will be used | "Website, LinkedIn, press releases" |
| `current_equipment` | list | No | Available gear | ["Sony A7IV", "85mm f/1.8", "One speedlight"] |
| `budget` | string | No | Budget for additional equipment | "$500 rental budget" |
| `deadline` | string | No | When images are needed | "3 days post-shoot" |

---

## Steps

### Step 1: Equipment Assessment
**Action:** Audit available equipment and identify gaps for the specific shoot.
- List all available cameras, lenses, lights, modifiers, triggers, stands, and support gear
- Match equipment to shoot requirements: focal length needs, aperture needs, flash power needs
- Identify gaps: what is missing for this specific shoot type?
- Recommend rentals or purchases based on budget and shoot criticality
- Create a gear checklist for shoot day (nothing gets forgotten)
**Output:** Equipment Assessment Report with gap analysis, rental recommendations, and shoot-day gear checklist.

### Step 2: Lighting Plan
**Action:** Design the lighting setup appropriate for the shoot type and location.
- Determine: natural light, artificial light, or hybrid?
- Select light sources: speedlights, strobes, continuous, or combination
- Calculate guide number and required power settings for the location and aperture
- Plan for light modifiers: softboxes, umbrellas, reflectors, diffusers, grids
- Design the lighting diagram (key position, fill position, rim/hair light, background light)
- Account for ambient light: window light, time of day, existing practical lights
**Output:** Lighting Plan with diagram, power settings, and modifier list.

### Step 3: Shot List Creation
**Action:** Build a comprehensive shot list that guides the shoot from start to finish.
- Define the "hero shots" — the must-have images the shoot cannot end without
- List variations for each hero shot: angle, framing (wide/medium/close), expression/mood
- Order shots by lighting setup to minimize reconfiguration time
- For multi-subject shoots: roster list with individual and group shot sequences
- Estimated time per setup to calculate total shoot duration
- Buffer time: add 20% for adjustments, retakes, and client requests
**Output:** Shot List document ordered by setup efficiency with time estimates.

### Step 4: Location Scouting
**Action:** Evaluate and prepare the shoot location.
- Visit (physically or via virtual tour) the location before shoot day
- Identify: available light sources and direction by time of day
- Note: power outlet locations for strobe power packs
- Identify: background options, prop staging areas, talent holding areas
- Flag: noise issues (AC units, street noise for BTS video), accessibility, parking
- Document: sun position at shoot time (use Photopills or Sun Surveyor)
- Photograph the location to share with client and team pre-shoot
**Output:** Location Scout Report with photos, power map, background options, and logistics notes.

### Step 5: Workflow Setup
**Action:** Establish the complete shoot-to-delivery workflow before shoot day.
- Capture workflow: card format, file type (RAW+JPEG or RAW only), backup strategy (dual cards)
- Tethering setup: Capture One tethered for real-time client review if applicable
- Culling process: who culls, software (Photo Mechanic), selection criteria
- Editing workflow: software, preset/profile starting point, batch vs. individual editing
- Delivery format: file size, color space (sRGB for web, AdobeRGB for print), naming convention
- Delivery method: gallery link (Pixieset, Cloudspot), WeTransfer, or direct download
**Output:** Workflow Setup document covering capture through delivery with responsible parties.

---

## Output

A complete Photography Setup Package containing:
1. Equipment Assessment Report + Gear Checklist
2. Lighting Plan with Diagram
3. Shot List (ordered by setup efficiency)
4. Location Scout Report
5. Workflow Setup Document

---

## Quality Criteria

- [ ] Gear checklist covers every item needed — nothing is assumed to be remembered
- [ ] Lighting plan includes a diagram, not just a description
- [ ] Shot list prioritizes hero shots so they are captured first
- [ ] Shot list has time estimates that account for setup and adjustment time
- [ ] Location scout documents power outlet locations and ambient light direction
- [ ] Workflow includes dual-card backup or equivalent redundancy
- [ ] Delivery specs match the client's stated intended use

---

*Task Version: 1.0 — photography-setup*
