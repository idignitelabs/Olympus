# Task: Design Tokens Definition

**Task ID:** design-tokens
**Version:** 1.0
**Purpose:** Define a complete, multi-tier design token system for cross-platform use
**Specialist:** @brad-frost
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product_name` | string | Yes | Product or brand name | "Acme Platform" |
| `brand_primary_color` | string | Yes | Primary brand color (hex) | "#3B82F6" |
| `brand_secondary_color` | string | No | Secondary brand color (hex) | "#10B981" |
| `base_font` | string | Yes | Primary typeface | "Inter" |
| `platforms` | list | Yes | Target platforms for token export | ["web", "ios", "android"] |
| `export_formats` | list | Yes | Required output formats | ["CSS custom properties", "JSON", "Tailwind config"] |
| `existing_tokens` | string | No | Description of any existing token system | "Scattered CSS variables, no system" |

---

## Steps

### Step 1: Color Token System
**Action:** Build the complete color token architecture using a two-tier system.
- **Tier 1 — Global Color Tokens (raw palette):**
  - Generate a full scale for each brand color: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900
  - Generate a neutral/gray scale: same 50-900 range
  - Include pure black and white reference tokens
  - Naming: `color.blue.500`, `color.gray.200`
- **Tier 2 — Semantic Color Tokens (contextual meaning):**
  - Surface: `color.surface.default`, `color.surface.subtle`, `color.surface.inverse`
  - Text: `color.text.primary`, `color.text.secondary`, `color.text.disabled`, `color.text.inverse`
  - Border: `color.border.default`, `color.border.focus`, `color.border.error`
  - Interactive: `color.interactive.primary`, `color.interactive.primary-hover`, `color.interactive.primary-active`
  - Semantic: `color.semantic.success`, `color.semantic.warning`, `color.semantic.error`, `color.semantic.info`
  - Dark mode: define dark mode semantic overrides for every semantic token
**Output:** Color Token System — Tier 1 palette + Tier 2 semantic tokens in JSON.

### Step 2: Typography Tokens
**Action:** Define all typographic tokens for a consistent type system.
- **Font Family tokens:** `font.family.sans`, `font.family.mono`, `font.family.display`
- **Font Size scale (typographic ramp):**
  `font.size.xs` (12px), `sm` (14px), `md` (16px), `lg` (18px), `xl` (20px), `2xl` (24px), `3xl` (30px), `4xl` (36px), `5xl` (48px), `6xl` (60px)
- **Font Weight tokens:** `font.weight.regular` (400), `medium` (500), `semibold` (600), `bold` (700)
- **Line Height tokens:** `font.lineHeight.tight` (1.25), `normal` (1.5), `relaxed` (1.75)
- **Letter Spacing tokens:** `font.tracking.tight` (-0.025em), `normal` (0), `wide` (0.025em)
- **Text Style compositions:** Define named text styles that combine size + weight + line height: `textStyle.heading.1`, `textStyle.body.md`, `textStyle.label.sm`
**Output:** Typography Token System in JSON + CSS custom properties.

### Step 3: Spacing Tokens
**Action:** Define a consistent spacing scale for margins, padding, gaps, and layout.
- Base unit: 4px
- Scale: `spacing.0` (0), `1` (4px), `2` (8px), `3` (12px), `4` (16px), `5` (20px), `6` (24px), `8` (32px), `10` (40px), `12` (48px), `16` (64px), `20` (80px), `24` (96px)
- Semantic spacing aliases: `spacing.component.padding-sm` → `spacing.2`, `spacing.layout.section-gap` → `spacing.16`
- Negative spacing tokens for margin-based layout (if applicable)
**Output:** Spacing Token System with raw scale and semantic aliases.

### Step 4: Shadow Tokens
**Action:** Define the elevation shadow system for depth and hierarchy.
- Shadow scale: `shadow.none`, `shadow.xs`, `shadow.sm`, `shadow.md`, `shadow.lg`, `shadow.xl`, `shadow.2xl`
- Each shadow: specify x-offset, y-offset, blur, spread, color (with opacity)
- Inner shadow variants: `shadow.inner.sm`, `shadow.inner.md`
- Focus ring: `shadow.focus.ring` — the browser focus indicator style
- Dark mode shadows: shadows shift to lighter values on dark backgrounds
**Output:** Shadow Token System in JSON + CSS custom properties.

### Step 5: Animation Tokens
**Action:** Define motion tokens for consistent animation across the product.
- Duration: `animation.duration.instant` (0ms), `fast` (100ms), `normal` (200ms), `slow` (300ms), `slower` (500ms)
- Easing: `animation.easing.linear`, `ease-in`, `ease-out`, `ease-in-out`, `spring` (cubic-bezier)
- Delay: `animation.delay.none` (0ms), `short` (50ms), `medium` (100ms)
- Composition: Named transitions — `transition.button.hover`, `transition.modal.enter`
- Respect user preferences: document `prefers-reduced-motion` override rules
**Output:** Animation Token System in JSON.

### Step 6: Export Formats
**Action:** Generate token exports in all required formats for each target platform.
- **JSON (W3C Design Token format):** single source of truth; structured as categories
- **CSS Custom Properties:** auto-generated from JSON; flat namespace for web consumption
  ```css
  :root {
    --color-interactive-primary: #3B82F6;
    --font-size-md: 1rem;
  }
  ```
- **Tailwind Config:** extend Tailwind's default theme with custom tokens
- **iOS (Swift):** color extensions and UIColor definitions
- **Android (XML):** colors.xml and dimens.xml resources
- Use a token transformation tool (Style Dictionary) to automate all exports from the JSON source
**Output:** Export files in all required formats + Style Dictionary configuration.

---

## Output

A complete Design Token System containing:
1. Color Token System (Tier 1 + Tier 2 + dark mode)
2. Typography Token System
3. Spacing Token System
4. Shadow Token System
5. Animation Token System
6. Multi-format Export Package (CSS, JSON, Tailwind, iOS, Android)

---

## Quality Criteria

- [ ] Two-tier system is enforced: global tokens are never used directly in components — only semantic tokens are
- [ ] Every semantic token has a dark mode override
- [ ] Color scale covers 50-900 for all brand colors
- [ ] Typography tokens include text style compositions, not just raw values
- [ ] Spacing scale uses a consistent base unit (4px or 8px — not mixed)
- [ ] Style Dictionary or equivalent automating multi-format export from single JSON source
- [ ] All token names follow a consistent naming convention: `category.variant.modifier`
- [ ] Animation tokens include `prefers-reduced-motion` documentation

---

*Task Version: 1.0 — design-tokens*
