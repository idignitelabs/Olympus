# Squad Agents — Quality Strategy & Creation Plan

> **Version:** 1.0.0
> **Created:** 2026-02-20
> **Author:** @squad-creator (Craft) + @org-master
> **Purpose:** Define the quality bar, gap analysis, and execution plan for creating 11 squad agents
> **References:** `create-agent.md` (v3.0), `org-agent-quality-gate.md`, `department-definitions.md` (v1.1.0)

---

## 1. Executive Summary

The Ignite OS organizational infrastructure (25/25 files, 100%) references **11 squad agents** distributed across 5 departments. These agents are fully designed (roles, departments, routing keywords) but **none exist as agent files**. This document defines the quality standards, gap analysis, and phased execution plan to create all 11 agents at production quality (SC_AGT_001 >= 7.0).

---

## 2. Current State

### 2.1 What Exists (12 AIOS Core Agents)

| Agent | Name | Lines | Commands | Tasks | Maturity |
|-------|------|-------|----------|-------|----------|
| `@dev` | Dex | 546 | 27 | 33 | Production |
| `@architect` | Aria | 460 | 20 | 8 | Production |
| `@pm` | Morgan | 364 | 13 | 9 | Production |
| `@po` | — | ~350 | ~12 | ~8 | Production |
| `@analyst` | — | ~350 | ~10 | ~6 | Production |
| `@sm` | — | ~350 | ~10 | ~7 | Production |
| `@qa` | Quinn | ~400 | ~15 | ~10 | Production |
| `@devops` | Gage | ~400 | ~15 | ~10 | Production |
| `@data-engineer` | Dara | ~350 | ~10 | ~6 | Production |
| `@ux-design-expert` | — | ~350 | ~10 | ~6 | Production |
| `@aios-master` | — | ~400 | ~15 | ~8 | Production |
| `@squad-creator` | Craft | ~350 | 12 | 7 | Production |

**Average production agent:** ~457 lines, ~20 commands, ~17 dependency files

### 2.2 What Does NOT Exist (11 Squad Agents + 3 Meta)

| Agent | Department | Role | File | Status |
|-------|-----------|------|------|--------|
| `copy-chief` | Sales | Sales Copywriting & Persuasion | Does not exist | Planned |
| `story-chief` | Sales | Brand Storytelling & Narratives | Does not exist | Planned |
| `traffic-masters` | Sales | Paid Traffic & Ad Campaigns | Does not exist | Planned |
| `cyber-chief` | Tech | Cybersecurity & Pentesting | Does not exist | Planned |
| `db-sage` | Tech | Database Architecture & Optimization | Does not exist | Planned |
| `design-system` | Tech | Design System & Component Library | Does not exist | Planned |
| `tools-orchestrator` | Tech | Tools, MCP Servers & Automation | Does not exist | Planned |
| `data-chief` | Strategy | Data Strategy, BI & Analytics | Does not exist | Planned |
| `design-chief` | Strategy | Design Direction & UX Strategy | Does not exist | Planned |
| `sop-extractor` | Operations | SOP Extraction & Documentation | Does not exist | Planned |
| `legal-chief` | People | Legal, Compliance & Contracts | Does not exist | Planned |
| `oalanicolas` | Meta | AI Business Strategist | Does not exist | Planned |
| `pedro-valerio` | Meta | Growth & Revenue Advisor | Does not exist | Planned |

### 2.3 Missing Infrastructure

| Component | Expected Location | Status |
|-----------|-------------------|--------|
| Squad agent files | `.aios-core/development/agents/squads/{squad}/{agent}.md` | Directory does not exist |
| Squad manifests | `./squads/{squad}/squad.yaml` | Directory does not exist |
| Task files | `./squads/{squad}/tasks/*.md` | Not created |
| Templates | `./squads/{squad}/templates/*.md` | Not created |
| Checklists | `./squads/{squad}/checklists/*.md` | Not created |

---

## 3. Quality Standards

### 3.1 AIOS Agent Quality Gate (SC_AGT_001)

