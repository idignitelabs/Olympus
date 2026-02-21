# Specialist Matrix — Design Squad

**File:** specialist-matrix.md
**Version:** 1.0
**Purpose:** Map design requests to the correct specialist, tier, and task file for routing decisions

---

## Routing Decision Logic

```
1. Read the user request
2. Identify the primary domain (Brand / Ops / Business / YouTube / Photography / Systems / Logo / Editing)
3. Match to the specialist column
4. Check the tier — higher tiers (0) get priority in complex cross-domain requests
5. Route to the task file
```

---

## Specialist Overview

| Specialist | Domain | Tier | Core Methodology | Task Files |
|------------|--------|------|-----------------|------------|
| @marty-neumeier | Brand Strategy | 0 | Brand Gap, Zag, Onliness Statement | brand-strategy.md |
| @dave-malouf | DesignOps | 0 | DesignOps Maturity Model, Scaling | designops-setup.md |
| @chris-do | Pricing & Clients | 1 | Value-based pricing, negotiation | pricing-strategy.md, client-negotiation.md |
| @paddy-galloway | YouTube | 1 | CTR optimization, thumbnail systems | thumbnail-optimization.md, youtube-strategy.md |
| @joe-mcnally | Photography | 1 | Lighting diagrams, flash technique | photography-setup.md, lighting-setup.md, portrait-lighting.md |
| @brad-frost | Design Systems | 2 | Atomic Design, design tokens | design-system-create.md, design-tokens.md, component-audit.md |
| @aaron-draplin | Logo & Identity | 2 | Exploration-first, thick lines | logo-creation.md |
| @peter-mckinnon | Photo Editing | 2 | Lightroom, presets, grading | photo-editing.md, preset-creation.md, color-grading.md |

---

## Request-to-Specialist Routing Matrix

### Brand & Strategy Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "brand strategy" | @marty-neumeier | brand-strategy.md | 0 |
| "brand positioning" | @marty-neumeier | brand-strategy.md | 0 |
| "competitive analysis" (brand context) | @marty-neumeier | brand-strategy.md | 0 |
| "differentiation" | @marty-neumeier | brand-strategy.md | 0 |
| "zag" or "onliness statement" | @marty-neumeier | brand-strategy.md | 0 |
| "brand essence" | @marty-neumeier | brand-strategy.md | 0 |
| "brand guidelines" (strategy layer) | @marty-neumeier | brand-strategy.md | 0 |
| "who are we as a brand" | @marty-neumeier | brand-strategy.md | 0 |

### DesignOps Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "designops" | @dave-malouf | designops-setup.md | 0 |
| "design operations" | @dave-malouf | designops-setup.md | 0 |
| "design process" (team/org context) | @dave-malouf | designops-setup.md | 0 |
| "design workflow" (org/team scale) | @dave-malouf | designops-setup.md | 0 |
| "design governance" | @dave-malouf | designops-setup.md | 0 |
| "design team scaling" | @dave-malouf | designops-setup.md | 0 |
| "design metrics" | @dave-malouf | designops-setup.md | 0 |
| "tool stack for design" | @dave-malouf | designops-setup.md | 0 |

### Business / Pricing / Client Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "pricing" (design services) | @chris-do | pricing-strategy.md | 1 |
| "how much to charge" | @chris-do | pricing-strategy.md | 1 |
| "value-based pricing" | @chris-do | pricing-strategy.md | 1 |
| "retainer" (design context) | @chris-do | pricing-strategy.md | 1 |
| "proposal" (design/client) | @chris-do | pricing-strategy.md | 1 |
| "client negotiation" | @chris-do | client-negotiation.md | 1 |
| "client says too expensive" | @chris-do | client-negotiation.md | 1 |
| "scope definition" (client) | @chris-do | client-negotiation.md | 1 |
| "contract" (design project) | @chris-do | client-negotiation.md | 1 |
| "objection handling" | @chris-do | client-negotiation.md | 1 |
| "discovery call" (design) | @chris-do | client-negotiation.md | 1 |

### YouTube Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "thumbnail" | @paddy-galloway | thumbnail-optimization.md | 1 |
| "CTR" (YouTube) | @paddy-galloway | thumbnail-optimization.md | 1 |
| "click-through rate" | @paddy-galloway | thumbnail-optimization.md | 1 |
| "A/B test thumbnail" | @paddy-galloway | thumbnail-optimization.md | 1 |
| "youtube visual strategy" | @paddy-galloway | youtube-strategy.md | 1 |
| "channel branding" | @paddy-galloway | youtube-strategy.md | 1 |
| "youtube style guide" | @paddy-galloway | youtube-strategy.md | 1 |
| "batch thumbnails" | @paddy-galloway | youtube-strategy.md | 1 |
| "thumbnail template" | @paddy-galloway | thumbnail-optimization.md | 1 |

### Photography Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "photography setup" | @joe-mcnally | photography-setup.md | 1 |
| "shot list" | @joe-mcnally | photography-setup.md | 1 |
| "location scout" | @joe-mcnally | photography-setup.md | 1 |
| "lighting setup" | @joe-mcnally | lighting-setup.md | 1 |
| "key light" or "fill light" | @joe-mcnally | lighting-setup.md | 1 |
| "softbox" or "strobe" | @joe-mcnally | lighting-setup.md | 1 |
| "portrait lighting" | @joe-mcnally | portrait-lighting.md | 1 |
| "rembrandt lighting" | @joe-mcnally | portrait-lighting.md | 1 |
| "butterfly lighting" | @joe-mcnally | portrait-lighting.md | 1 |
| "headshot lighting" | @joe-mcnally | portrait-lighting.md | 1 |
| "flash photography" | @joe-mcnally | lighting-setup.md | 1 |

