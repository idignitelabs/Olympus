# Sales Squad

> **Department:** Sales
> **Version:** 1.0.0
> **Created:** 2026-02-20
> **Agents:** 3

## Purpose

The Sales Squad provides specialized AI agents for customer acquisition, revenue growth, and sales enablement. These agents handle copywriting, brand storytelling, and paid traffic management.

## Agents

| Agent | Role | Activation |
|-------|------|------------|
| `copy-chief` | Sales Copywriting & Persuasion | `@sales-squad:copy-chief` |
| `story-chief` | Brand Storytelling & Narratives | `@sales-squad:story-chief` |
| `traffic-masters` | Paid Traffic & Ad Campaigns | `@sales-squad:traffic-masters` |

## Agent Synergy

```
story-chief (brand narratives)
    ↓
copy-chief (persuasive sales copy)
    ↓
traffic-masters (ad campaigns + optimization)
```

- **story-chief** creates compelling brand narratives and case studies
- **copy-chief** transforms narratives into persuasive sales copy (pages, emails, proposals)
- **traffic-masters** deploys copy through paid channels and optimizes for ROI

## Structure

```
./squads/sales-squad/
├── squad.yaml          # Squad manifest
├── README.md           # This file
├── config/             # Squad configuration
├── agents/             # Agent definitions (3 agents)
├── tasks/              # Task workflows per command
├── templates/          # Output templates
├── checklists/         # Quality gate checklists
├── workflows/          # Multi-step workflows
├── tools/              # Custom tools
├── scripts/            # Utility scripts
└── data/               # Static data
```

## Usage

Activate any agent with the `@sales-squad:{agent-id}` syntax:

```
@sales-squad:copy-chief *write-copy
@sales-squad:story-chief *case-study
@sales-squad:traffic-masters *create-campaign
```

---

*Sales Squad v1.0.0 — Ignite OS*