Every agent must score **>= 7.0 / 10.0** to pass. Scoring dimensions:

| Dimension | Weight | Criteria | Blocking |
|-----------|--------|----------|----------|
| Structure | 20% | All 6 levels present (Identity, Operational, Voice, Quality, Credibility, Integration) | Yes |
| Voice DNA | 20% | Complete vocabulary (5+ always_use, 3+ never_use), metaphors, emotional states | Yes |
| Output Examples | 20% | 3+ real examples showing input → output (not generic) | Yes |
| Anti-patterns | 15% | 5+ never_do + 5+ always_do, domain-specific | Yes |
| Integration | 15% | 3+ handoff scenarios, tier assignment, collaboration patterns | Yes |
| Research | 10% | Claims traceable to real sources/frameworks | No (but contributes to score) |

### 3.2 Maturity Levels

| Score | Level | Verdict | Consequence |
|-------|-------|---------|-------------|
| 0 – 4.0 | Nivel 1 | FAIL — Persona only (decorative) | Cannot deploy |
| 4.0 – 7.0 | Nivel 2 | CONDITIONAL — Functional but inconsistent | Deploy with improvement plan |
| **7.0 – 9.0** | **Nivel 3** | **PASS — Complete & deterministic** | **Production ready** |
| 9.0 – 10.0 | Nivel 3+ | EXCELLENT — Fully integrated | Production grade |

**Target for all squad agents: Nivel 3 (>= 7.0)**

### 3.3 Mandatory Agent Structure (6 Levels)

```
Level 0: Loader Configuration
├── ACTIVATION-NOTICE (standard AIOS header)
├── IDE-FILE-RESOLUTION (dependency mapping)
├── activation-instructions (5-step workflow)
└── command_loader (maps commands → required files)

Level 1: Identity
├── agent.name (persona name, e.g., "Nero" for copy-chief)
├── agent.id (kebab-case, e.g., "copy-chief")
├── agent.title (e.g., "Sales Copywriting Specialist")
├── agent.icon (emoji, e.g., "✍️")
├── agent.whenToUse (1-2 sentence use case)
├── persona_profile.archetype (Builder, Strategist, Analyst, etc.)
├── persona.role (full professional description)
├── persona.style (communication style)
├── persona.identity (core essence)
└── persona.focus (primary objective)

Level 2: Operational Framework
├── core_principles (5-10 guiding beliefs, CRITICAL prefix)
├── commands (5+ with visibility metadata [full, quick, key])
│   ├── *help (required)
│   ├── *exit (required)
│   └── domain-specific commands (3+)
├── dependencies (tasks, templates, checklists, scripts)
├── quality_standards (domain-specific rules)
└── knowledge_areas (expertise domains)

Level 3: Voice DNA
├── vocabulary.always_use (5-8 domain terms, Portuguese OK)
├── vocabulary.never_use (3-5 anti-pattern terms)
├── sentence_starters (categorized by mode/emotion)
├── metaphors (5+ domain-specific)
├── emotional_states (3+ contexts with markers)
└── greeting_levels (minimal, named, archetypal)

Level 4: Quality & Examples
├── output_examples (3+ real examples, input → output)
├── objection_algorithms (4+ common objections with responses)
├── anti_patterns
│   ├── never_do (5+ items)
│   └── always_do (5+ items)
└── completion_criteria (per-task-type "done" definition)

Level 5: Credibility
├── achievements (documented results)
├── notable_work (key contributions)
├── influence (domain authority)
└── tier_assignment (T0-T3 or tools)

Level 6: Integration
├── handoff_to (3+ scenarios)
├── synergies (related agents/workflows)
├── responsibility_boundaries (owns, collaborates, does_not_own)
└── collaboration_pattern (how to work with other agents)
```

### 3.4 Operational Infrastructure (per agent)

Each agent command requires supporting files:

| File Type | Count | Purpose |
|-----------|-------|---------|
| Task file | 1 per command | Step-by-step executable workflow with veto conditions |
| Template file | 1 per output type | Standard output format the agent fills |
| Checklist | 1+ per agent | Validation with blocking + recommended items |