### Design Systems Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "design system" | @brad-frost | design-system-create.md | 2 |
| "atomic design" | @brad-frost | design-system-create.md | 2 |
| "component library" | @brad-frost | design-system-create.md | 2 |
| "design tokens" | @brad-frost | design-tokens.md | 2 |
| "token system" | @brad-frost | design-tokens.md | 2 |
| "CSS variables" (design context) | @brad-frost | design-tokens.md | 2 |
| "component audit" | @brad-frost | component-audit.md | 2 |
| "UI inventory" | @brad-frost | component-audit.md | 2 |
| "duplicate components" | @brad-frost | component-audit.md | 2 |
| "consolidate UI" | @brad-frost | component-audit.md | 2 |
| "naming convention" (components) | @brad-frost | component-audit.md | 2 |

### Logo & Identity Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "logo" | @aaron-draplin | logo-creation.md | 2 |
| "logo design" | @aaron-draplin | logo-creation.md | 2 |
| "brand mark" | @aaron-draplin | logo-creation.md | 2 |
| "logomark" | @aaron-draplin | logo-creation.md | 2 |
| "logotype" | @aaron-draplin | logo-creation.md | 2 |
| "wordmark" | @aaron-draplin | logo-creation.md | 2 |
| "icon design" (brand) | @aaron-draplin | logo-creation.md | 2 |
| "logo variations" | @aaron-draplin | logo-creation.md | 2 |
| "logo files" | @aaron-draplin | logo-creation.md | 2 |

### Photo Editing Domain

| User Request Contains | Route To | Task File | Tier |
|----------------------|----------|-----------|------|
| "photo editing" | @peter-mckinnon | photo-editing.md | 2 |
| "lightroom editing" | @peter-mckinnon | photo-editing.md | 2 |
| "culling" (photos) | @peter-mckinnon | photo-editing.md | 2 |
| "retouching" | @peter-mckinnon | photo-editing.md | 2 |
| "preset" (Lightroom/photography) | @peter-mckinnon | preset-creation.md | 2 |
| "create preset" | @peter-mckinnon | preset-creation.md | 2 |
| "color grading" | @peter-mckinnon | color-grading.md | 2 |
| "LUT" | @peter-mckinnon | color-grading.md | 2 |
| "grade photos" | @peter-mckinnon | color-grading.md | 2 |
| "consistent look" (photos) | @peter-mckinnon | color-grading.md | 2 |
| "skin tones" (editing context) | @peter-mckinnon | color-grading.md | 2 |
| "tone curve" | @peter-mckinnon | color-grading.md | 2 |

---

## Collaboration Chains

These are common cross-specialist workflows where multiple specialists are involved in sequence:

### Brand Identity Launch Chain
```
@marty-neumeier (brand-strategy)
  → @aaron-draplin (logo-creation)
  → @brad-frost (design-system-create)
```
Trigger: "We need to launch a new brand" or "rebrand"

### Visual Content Production Chain
```
@joe-mcnally (photography-setup + portrait-lighting)
  → @peter-mckinnon (photo-editing + color-grading)
  → @paddy-galloway (youtube-strategy or thumbnail-optimization)
```
Trigger: "We need photos for YouTube" or "headshots for our channel"

### Design Operations Maturity Chain
```
@dave-malouf (designops-setup)
  → @brad-frost (component-audit → design-system-create → design-tokens)
```
Trigger: "We need to scale our design team" or "design system from scratch"

### Client Acquisition Chain
```
@chris-do (pricing-strategy)
  → @chris-do (client-negotiation)
```
Trigger: "How do I price this project?" followed by "I'm in a negotiation"

---

## Tier Priority Rules

When a request spans multiple domains, use tier to determine lead specialist:

| Tier | Priority | Description |
|------|----------|-------------|
| 0 | Highest | @marty-neumeier, @dave-malouf — Strategic, foundational decisions |
| 1 | Medium | @chris-do, @paddy-galloway, @joe-mcnally — Tactical execution specialists |
| 2 | Execution | @brad-frost, @aaron-draplin, @peter-mckinnon — Craft execution specialists |

**Rule:** The highest tier specialist in a collaboration chain leads the brief. Lower tier specialists execute within the strategic boundaries set by higher tier specialists.

**Example:** A logo project (@aaron-draplin, Tier 2) must be preceded by brand strategy (@marty-neumeier, Tier 0) so the logo work is grounded in positioning.

---

## Ambiguous Request Resolution

When a request is ambiguous, ask one clarifying question before routing:

| Ambiguous Request | Clarifying Question | Routes To |
|------------------|--------------------|-----------|
| "I need help with branding" | "Is this a strategy question (who are we as a brand?) or a visual question (logo, identity)?" | strategy → @marty-neumeier / visual → @aaron-draplin |
| "I need a design system" | "Do you need the strategy and token system set up, or an audit of what exists?" | create → design-system-create / audit → component-audit |
| "Help with my photos" | "Is this about the shoot setup, or editing after the shoot?" | setup → @joe-mcnally / editing → @peter-mckinnon |
| "My YouTube isn't performing" | "Is this a thumbnail/CTR issue specifically, or the overall channel visual strategy?" | CTR → thumbnail-optimization / overall → youtube-strategy |
| "How much should I charge?" | "Is this about building your pricing model, or preparing for an active negotiation?" | model → pricing-strategy / active → client-negotiation |

---

*Matrix Version: 1.0 — specialist-matrix*
