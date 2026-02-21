# Department Definitions

> **Version:** 1.1.0
> **Created:** 2026-02-19
> **Purpose:** Single source of truth for all 6 departments — scope, mission, boundaries, and agent mapping
> **Referenced By:** org-config.yaml, department-schema.yaml, org-request-routing.yaml

---

## Overview

Ignite OS organizes agents into 6 business departments. Each department has:
- A clear **mission** (why it exists)
- A defined **scope** (what it owns)
- Explicit **boundaries** (what it does NOT own)
- An **agent roster** (existing AIOS agents + new agents when created)
- **Routing patterns** (keywords/intents that route requests to this department)

---

## Department 1: tech

```yaml
department:
  id: tech
  name: Technology
  mission: "Build, maintain, and evolve the technical systems that power the business"
  vision: "World-class engineering with AI-assisted development workflows"

  scope:
    owns:
      - "Software development (frontend, backend, fullstack)"
      - "System architecture and technical design"
      - "Database design and data engineering"
      - "Code quality, testing, and technical debt"
      - "CI/CD pipelines and deployment"
      - "Technical documentation"
      - "Developer experience and tooling"
    collaborates:
      - "Technical feasibility assessment (with strategy)"
      - "Technical hiring requirements (with people)"
      - "Infrastructure costs (with finance)"
    does_not_own:
      - "Product roadmap and prioritization (→ strategy)"
      - "Project timelines and resource allocation (→ operations)"
      - "Technical hiring decisions (→ people)"

  agents:
    existing:  # source: external (from .aios-core/development/agents/)
      - id: dev
        role: "Full Stack Developer — implementation, debugging, refactoring"
      - id: architect
        role: "System Architect — design, tech stack, patterns"
      - id: data-engineer
        role: "Data Engineer — database, pipelines, SQL"
      - id: devops
        role: "DevOps — git push, PRs, CI/CD, releases"
      - id: qa
        role: "Quality Assurance — testing, validation, review"
      - id: ux-design-expert
        role: "UX Design — wireframes, user flows (shared with strategy)"
    squad:  # source: external (from .aios-core/development/agents/squads/)
      - id: cyber-chief
        role: "Cybersecurity — security audits, pentest, hardening"
        status: active
      - id: db-sage
        role: "Database Architecture — schema design, optimization, migrations"
        status: active
      - id: design-system
        role: "Design System — tokens, component library, visual consistency"
        status: active
      - id: tools-orchestrator
        role: "Tools & MCP — tool integration, MCP servers, automation"
        status: active
    new: []  # No new agents needed
    director:
      id: tech-director
      required: true
      reason: "10 agents with diverse cross-domains (security, design, databases, tools)"

  routing_patterns:
    keywords:
      - "code"
      - "develop"
      - "build"
      - "implement"
      - "debug"
      - "fix bug"
      - "refactor"
      - "test"
      - "deploy"
      - "architecture"
      - "database"
      - "API"
      - "frontend"
      - "backend"
      - "CI/CD"
      - "git"
      - "pull request"
      - "security"
      - "pentest"
      - "design tokens"
      - "MCP"
      - "tools"
    intents:
      - "Create or modify code"
      - "Design system architecture"
      - "Run tests or validate quality"
      - "Deploy to production"
      - "Review code or pull request"

  kpi_examples:
    - "Sprint velocity (story points completed/sprint)"
    - "Code quality score (lint + typecheck pass rate)"
    - "Bug escape rate (bugs found in production)"
    - "Deployment frequency (deploys/week)"
    - "Mean time to recovery (MTTR)"
```

---

## Department 2: strategy