**Minimum per agent:** 5 task files + 2 templates + 1 checklist = **8 files**

### 3.5 Org-Specific Quality Gate (L7-L9)

Squad agents integrated into departments have additional checks:

| Level | What It Checks | Weight |
|-------|---------------|--------|
| L7: Org Structure | Department assignment, role type, reports_to, no duplication | 2.0 |
| L8: Business Domain | Primary KPIs (1-5), reporting frequency, boundaries | 2.0 |
| L9: Communication | receives_from, sends_to, escalation path, decision authority | 2.0 |

---

## 4. Effort Estimation

### 4.1 Per Agent

| Phase | Duration | What Happens |
|-------|----------|-------------|
| Phase 0: Context | < 1 min | Validate pack, classify type |
| Phase 1: Research | 5-15 min | Deep research on domain (EXA, Context7, web) |
| Phase 2: Extraction | 5-10 min | Extract frameworks, classify tier, define persona |
| Phase 3: Creation | 5-10 min | Generate agent file (300+ lines) from template + research |
| Phase 4: Validation | 2-5 min | Run SC_AGT_001, fix blocking issues |
| Phase 5: Infra | 5-10 min | Generate tasks, templates, checklists |
| Phase 6: Op Validation | 2-5 min | Validate infrastructure, dry-run |
| Phase 7: Handoff | < 1 min | Summary + next steps |
| **Total** | **30-60 min** | **Per agent** |

### 4.2 Total Effort

| Scope | Agents | Estimated Time |
|-------|--------|----------------|
| Sales squad | 3 (copy-chief, story-chief, traffic-masters) | 1.5 - 3 hours |
| Tech squad | 4 (cyber-chief, db-sage, design-system, tools-orchestrator) | 2 - 4 hours |
| Strategy squad | 2 (data-chief, design-chief) | 1 - 2 hours |
| Ops + People | 2 (sop-extractor, legal-chief) | 1 - 2 hours |
| **Total squad agents** | **11** | **5.5 - 11 hours** |
| New org agents | 9 (sales-strategist, crm-specialist, etc.) | 4.5 - 9 hours |
| Directors | 4 (tech, sales, finance, people) | 2 - 4 hours |
| **Grand total** | **24 new agents** | **12 - 24 hours** |

### 4.3 Files Generated

| Component | Per Agent | 11 Squad Agents | All 24 Agents |
|-----------|-----------|-----------------|---------------|
| Agent file | 1 (~400 lines) | 11 | 24 |
| Task files | ~5-8 | ~55-88 | ~120-192 |
| Template files | ~2 | ~22 | ~48 |
| Checklists | ~1 | ~11 | ~24 |
| **Total files** | **~9-12** | **~99-132** | **~216-288** |
| **Total lines** | **~1,500** | **~16,500** | **~36,000** |

---

## 5. Execution Strategy

### 5.1 Recommended Approach: Department-First, Demand-Driven

Create agents per department, starting with the highest business value:

```
PHASE 1: Sales Department (Priority: HIGH)
├── Sprint A: Squad agents (copy-chief, story-chief, traffic-masters)
├── Sprint B: New agents (sales-strategist, crm-specialist)
└── Sprint C: Director (sales-director) — LAST, needs to know all specialists

PHASE 2: Tech Department (Priority: HIGH)
├── Sprint A: Squad agents (cyber-chief, db-sage, design-system, tools-orchestrator)
└── Sprint B: Director (tech-director)

PHASE 3: Strategy Department (Priority: MEDIUM)
└── Sprint A: Squad agents (data-chief, design-chief)

PHASE 4: Operations + People (Priority: MEDIUM)
├── Sprint A: sop-extractor, legal-chief
└── Sprint B: New agents (project-manager, recruiter, people-ops, talent-developer)

PHASE 5: Finance Department (Priority: LOW — no squad agents)
├── Sprint A: New agents (finance-analyst, controller, budget-planner)
└── Sprint B: Director (finance-director)

PHASE 6: Remaining Directors
└── Sprint A: people-director
```

