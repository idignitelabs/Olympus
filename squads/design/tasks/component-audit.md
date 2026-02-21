# Task: Component Audit

**Task ID:** component-audit
**Version:** 1.0
**Purpose:** Audit existing UI components to identify duplicates, inconsistencies, and consolidation opportunities
**Specialist:** @brad-frost
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `product_name` | string | Yes | Name of the product or application | "Acme Dashboard" |
| `codebase_location` | string | No | Repository URL or path to component files | "github.com/acme/frontend/src/components" |
| `design_file_location` | string | No | Figma file URL or description | "Figma: Acme Design System v2" |
| `tech_stack` | list | Yes | Frontend technologies | ["React", "TypeScript", "Styled Components"] |
| `estimated_component_count` | number | No | Rough number of existing components | 150 |
| `audit_scope` | enum | Yes | What to audit | design-only, code-only, both |
| `consolidation_goal` | string | No | Target state after consolidation | "Single shared component library used across 3 products" |

---

## Steps

### Step 1: UI Inventory
**Action:** Catalog every UI component that exists across the product.
- Scan the codebase for component files: look for `/components`, `/ui`, `/shared` directories
- Scan Figma files for component definitions (Main Components panel)
- For each component: record name, file location, usage count, last modified date
- Also scan for non-component-file UI patterns: inline styles, repeated JSX blocks, utility classes
- Use a spreadsheet to track: Component Name | Type | Location | Usage Count | Notes
**Output:** UI Inventory Spreadsheet with all components cataloged.

### Step 2: Duplicate Detection
**Action:** Identify components that serve the same purpose but exist multiple times.
- Group components by visual/functional similarity (e.g., all buttons, all modals, all form inputs)
- Flag exact duplicates: identical or near-identical components with different names
- Flag functional duplicates: components that do the same job with different implementations
- Flag version drift: same component that evolved differently in different parts of the codebase
- Count instances: how many times each variant is used
**Output:** Duplicate Detection Report — list of duplicates grouped by function, with usage counts.

### Step 3: Inconsistency Mapping
**Action:** Document visual and behavioral inconsistencies across components.
- Visual inconsistencies: different border radii on similar cards, inconsistent padding, mismatched colors for the same semantic state
- Behavioral inconsistencies: hover effects that differ between similar interactive elements, inconsistent focus states
- Accessibility inconsistencies: missing aria labels, inconsistent keyboard navigation, missing focus indicators
- Token violations: hardcoded values instead of design token usage
- Create a severity rating: Critical (accessibility), High (user confusion), Medium (visual), Low (technical debt)
**Output:** Inconsistency Map with severity ratings and affected components.

### Step 4: Consolidation Plan
**Action:** Create a prioritized plan to merge duplicates and resolve inconsistencies.
- Identify the "canonical" version of each duplicated component (most complete, most used, best accessible)
- Plan migration path: which components get merged into the canonical version?
- Estimate effort: low (rename/remap), medium (minor refactor), high (significant rebuild)
- Prioritize by: frequency of use × inconsistency severity × migration risk
- Create a migration schedule: Phase 1 (quick wins) → Phase 2 (medium effort) → Phase 3 (complex)
- Define deprecation notices for components being retired
**Output:** Consolidation Plan with priority matrix and migration phases.

### Step 5: Naming Convention
**Action:** Establish and document a consistent naming convention for all components.
- Review existing naming: identify patterns and anti-patterns
- Define naming rules:
  - Components: PascalCase (`ButtonPrimary`, not `primary-button`)
  - Variants: explicit props, not name suffixes (`Button variant="primary"`, not `PrimaryButton`)
  - Files: match component name (`Button.tsx`, `Button.stories.tsx`, `Button.test.tsx`)
  - Figma: match code names exactly for Figma-to-Code parity
- Document the naming convention with examples and counter-examples
- Apply the naming convention to the Consolidation Plan
**Output:** Naming Convention Document with examples applied to consolidated component list.

### Step 6: Documentation
**Action:** Document each component in the consolidated library.
- For each canonical component: write the purpose statement (one sentence)
- Document variants and props
- Document usage guidelines: when to use, when not to use, common mistakes
- Document accessibility requirements: keyboard interactions, screen reader notes, required ARIA attributes
- Link to Figma component, Storybook story, and source code
**Output:** Component Documentation Template applied to all canonical components.

---

## Output

A complete Component Audit Package containing:
1. UI Inventory Spreadsheet
2. Duplicate Detection Report
3. Inconsistency Map (with severity ratings)
4. Consolidation Plan (with migration phases)
5. Naming Convention Document
6. Component Documentation Template

---

## Quality Criteria

- [ ] UI Inventory covers 100% of accessible component directories
- [ ] Every duplicate is listed with its usage count — frequency informs priority
- [ ] Inconsistencies have severity ratings tied to user impact, not aesthetic preference
- [ ] Consolidation plan has effort estimates and is phased — not a big bang
- [ ] Naming convention is applied consistently across Figma AND code
- [ ] Each canonical component has a documented "when to use / when NOT to use" section
- [ ] Accessibility inconsistencies are flagged as Critical and addressed first

---

*Task Version: 1.0 — component-audit*