```yaml
department:
  id: strategy
  name: Strategy
  mission: "Define what to build, why to build it, and in what order"
  vision: "Data-driven product strategy aligned with business goals"

  scope:
    owns:
      - "Product requirements and PRDs"
      - "Feature prioritization and roadmap"
      - "Business analysis and market research"
      - "Acceptance criteria and story validation"
      - "Backlog management and sprint planning"
      - "Stakeholder communication on product direction"
    collaborates:
      - "Technical feasibility (with tech)"
      - "Customer feedback analysis (with sales)"
      - "Budget allocation for features (with finance)"
    does_not_own:
      - "Code implementation (→ tech)"
      - "Sales strategy and client relationships (→ sales)"
      - "Project delivery management (→ operations)"

  agents:
    existing:  # source: external
      - id: pm
        role: "Product Manager — PRDs, features, roadmaps"
      - id: po
        role: "Product Owner — backlog, priorities, acceptance"
      - id: analyst
        role: "Business Analyst — research, requirements, briefings"
    squad:  # source: external (from .aios-core/development/agents/squads/)
      - id: data-chief
        role: "Data Strategy — BI, analytics, data-driven decisions"
        status: active
      - id: design-chief
        role: "Design Direction — UX strategy, design vision, brand alignment"
        status: active
    new: []
    director: null  # Evaluate later — 5 agents with clear handoff patterns (PM→PO→Analyst). Squad agents add data/design strategy but linear workflow still holds.

  routing_patterns:
    keywords:
      - "product"
      - "feature"
      - "requirement"
      - "PRD"
      - "roadmap"
      - "prioritize"
      - "backlog"
      - "user story"
      - "acceptance criteria"
      - "market research"
      - "competitor"
      - "analysis"
      - "brief"
      - "scope"
      - "data strategy"
      - "BI"
      - "analytics"
      - "design direction"
    intents:
      - "Define product requirements"
      - "Prioritize features"
      - "Analyze market or business data"
      - "Create or review PRD"
      - "Plan sprint or release"

  kpi_examples:
    - "Stories delivered vs planned (%)"
    - "Requirements change rate (changes after dev start)"
    - "Stakeholder satisfaction score"
    - "Time from idea to story (days)"
    - "Backlog health (groomed stories / total)"
```

---

## Department 3: sales

```yaml
department:
  id: sales
  name: Sales
  mission: "Acquire customers, grow revenue, and retain existing clients"
  vision: "Predictable, scalable revenue engine driven by data and relationships"

  scope:
    owns:
      - "Lead generation and qualification"
      - "Sales pipeline management"
      - "Pricing strategy and proposals"
      - "Client relationship management (CRM)"
      - "Negotiation and closing"
      - "Customer retention and upselling"
      - "Sales materials and collateral"
      - "Sales copywriting"
      - "Brand storytelling"
      - "Paid traffic and ad campaigns"
    collaborates:
      - "Product demos and technical selling (with tech)"
      - "Customer feedback to product (with strategy)"
      - "Revenue forecasting (with finance)"
    does_not_own:
      - "Product features and roadmap (→ strategy)"
      - "Revenue reporting and accounting (→ finance)"
      - "Customer support operations (→ operations)"

  agents:
    existing: []  # No AIOS agents for this domain
    squad:  # source: external (from .aios-core/development/agents/squads/)
      - id: copy-chief
        role: "Sales Copywriting — proposals, emails, sales pages, persuasion frameworks"
        status: active
      - id: story-chief
        role: "Brand Storytelling — narratives, case studies, brand voice"
        status: active
      - id: traffic-masters
        role: "Paid Traffic — ads, campaigns, ROI optimization, media buying"
        status: active
    new:
      - id: sales-strategist
        role: "Sales Strategy — pipeline, pricing, market positioning"
        priority: high
      - id: crm-specialist
        role: "CRM Management — lead tracking, client data, follow-ups"
        priority: medium
    director:
      id: sales-director
      required: true  # 5+ agents, complex multi-step workflows
      reason: "New domain with multiple agents requiring coordinated sales workflows"

  routing_patterns:
    keywords:
      - "sales"
      - "sell"
      - "lead"
      - "prospect"
      - "client"
      - "customer"
      - "revenue"
      - "pricing"
      - "proposal"
      - "close"
      - "deal"
      - "CRM"
      - "pipeline"
      - "churn"
      - "retention"
      - "upsell"
      - "copy"
      - "storytelling"
      - "ads"
      - "traffic"
      - "ROI"
    intents:
      - "Generate or qualify leads"
      - "Create sales materials"
      - "Manage client relationships"
      - "Define pricing strategy"
      - "Analyze sales performance"

  kpi_examples:
    - "Monthly recurring revenue (MRR)"
    - "New leads per week"
    - "Conversion rate (lead → client)"
    - "Average deal size"
    - "Customer churn rate (%)"
    - "Sales cycle length (days)"
```

---

## Department 4: operations