### 5.2 Creation Pipeline (per agent)

```
┌─────────────────────────────────────────────────────────────┐
│  @squad-creator (Craft) — 7-Phase Pipeline                  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Phase 0: Context ──→ Phase 1: Research ──→ Phase 2: Extract │
│                                                              │
│  Phase 3: Create Agent File (300+ lines, 6 levels)          │
│     │                                                        │
│     ▼                                                        │
│  Phase 4: Quality Gate SC_AGT_001                            │
│     │ Score >= 7.0?                                          │
│     ├── YES → Phase 5: Generate Infrastructure               │
│     └── NO  → Fix & Retry (max 2x)                          │
│                                                              │
│  Phase 5: Tasks + Templates + Checklists                     │
│     │                                                        │
│     ▼                                                        │
│  Phase 6: Operational Validation                             │
│     │ Maturity >= 7.0?                                       │
│     ├── YES → Phase 7: Handoff ✓                             │
│     └── NO  → Fix & Retry (max 2x)                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 5.3 Quality Assurance Checkpoints

| Checkpoint | When | Gate | Blocking |
|------------|------|------|----------|
| Research quality | After Phase 1 | SC_RES_002 (5+ sources) | Yes |
| Agent structure | After Phase 3 | 6 levels complete, 300+ lines | Yes |
| Voice DNA | After Phase 3 | 5+ always_use, 3+ never_use, 5+ metaphors | Yes |
| Quality gate | After Phase 4 | SC_AGT_001 >= 7.0 | Yes |
| Operational completeness | After Phase 6 | SC_AGT_004 >= 7.0 | Yes |
| Org integration | After department registration | L7-L9 pass | Yes |

---

## 6. Squad Organization

### 6.1 Squad Grouping

| Squad | Agents | Location |
|-------|--------|----------|
| `sales-squad` | copy-chief, story-chief, traffic-masters | `./squads/sales-squad/` |
| `tech-squad` | cyber-chief, db-sage, design-system, tools-orchestrator | `./squads/tech-squad/` |
| `strategy-squad` | data-chief, design-chief | `./squads/strategy-squad/` |
| `ops-legal-squad` | sop-extractor, legal-chief | `./squads/ops-legal-squad/` |

### 6.2 Squad File Structure

```
./squads/{squad-name}/
├── squad.yaml              # Manifest (required)
├── README.md               # Documentation
├── config/
│   ├── coding-standards.md
│   ├── tech-stack.md
│   └── source-tree.md
├── agents/
│   ├── {agent-1}.md        # Agent definition (300+ lines)
│   ├── {agent-2}.md
│   └── {agent-3}.md
├── tasks/
│   ├── {agent-1}-{command}.md
│   ├── {agent-2}-{command}.md
│   └── ...
├── templates/
│   └── {output-template}.md
├── checklists/
│   └── {agent}-checklist.md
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

## 7. Agent Specifications (Brief)

### 7.1 Sales Squad

#### `copy-chief` — Sales Copywriting Specialist
- **Domain:** Persuasion frameworks, sales copy, email sequences, landing pages
- **Key Frameworks:** AIDA, PAS, PASTOR, 4Ps, Eugene Schwartz awareness levels
- **Commands (expected):** `*write-copy`, `*review-copy`, `*ab-test`, `*email-sequence`, `*landing-page`
- **Research Areas:** Direct response copywriting, behavioral psychology, conversion optimization
- **Handoffs:** → story-chief (narratives), → traffic-masters (ad copy), → sales-strategist (positioning)

#### `story-chief` — Brand Storytelling Specialist
- **Domain:** Brand narratives, case studies, content strategy, brand voice
- **Key Frameworks:** Hero's Journey, StoryBrand (Donald Miller), narrative arc, brand archetypes
- **Commands (expected):** `*write-story`, `*case-study`, `*brand-voice`, `*content-plan`, `*narrative`
- **Research Areas:** Storytelling psychology, content marketing, brand identity
- **Handoffs:** → copy-chief (sales copy), → design-chief (visual story), → pm (product story)

