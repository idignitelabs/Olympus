# Session Context: Create Sales Squad Agents

> **Purpose:** Paste this entire file at the start of a new conversation to resume work
> **Created:** 2026-02-20
> **Estimated Duration:** 2-4 hours for 3 agents

---

## MISSION

Create 3 squad agents for the Sales department using the AIOS `create-agent.md` v3.0 pipeline (7 phases). Each agent must pass quality gate SC_AGT_001 >= 7.0 and operational validation SC_AGT_004 >= 7.0.

---

## PROJECT STATE

- **Project:** Gestao Ignite (Next.js 16 + Supabase + AI)
- **AIOS Framework:** 12 production agents exist (dev, architect, pm, po, analyst, sm, qa, devops, data-engineer, ux-design-expert, aios-master, squad-creator)
- **Org Infrastructure:** 25/25 files complete (see `docs/plans/ignite-os-progress.md`)
- **Squad agents:** 0/11 created — agent files do not exist yet
- **Squad directory:** Does not exist yet — needs to be created at `./squads/sales-squad/`

---

## WHAT TO CREATE

### Squad: `sales-squad`

| # | Agent ID | Domain | Specialist Approach | Department |
|---|----------|--------|---------------------|------------|
| 1 | `copy-chief` | Sales Copywriting & Persuasion | Research top copywriting frameworks (AIDA, PAS, PASTOR, Schwartz awareness levels) | Sales |
| 2 | `story-chief` | Brand Storytelling & Narratives | Research storytelling frameworks (Hero's Journey, StoryBrand, narrative arcs) | Sales |
| 3 | `traffic-masters` | Paid Traffic & Ad Campaigns | Research performance marketing (ROAS, CPA, funnel optimization, media buying) | Sales |

### Order of creation
1. Create squad structure first (`./squads/sales-squad/`)
2. Create `copy-chief` (highest priority — other agents depend on copy)
3. Create `story-chief` (narratives feed into copy)
4. Create `traffic-masters` (uses copy from the other two)

---

## HOW TO CREATE (Pipeline per agent)

Follow the task at `.aios-core/development/tasks/create-agent.md` (v3.0) **exactly**. The 7 phases:

```
PHASE 0: CONTEXT (< 1 min)
  → Validate pack exists at squads/sales-squad/
  → Classify agent type (generic — no single specialist, domain-based research)

PHASE 1: RESEARCH (5-15 min) ← MOST IMPORTANT
  → Use WebSearch to research the domain (copywriting/storytelling/traffic)
  → Extract: frameworks, methodologies, vocabulary, anti-patterns
  → Minimum: 5 unique sources, 500+ lines extracted
  → Checkpoint: SC_RES_002 must PASS

PHASE 2: EXTRACTION (5-10 min)
  → Extract from research: core_principles, voice_dna, anti_patterns, output_examples
  → Classify tier (T1 for masters, T2 for systematizers, T3 for specialists)
  → Define persona (name, archetype, style, identity)

PHASE 3: CREATION (5-10 min)
  → Generate agent .md file with ALL 6 levels:
    Level 0: Loader (activation-notice, IDE-FILE-RESOLUTION, command_loader)
    Level 1: Identity (name, id, title, icon, persona)
    Level 2: Operational (core_principles, commands 5+, dependencies, quality_standards)
    Level 3: Voice DNA (vocabulary always/never, metaphors 5+, emotional_states 3+)
    Level 4: Quality (output_examples 3+, anti_patterns 5+/5+, completion_criteria)
    Level 5: Credibility (domain authority, frameworks created)
    Level 6: Integration (handoff_to 3+, synergies, boundaries)
  → Minimum 300 lines

PHASE 4: VALIDATION (2-5 min)
  → Run SC_AGT_001 quality gate
  → Score >= 7.0 to PASS (blocking)
  → Fix and retry up to 2x if fails

PHASE 5: OPERATIONAL INFRASTRUCTURE (5-10 min)
  → Generate command_loader mapping ALL operational commands → task files
  → Create task file per command (min 3 steps + veto conditions)
  → Create output templates per structured output type
  → Create 1+ checklist with blocking veto conditions
  → Add CRITICAL_LOADER_RULE to agent file

PHASE 6: OPERATIONAL VALIDATION (2-5 min)
  → Validate all files in command_loader exist and have content
  → Validate task quality (steps + veto conditions)
  → Calculate maturity score (target >= 7.0)
  → Maturity levels: 0-4 FAIL, 4-7 CONDITIONAL, 7-9 PASS, 9-10 EXCELLENT

PHASE 7: HANDOFF (< 1 min)
  → Present summary (agent, score, files created)
  → Document next steps
```

---

## QUALITY STANDARDS (Non-negotiable)

### Agent File Must Have:
- [ ] 300+ lines
- [ ] All 6 levels complete
- [ ] 5+ commands with visibility metadata [full, quick, key]
- [ ] voice_dna with vocabulary (5+ always_use, 3+ never_use), 5+ metaphors, 3+ emotional_states
- [ ] 3+ output_examples (real, domain-specific, showing input → output)
- [ ] 5+ never_do + 5+ always_do anti-patterns
- [ ] 3+ handoff scenarios
- [ ] command_loader mapping every operational command
- [ ] CRITICAL_LOADER_RULE present

### Operational Infrastructure Must Have:
- [ ] Task file per operational command (min 50 lines, 3+ steps, 1+ veto)
- [ ] Template per structured output type
- [ ] 1+ checklist with blocking veto conditions
- [ ] All files referenced in command_loader must exist

### Scores:
- [ ] SC_AGT_001 (quality gate) >= 7.0
- [ ] SC_AGT_004 (operational maturity) >= 7.0

---

## FILE STRUCTURE TO CREATE

```
./squads/sales-squad/
├── squad.yaml                              # Squad manifest
├── README.md                               # Squad documentation
├── config/
│   └── .gitkeep
├── agents/
│   ├── copy-chief.md                       # Agent 1 (~400 lines)
│   ├── story-chief.md                      # Agent 2 (~400 lines)
│   └── traffic-masters.md                  # Agent 3 (~400 lines)
├── tasks/
│   ├── copy-chief-write-copy.md            # Task files per command
│   ├── copy-chief-review-copy.md
│   ├── copy-chief-email-sequence.md
│   ├── story-chief-write-story.md
│   ├── story-chief-case-study.md
│   ├── story-chief-brand-voice.md
│   ├── traffic-masters-create-campaign.md
│   ├── traffic-masters-analyze-roi.md
│   ├── traffic-masters-optimize-ads.md
│   └── ... (more as needed)
├── templates/
│   ├── sales-page-tmpl.md
│   ├── email-sequence-tmpl.md
│   ├── case-study-tmpl.md
│   ├── campaign-brief-tmpl.md
│   ├── roi-report-tmpl.md
│   └── ... (more as needed)
├── checklists/
│   ├── copy-chief-quality-gate.md
│   ├── story-chief-quality-gate.md
│   └── traffic-masters-quality-gate.md
├── workflows/
│   └── .gitkeep
├── tools/
│   └── .gitkeep
├── scripts/
│   └── .gitkeep
└── data/
    └── .gitkeep
```

---

## KEY REFERENCE FILES

Read these files for patterns and standards:

| File | Why |
|------|-----|
| `.aios-core/development/tasks/create-agent.md` | The full 7-phase pipeline (FOLLOW EXACTLY) |
| `.aios-core/development/agents/dev.md` | Production agent example (546 lines, 27 commands) |
| `.aios-core/development/agents/squad-creator.md` | Squad agent example with command_loader |
| `.aios-core/org/data/department-definitions.md` | Sales dept definition (scope, routing, agents) |
| `docs/plans/squad-agents-quality-strategy.md` | Quality strategy doc with agent specs |

---

## AGENT SPECS (Brief)

### 1. copy-chief
- **Persona:** Persuasion architect, direct-response expert
- **Archetype:** Builder / Strategist
- **Key Frameworks:** AIDA, PAS, PASTOR, 4Ps, Eugene Schwartz awareness levels, headline formulas
- **Expected Commands:** `*write-copy`, `*review-copy`, `*email-sequence`, `*landing-page`, `*headline-test`, `*ab-variants`
- **Outputs:** Sales pages, email sequences, ad copy, proposals, headlines
- **Handoffs:** → story-chief (narratives), → traffic-masters (ad copy), → crm-specialist (email sequences)
- **Research Focus:** Direct response copywriting, persuasion psychology, conversion optimization, email marketing

### 2. story-chief
- **Persona:** Narrative craftsman, brand voice guardian
- **Archetype:** Creator / Mentor
- **Key Frameworks:** Hero's Journey, StoryBrand (Donald Miller), narrative arc, brand archetypes (Jung)
- **Expected Commands:** `*write-story`, `*case-study`, `*brand-voice`, `*content-plan`, `*narrative-audit`
- **Outputs:** Brand stories, case studies, content strategies, narrative frameworks, brand voice guides
- **Handoffs:** → copy-chief (sales narratives), → design-chief (visual story), → pm (product story)
- **Research Focus:** Storytelling psychology, content marketing, brand identity, narrative structures

### 3. traffic-masters
- **Persona:** Performance optimizer, data-driven media buyer
- **Archetype:** Analyst / Strategist
- **Key Frameworks:** ROAS, CPA, LTV/CAC, funnel optimization, audience segmentation, attribution models
- **Expected Commands:** `*create-campaign`, `*analyze-roi`, `*optimize-ads`, `*audience-research`, `*budget-plan`, `*creative-brief`
- **Outputs:** Campaign briefs, ROI reports, audience analyses, budget plans, optimization reports
- **Handoffs:** → copy-chief (ad copy), → data-chief (analytics), → finance-analyst (budget)
- **Research Focus:** Google Ads, Meta Ads, performance marketing, conversion tracking, media buying

---

## EXECUTION INSTRUCTIONS

1. **Start** by reading `.aios-core/development/tasks/create-agent.md` for the full pipeline
2. **Create** the squad structure: `./squads/sales-squad/` with squad.yaml and directories
3. **Execute Phase 0-7** for `copy-chief` first (complete the full pipeline before starting the next agent)
4. **Execute Phase 0-7** for `story-chief`
5. **Execute Phase 0-7** for `traffic-masters`
6. **Validate** the full squad with quality checks
7. **Report** final scores and files created

### Critical Rules:
- **NEVER skip Phase 1 (Research)** — agents without research are generic and weak
- **NEVER skip veto conditions** — they exist to block incomplete work
- **ALWAYS score at the end** — SC_AGT_001 >= 7.0 AND SC_AGT_004 >= 7.0
- **Follow the task file EXACTLY** — it is an executable workflow, not a reference

---

## AFTER COMPLETION

When all 3 agents are created, update:
1. `docs/plans/squad-agents-quality-strategy.md` — mark sales-squad as COMPLETE
2. `.aios-core/org/data/department-definitions.md` — update agent statuses to active
3. `.aios-core/org/org-config.yaml` — update agent locations

---

*Session Context v1.0 — Ignite OS Sales Squad Creation*
