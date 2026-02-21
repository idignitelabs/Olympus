# Task: Create Design System

**Task ID:** design-system-create
**Version:** 1.0
**Purpose:** Build a scalable design system using Brad Frost's Atomic Design methodology
**Specialist:** @brad-frost
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product_name` | string | Yes | Name of the product or platform | "Acme Dashboard" |
| `tech_stack` | list | Yes | Frontend technologies in use | ["React", "TypeScript", "Tailwind CSS"] |
| `design_tool` | enum | Yes | Primary design tool | figma, sketch, adobe-xd |
| `existing_components` | string | No | State of existing UI components | "Scattered React components, no shared library" |
| `brand_guidelines` | string | No | Link or description of brand guidelines | "Colors and fonts documented in Notion" |
| `team_size` | number | No | Number of designers and developers | 6 |
| `documentation_platform` | string | No | Where docs will live | "Storybook + Notion" |

---

## Steps

### Step 1: Atomic Design Methodology — Atoms
**Action:** Define and document the foundational atomic elements of the design system.
- **Colors:** Define the full color token set — primary, secondary, neutral, semantic (success, warning, error, info), surface, and text colors
- **Typography:** Define font families, size scale (typographic ramp), line heights, font weights, and text style names
- **Spacing:** Define the spacing scale (4px base or 8px base system)
- **Iconography:** Define icon set, size variants (16, 24, 32px), and stroke weight standards
- **Borders:** Border radius scale, border widths, and border color tokens
- **Shadows:** Elevation shadow scale (none, sm, md, lg, xl)
- Document every atom in Figma as a component and in code as a design token
**Output:** Atoms Library — all foundational elements defined in Figma and as tokens.

### Step 2: Atomic Design Methodology — Molecules
**Action:** Combine atoms into functional UI molecules.
- Define molecules: Form Field (Label + Input + Helper Text), Button Group, Search Bar, Card Header, Navigation Item, Tag
- For each molecule: document props/variants, states (default, hover, focus, disabled, error), and composition rules
- Ensure molecules only use atoms from the defined library — no ad-hoc values
- Build in Figma as Auto Layout components with defined properties
**Output:** Molecules Library with documented props, states, and composition rules.

### Step 3: Atomic Design Methodology — Organisms
**Action:** Compose molecules into meaningful UI organisms.
- Define organisms: Navigation Bar, Sidebar, Data Table, Form, Card Grid, Modal, Toast/Notification system
- Document layout behavior: responsive breakpoints, min/max widths, overflow handling
- Document interaction patterns: expand/collapse, pagination, drag-and-drop (if applicable)
- Connect organisms to the molecules and atoms that compose them
**Output:** Organisms Library with layout, responsive behavior, and interaction documentation.

### Step 4: Atomic Design Methodology — Templates and Pages
**Action:** Assemble organisms into page templates and example pages.
- Templates: define the layout grid for primary page types (Dashboard, Settings, List View, Detail View, Auth)
- Pages: populate templates with realistic content to validate that the system works end-to-end
- Verify: do all organisms fit naturally into the templates? Are there gaps?
- Document the template grid system: columns, gutters, margins, breakpoints
**Output:** Template and Page Library with grid documentation.

### Step 5: Token Definition
**Action:** Formalize all design tokens for cross-platform use.
- Define tokens using a two-tier system: Global Tokens (raw values) → Semantic Tokens (contextual meaning)
- Token categories: color, typography, spacing, sizing, border, shadow, animation
- Format tokens in JSON (W3C Design Token format) for portability
- Map tokens to Figma variables for designer use
- Map tokens to CSS custom properties and Tailwind config for developer use
**Output:** Design Token file (JSON) + Figma Variables set + CSS/Tailwind mapping.

### Step 6: Documentation
**Action:** Write comprehensive documentation for every system element.
- For each component: purpose, usage guidelines, props/variants, do/don't examples, accessibility notes
- Write the system overview: how to contribute, how versioning works, how to request new components
- Create a Getting Started guide for new designers and new developers
- Document the token architecture: how to read, extend, and update tokens
**Output:** Documentation site structure (Storybook stories + written guidelines).

### Step 7: Governance
**Action:** Establish the governance model for the design system.
- Define the Design System team: owner(s), contributors, consumers
- Define the contribution process: how to propose a new component (RFC process)
- Define the review process: design review + code review + accessibility review
- Define versioning: semantic versioning (major = breaking, minor = new, patch = fix)
- Define the deprecation policy: how old components are retired
- Set up a regular sync cadence: design system office hours or review meeting
**Output:** Design System Governance Document.

---

## Output

A complete Design System Package containing:
1. Atoms Library (Figma + Tokens)
2. Molecules Library
3. Organisms Library
4. Templates and Pages Library
5. Design Token File (JSON + CSS)
6. Documentation Site
7. Governance Document

---

## Quality Criteria

- [ ] Every component uses only tokens — no hardcoded values
- [ ] Every component has documented states: default, hover, focus, disabled, error
- [ ] Tokens follow a two-tier system: global → semantic
- [ ] All components meet WCAG 2.1 AA accessibility standards
- [ ] Documentation includes do/don't examples, not just descriptions
- [ ] Contribution process is documented and lightweight enough to be used
- [ ] Versioning policy is defined before first public release

---

*Task Version: 1.0 — design-system-create*