#### `traffic-masters` — Paid Traffic Specialist
- **Domain:** Paid advertising, campaign management, ROI optimization, media buying
- **Key Frameworks:** ROAS, CPA, LTV/CAC, funnel optimization, audience segmentation
- **Commands (expected):** `*create-campaign`, `*analyze-roi`, `*optimize-ads`, `*audience-research`, `*budget-plan`
- **Research Areas:** Google Ads, Meta Ads, performance marketing, attribution models
- **Handoffs:** → copy-chief (ad copy), → data-chief (analytics), → finance-analyst (budget)

### 7.2 Tech Squad

#### `cyber-chief` — Cybersecurity Specialist
- **Domain:** Security audits, penetration testing, hardening, compliance
- **Key Frameworks:** OWASP Top 10, NIST, CIS Controls, threat modeling (STRIDE)
- **Commands (expected):** `*security-audit`, `*pentest`, `*harden`, `*threat-model`, `*compliance-check`
- **Handoffs:** → dev (fix vulnerabilities), → architect (security architecture), → devops (infra security)

#### `db-sage` — Database Architecture Specialist
- **Domain:** Schema design, query optimization, migrations, database selection
- **Key Frameworks:** Normal forms, indexing strategies, CAP theorem, CQRS
- **Commands (expected):** `*design-schema`, `*optimize-queries`, `*plan-migration`, `*review-schema`, `*benchmark`
- **Handoffs:** → data-engineer (implementation), → architect (system design), → devops (deployment)

#### `design-system` — Design System Specialist
- **Domain:** Design tokens, component library, visual consistency, accessibility
- **Key Frameworks:** Atomic Design, Design Tokens W3C, WCAG 2.1, component API design
- **Commands (expected):** `*create-tokens`, `*document-component`, `*audit-consistency`, `*accessibility-check`
- **Handoffs:** → ux-design-expert (UX flows), → dev (implementation), → qa (visual testing)

#### `tools-orchestrator` — Tools & MCP Specialist
- **Domain:** Tool integration, MCP servers, automation pipelines, developer tooling
- **Key Frameworks:** MCP protocol, tool composition, automation patterns, CI/CD integration
- **Commands (expected):** `*add-tool`, `*create-mcp`, `*automate`, `*tool-audit`, `*integration-test`
- **Handoffs:** → devops (deployment), → dev (tool usage), → architect (tool architecture)

### 7.3 Strategy Squad

#### `data-chief` — Data Strategy Specialist
- **Domain:** BI, analytics, data-driven decisions, reporting
- **Key Frameworks:** DAMA-DMBOK, metrics hierarchy, A/B testing, cohort analysis
- **Commands (expected):** `*define-metrics`, `*create-dashboard`, `*analyze-data`, `*ab-test-plan`, `*report`
- **Handoffs:** → analyst (requirements), → data-engineer (implementation), → pm (product metrics)

#### `design-chief` — Design Direction Specialist
- **Domain:** UX strategy, design vision, brand alignment, design leadership
- **Key Frameworks:** Design Thinking, Jobs-to-be-Done, brand identity systems, design sprints
- **Commands (expected):** `*design-vision`, `*brand-audit`, `*design-sprint`, `*ux-strategy`, `*design-review`
- **Handoffs:** → ux-design-expert (execution), → design-system (tokens), → pm (product alignment)

### 7.4 Ops & Legal Squad

#### `sop-extractor` — SOP Extraction Specialist
- **Domain:** Process documentation, SOP creation, workflow standardization
- **Key Frameworks:** ISO 9001, lean documentation, process mapping, SIPOC
- **Commands (expected):** `*extract-sop`, `*document-process`, `*audit-sops`, `*standardize`, `*process-map`
- **Handoffs:** → sm (sprint processes), → qa (quality processes), → ops (general processes)

#### `legal-chief` — Legal & Compliance Specialist
- **Domain:** Contracts, compliance, regulatory, risk management
- **Key Frameworks:** LGPD, GDPR, contract law, risk assessment matrices, compliance frameworks
- **Commands (expected):** `*review-contract`, `*compliance-check`, `*risk-assessment`, `*policy-draft`, `*legal-audit`
- **Handoffs:** → people-ops (HR policies), → finance-analyst (financial compliance), → org-master (escalation)