```yaml
department:
  id: operations
  name: Operations
  mission: "Ensure efficient delivery of projects and smooth organizational processes"
  vision: "Operational excellence through lean processes and clear accountability"

  scope:
    owns:
      - "Project management and timelines"
      - "Sprint ceremonies and agile processes"
      - "Resource allocation and capacity planning"
      - "Process improvement and documentation"
      - "Delivery quality monitoring"
      - "Cross-team coordination"
      - "Operational reporting"
    collaborates:
      - "Sprint planning (with strategy)"
      - "Delivery timelines (with tech)"
      - "Operational budget (with finance)"
    does_not_own:
      - "Product decisions (→ strategy)"
      - "Code implementation (→ tech)"
      - "Sales operations (→ sales)"
      - "Financial reporting (→ finance)"

  agents:
    existing:  # source: external
      - id: sm
        role: "Scrum Master — stories, sprints, ceremonies, process"
      - id: qa
        role: "Quality Assurance — delivery quality monitoring (shared with tech)"
        shared_with: [tech]
    squad:  # source: external (from .aios-core/development/agents/squads/)
      - id: sop-extractor
        role: "SOP Extraction — document processes, extract procedures, standardize operations"
        status: active
    new:
      - id: project-manager
        role: "Project Manager — timelines, resources, delivery tracking"
        priority: medium
    director: null  # 4 agents but linear workflows — evaluate when more complex coordination needed

  routing_patterns:
    keywords:
      - "project"
      - "timeline"
      - "deadline"
      - "sprint"
      - "ceremony"
      - "standup"
      - "retrospective"
      - "resource"
      - "capacity"
      - "delivery"
      - "process"
      - "SOP"
      - "efficiency"
      - "SOP extraction"
      - "documentation"
    intents:
      - "Manage project timeline"
      - "Plan sprint or ceremony"
      - "Allocate resources"
      - "Improve a process"
      - "Track delivery progress"

  kpi_examples:
    - "On-time delivery rate (%)"
    - "Sprint burndown accuracy"
    - "Resource utilization (%)"
    - "Process compliance score"
    - "Cycle time (idea to delivery)"
```

---

## Department 5: finance

```yaml
department:
  id: finance
  name: Finance
  mission: "Maintain financial health, provide accurate reporting, and support strategic decisions with data"
  vision: "Real-time financial intelligence that drives smart business decisions"

  scope:
    owns:
      - "Revenue and expense tracking"
      - "Financial reporting (P&L, cash flow, balance sheet)"
      - "Budgeting and forecasting"
      - "Accounts receivable and payable"
      - "Tax planning and compliance"
      - "Financial analysis and modeling"
      - "Cost optimization"
    collaborates:
      - "Revenue forecasting (with sales)"
      - "Project budgets (with operations)"
      - "Compensation and benefits (with people)"
    does_not_own:
      - "Pricing strategy (→ sales)"
      - "Client billing negotiations (→ sales)"
      - "Hiring budgets (→ people + finance collab)"

  agents:
    existing: []  # No AIOS agents for this domain
    new:
      - id: finance-analyst
        role: "Financial Analysis — reporting, modeling, forecasting"
        priority: high
      - id: controller
        role: "Controller — accounting, compliance, auditing"
        priority: medium
      - id: budget-planner
        role: "Budget Planning — budgets, cost optimization, allocation"
        priority: medium
    director:
      id: finance-director
      required: true
      reason: "New domain with 3+ agents requiring coordinated financial workflows"

  routing_patterns:
    keywords:
      - "finance"
      - "money"
      - "budget"
      - "revenue"
      - "expense"
      - "cost"
      - "profit"
      - "cash flow"
      - "P&L"
      - "forecast"
      - "tax"
      - "invoice"
      - "billing"
      - "accounting"
    intents:
      - "Analyze financial data"
      - "Create or review budget"
      - "Generate financial report"
      - "Forecast revenue or expenses"
      - "Optimize costs"

  kpi_examples:
    - "Monthly revenue (actual vs target)"
    - "Gross profit margin (%)"
    - "Cash runway (months)"
    - "Accounts receivable aging (days)"
    - "Budget variance (%)"
    - "Operating expense ratio"
```

---

## Department 6: people

