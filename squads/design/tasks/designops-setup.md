# Task: DesignOps Setup

**Task ID:** designops-setup
**Version:** 1.0
**Purpose:** Establish DesignOps infrastructure to scale design operations efficiently
**Specialist:** @dave-malouf
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `team_size` | number | Yes | Number of designers on the team | 8 |
| `team_structure` | enum | Yes | How the design team is organized | centralized, embedded, hybrid |
| `company_stage` | enum | Yes | Company maturity | startup, scale-up, enterprise |
| `current_tools` | list | No | Tools already in use | ["Figma", "Jira", "Slack"] |
| `pain_points` | list | No | Current operational problems | ["Inconsistent handoffs", "No component reuse", "Unclear ownership"] |
| `org_design_maturity` | enum | No | How mature design is in the org | reactive, proactive, strategic |

---

## Steps

### Step 1: Current Process Audit
**Action:** Document and evaluate the current design operation state.
- Map all existing design workflows (discovery → design → handoff → feedback)
- Identify handoff points with engineering and product
- Document recurring friction points and bottlenecks
- Assess design debt (inconsistencies, undocumented patterns, shadow systems)
- Rate current state on DesignOps Maturity Model (1-5 across: People, Process, Tools, Metrics)
**Output:** Current State Audit Report with maturity scores.

### Step 2: Tool Stack Assessment
**Action:** Evaluate the existing tool stack and identify gaps.
- Audit tools across categories: Design (Figma/Sketch), Prototyping, Handoff, Testing, Documentation, Collaboration
- Identify tool redundancy and orphaned tools
- Map tool integration gaps (e.g., Figma → Jira sync, Storybook → Figma links)
- Recommend additions, replacements, and deprecations
**Output:** Tool Stack Map with gap analysis and recommended changes.

### Step 3: Workflow Definition
**Action:** Design the standardized workflows for the team.
- Define the Design Lifecycle stages: Discovery, Definition, Design, Validation, Delivery
- Document entry and exit criteria for each stage
- Create RACI matrix (Responsible, Accountable, Consulted, Informed) per workflow stage
- Define file organization conventions (Figma file naming, page structure, branching)
- Draft the Design-Engineering handoff protocol
**Output:** Workflow Playbook with RACI matrix and handoff protocol.

### Step 4: Governance Model
**Action:** Establish decision-making and quality governance for design.
- Define who owns the design system and component approvals
- Set up design review cadences (critique, QA, stakeholder reviews)
- Create escalation paths for design decisions
- Document contribution model: who can add to the design system, how PRs/proposals work
- Set brand and accessibility compliance checkpoints
**Output:** Design Governance Model document with review cadences and ownership map.

### Step 5: Scaling Strategy
**Action:** Plan for how DesignOps scales with team and company growth.
- Define the DesignOps role evolution (coordinator → manager → director)
- Identify the hiring triggers for DesignOps headcount
- Create an onboarding playbook for new designers joining the team
- Plan documentation strategy: where things live, who keeps them current
- Design the knowledge management system (wikis, Notion, Confluence)
**Output:** DesignOps Scaling Roadmap with hiring triggers and onboarding playbook.

### Step 6: Metrics for Design Operations
**Action:** Define how design operations success will be measured.
- Design Efficiency: time from kickoff to design-ready handoff
- Design Quality: defect rate, rework cycles, accessibility violations
- Design Impact: feature adoption, NPS correlation with design involvement
- Team Health: designer satisfaction, context-switching frequency
- System Health: component adoption rate, design system coverage
- Set baseline metrics and 90-day targets
**Output:** DesignOps Metrics Dashboard spec with baseline measurements and targets.

---

## Output

A complete DesignOps Setup Package containing:
1. Current State Audit Report
2. Tool Stack Assessment
3. Workflow Playbook
4. Design Governance Model
5. DesignOps Scaling Roadmap
6. Metrics Dashboard Specification

---

## Quality Criteria

- [ ] Maturity scores are evidence-based, not assumed
- [ ] Tool stack assessment includes cost analysis and integration feasibility
- [ ] RACI matrix covers all critical workflow touchpoints
- [ ] Governance model is lightweight enough to be adopted — not bureaucratic
- [ ] Scaling roadmap includes specific triggers, not just aspirational milestones
- [ ] Metrics are measurable with current tooling; no vanity metrics
- [ ] Onboarding playbook can be followed by a new designer without help

---

*Task Version: 1.0 — designops-setup*