---

## 8. Risk Matrix

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Agent quality below 7.0 | High | Medium | SC_AGT_001 gate blocks deployment. Fix + retry (max 2x). |
| Research insufficient for domain | High | Low | Use EXA + Context7 for deep research. Escalate to user for domain expertise. |
| Agent file too generic (not domain-specific) | Medium | Medium | Voice DNA and output examples must be domain-specific, not templated. |
| Operational infra incomplete | Medium | Low | SC_AGT_004 validates task/template coverage before handoff. |
| Squad agent conflicts with existing AIOS agent | High | Low | Validate against agents.csv manifest. No ID/role overlap allowed. |
| Scope creep (adding too many commands) | Medium | Medium | Start with 5-8 core commands per agent. Extend later with `*extend-squad`. |

---

## 9. Success Criteria

### Per Agent (Sales Squad — ALL PASS)
- [x] Agent file: 300+ lines, all 6 levels complete
- [x] Quality gate: SC_AGT_001 score >= 7.0
- [x] Voice DNA: unique vocabulary, metaphors, emotional states
- [x] Output examples: 3+ real, domain-specific (not generic)
- [x] Anti-patterns: 5+ never_do, 5+ always_do
- [x] Operational infra: tasks, templates, checklist exist
- [x] Operational validation: SC_AGT_004 maturity >= 7.0
- [x] Integration: 3+ handoffs, collaboration patterns defined

### Per Squad
- [ ] squad.yaml manifest valid against schema
- [ ] All agents pass individual quality gates
- [ ] `*validate-squad` returns PASS
- [ ] README.md documents squad purpose and usage
- [ ] Config files reference project-level standards

### Overall
- [ ] All 11 squad agents created and validated
- [ ] All 4 squads registered and manifested
- [ ] Department definitions updated with agent file locations
- [ ] Org-config.yaml updated with actual (not placeholder) agent references
- [ ] No quality gate below 7.0

---

## 10. Next Steps

1. ~~**Activate @squad-creator** and run `*create-squad sales-squad`~~ ✅ DONE (2026-02-20)
2. ~~**Create `copy-chief`** with deep research on copywriting/persuasion domain~~ ✅ DONE — 633 lines, SC_AGT_001: 9.9, SC_AGT_004: 9.75
3. ~~**Validate** with SC_AGT_001 (target >= 7.0)~~ ✅ ALL PASS
4. ~~**Repeat** for `story-chief` and `traffic-masters`~~ ✅ DONE — story-chief 617 lines (9.8/9.5), traffic-masters 648 lines (9.9/9.75)
5. ~~**Run** `*validate-squad sales-squad` to validate the full squad~~ ✅ PASS — 31 files, all agents EXCELLENT
6. **Continue** with tech-squad, strategy-squad, ops-legal-squad ← NEXT

---

## 11. Sales Squad Completion Record

> **Completed:** 2026-02-20
> **Status:** COMPLETE — All 3 agents at Nivel 3+ (EXCELLENT)

| Agent | Lines | SC_AGT_001 | SC_AGT_004 | Tasks | Templates | Checklists |
|-------|-------|------------|------------|-------|-----------|------------|
| copy-chief (Nero) | 633 | 9.9/10 | 9.75/10 | 6 | 2 | 1 |
| story-chief (Saga) | 617 | 9.8/10 | 9.5/10 | 5 | 2 | 1 |
| traffic-masters (Blitz) | 648 | 9.9/10 | 9.75/10 | 6 | 2 | 1 |
| **Total** | **1,898** | — | — | **17** | **6** | **3** |

**Total files created:** 31 (3 agents + 17 tasks + 6 templates + 3 checklists + 1 squad.yaml + 1 README.md)

---

*Squad Agents Quality Strategy v1.0.0 — Ignite OS*
*— Craft, sempre estruturando*