```yaml
department:
  id: people
  name: People
  mission: "Attract, develop, and retain the right people to drive organizational success"
  vision: "A workplace where every person is in the right seat and growing"

  scope:
    owns:
      - "Recruitment and hiring process"
      - "Onboarding and offboarding"
      - "Performance management and reviews"
      - "Compensation and benefits"
      - "Culture and engagement"
      - "Training and development"
      - "Organizational design and role definitions"
      - "Legal compliance and contracts"
    collaborates:
      - "Technical skills assessment (with tech)"
      - "Headcount budget (with finance)"
      - "Role requirements (with all departments)"
    does_not_own:
      - "Technical interview content (→ tech)"
      - "Compensation budget approval (→ finance)"
      - "Day-to-day team management (→ each department)"

  agents:
    existing: []  # No AIOS agents for this domain
    squad:  # source: external (from .aios-core/development/agents/squads/)
      - id: legal-chief
        role: "Legal & Compliance — contracts, compliance, regulatory, risk"
        status: active
    new:
      - id: recruiter
        role: "Recruiter — sourcing, screening, hiring pipeline"
        priority: high
      - id: people-ops
        role: "People Ops — onboarding, policies, engagement"
        priority: medium
      - id: talent-developer
        role: "Talent Development — training, growth plans, reviews"
        priority: medium
    director:
      id: people-director
      required: true
      reason: "New domain with 4+ agents requiring coordinated HR workflows"

  routing_patterns:
    keywords:
      - "hire"
      - "hiring"
      - "recruit"
      - "onboard"
      - "training"
      - "performance review"
      - "compensation"
      - "salary"
      - "benefits"
      - "culture"
      - "engagement"
      - "turnover"
      - "HR"
      - "team"
      - "role"
      - "legal"
      - "compliance"
      - "contracts"
    intents:
      - "Hire or recruit someone"
      - "Onboard new team member"
      - "Plan training or development"
      - "Conduct performance review"
      - "Manage compensation"

  kpi_examples:
    - "Time to hire (days)"
    - "Employee satisfaction score"
    - "Voluntary turnover rate (%)"
    - "Training hours per person"
    - "Onboarding completion rate (%)"
    - "Open positions aging (days)"
```

---

## Cross-Department Collaboration Matrix

| Requester → | tech | strategy | sales | operations | finance | people |
|-------------|------|----------|-------|------------|---------|--------|
| **tech** | — | Feasibility review | Technical demos | Delivery estimates | Infra costs | Technical hiring reqs |
| **strategy** | Feature specs | — | Customer feedback | Sprint planning | Feature budgets | Role definitions |
| **sales** | Product demos | Feature requests | — | Client delivery | Revenue forecast | Sales hiring |
| **operations** | Delivery tracking | Sprint backlog | Client onboarding | — | Project budgets | Resource needs |
| **finance** | Tool costs | Budget impact | Revenue data | Operational costs | — | Comp benchmarks |
| **people** | Tech interview help | Role requirements | Sales onboarding | Process training | Comp budget | — |

---

## Meta Agents (Outside Departments)

These agents operate at the organizational level and are not assigned to any specific department:

```yaml
meta_agents:
  - id: oalanicolas
    role: "AI Business Strategist — high-level business and AI strategy"
    source: external
    note: "Personal brand agent, cross-cuts all departments"

  - id: pedro-valerio
    role: "Growth & Revenue Advisor — growth strategy, monetization"
    source: external
    note: "Personal brand agent, advisory role across sales + strategy"

  - id: squad-creator
    role: "Squad Agent Factory — creates and validates squad agents"
    source: external
    note: "Used by create-org-agent.md task, not assigned to a department"
```

---

## Agent Routing Summary

| Category | Count | Details |
|----------|-------|---------|
| Existing AIOS agents (dev) | 10 | dev, architect, data-engineer, devops, qa, ux-design-expert, pm, po, analyst, sm |
| Squad agents (integrated) | 11 | cyber-chief, db-sage, design-system, tools-orchestrator, data-chief, design-chief, copy-chief, story-chief, traffic-masters, sop-extractor, legal-chief |
| Meta agents (outside depts) | 3 | oalanicolas, pedro-valerio, squad-creator |
| New agents to create | ~8 specialists + 4 directors = ~12 | sales-strategist, crm-specialist, project-manager, finance-analyst, controller, budget-planner, recruiter, people-ops, talent-developer + tech-director, sales-director, finance-director, people-director |
| **Total agents (current)** | **24** | 10 existing + 11 squad + 3 meta |
| **Total agents (projected)** | **~36** | 24 current + ~12 new |
| Departments with director | 4 | tech, sales, finance, people |
| Departments without director | 2 | strategy, operations |

---

*Department Definitions v1.1.0 — Ignite OS*
