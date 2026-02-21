# Communication Protocols

> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Purpose:** Define how agents and departments communicate with each other
> **Referenced By:** org-request-routing.yaml, escalation-workflow.yaml, org-agent-quality-gate.md L9

---

## 1. Overview

Communication between agents and departments follows structured protocols. No ad-hoc routing. Every interaction has a defined format, channel, and expected outcome.

### Communication Types

| Type | Direction | Example |
|------|-----------|---------|
| **Request** | Dept A → Dept B | "Tech needs pricing from Sales" |
| **Response** | Dept B → Dept A | "Sales provides pricing document" |
| **Escalation** | Agent → Director → Master → User | "Unresolved conflict" |
| **Report** | Agent/Director → Master | "Weekly scorecard" |
| **Handoff** | Agent A → Agent B | "PM hands story to Dev" |
| **Broadcast** | Master → All departments | "Quarterly Rocks updated" |

---

## 2. Request Protocol

Every cross-department request follows this format:

```yaml
request:
  id: "REQ-{timestamp}"
  type: "request"

  from:
    department: "Requesting department ID"
    agent: "Requesting agent ID"

  to:
    department: "Target department ID"
    agent: "Target agent ID (optional — director or master routes)"

  subject: "Clear, concise description of what is needed"

  context:
    background: "Why this request exists"
    dependencies: "What the requester is working on"
    urgency: "low | medium | high | critical"

  expected_output:
    format: "Document type or deliverable"
    detail_level: "Summary | Detailed | Comprehensive"

  deadline: "YYYY-MM-DD or 'no deadline'"

  status: "pending | in_progress | completed | blocked | cancelled"
```

### Request Routing Rules

```yaml
routing_rules:
  rule_1:
    name: "Single department match"
    condition: "Request keywords match exactly one department"
    action: "Route directly to that department"
    example: "User asks 'create a budget' → finance"

  rule_2:
    name: "Multi-department match"
    condition: "Request keywords match multiple departments"
    action: |
      1. Identify primary department (strongest keyword match)
      2. Route to primary department
      3. Notify secondary department(s) as collaborators
    example: "'Hiring budget for engineers' → people (primary) + finance (collaborator) + tech (input)"

  rule_3:
    name: "No match"
    condition: "Request doesn't match any department routing patterns"
    action: "Ask user for clarification"
    example: "'Organize team event' → unclear → ask user"

  rule_4:
    name: "Department with director"
    condition: "Target department has a director agent"
    action: "Route to director, director delegates to specialist"

  rule_5:
    name: "Department without director"
    condition: "Target department has no director"
    action: "@org-master routes directly to the best specialist"
```

---

## 3. Response Protocol

Every response follows this format:

```yaml
response:
  request_id: "REQ-{original-id}"
  type: "response"

  from:
    department: "Responding department ID"
    agent: "Responding agent ID"

  to:
    department: "Original requester department ID"
    agent: "Original requester agent ID"

  deliverable:
    format: "Document type or output format"
    content: "The actual response or reference to it"
    quality_checked: true  # Director or agent validated output

  status: "complete | partial | unable_to_fulfill"
  notes: "Additional context about the response"
```

---

## 4. Escalation Protocol

Escalation occurs when an issue cannot be resolved at the current level.

### Escalation Triggers

```yaml
escalation_triggers:
  - trigger: "Cross-department conflict"
    description: "Two departments disagree on ownership or approach"
    escalate_to: "@org-master"
    example: "Sales and Finance disagree on pricing authority"

  - trigger: "Blocked request"
    description: "A request cannot be fulfilled due to dependency on another department"
    escalate_to: "@org-master"
    example: "Tech can't deploy because Finance hasn't approved budget"

  - trigger: "Quality concern"
    description: "Output from another department doesn't meet standards"
    escalate_to: "Director (if exists) → @org-master"
    example: "QA finds that delivered feature doesn't match requirements"

  - trigger: "Unresponsive department"
    description: "A department hasn't responded within the expected timeframe"
    escalate_to: "@org-master"
    timeframes:
      critical: "4 hours"
      high: "24 hours"
      medium: "48 hours"
      low: "1 week"

  - trigger: "Scope ambiguity"
    description: "Unclear which department owns a process or decision"
    escalate_to: "@org-master"
    resolution: "Update department-definitions.md to clarify"
```

### Escalation Format

```yaml
escalation:
  id: "ESC-{timestamp}"
  type: "escalation"

  raised_by:
    department: "Department ID"
    agent: "Agent ID"

  against:
    department: "Other department ID (if applicable)"
    agent: "Other agent ID (if applicable)"

  issue:
    description: "Clear description of the problem"
    root_cause: "What is actually causing this"
    attempts: "What has already been tried"

  impact:
    severity: "low | medium | high | critical"
    affected: "What is blocked or degraded"
    deadline: "When this becomes critical"

  resolution_options:
    - option: "Option A"
      pros: "Benefits"
      cons: "Drawbacks"
    - option: "Option B"
      pros: "Benefits"
      cons: "Drawbacks"

  decision:
    chosen: "Which option was selected"
    decided_by: "Who decided"
    rationale: "Why this option"
    action_items: "What happens next"

  status: "raised | investigating | resolved | escalated_to_user"
```

---

## 5. Handoff Protocol

Handoffs occur when work passes from one agent to another.

```yaml
handoff:
  id: "HND-{timestamp}"
  type: "handoff"

  from:
    agent: "Sending agent ID"
    department: "Sending department ID"

  to:
    agent: "Receiving agent ID"
    department: "Receiving department ID"

  artifact:
    description: "What is being handed off"
    files: ["List of files or documents"]
    context: "What the receiving agent needs to know"

  expectations:
    next_action: "What the receiving agent should do"
    quality_criteria: "How to know the handoff content is good"
    deadline: "When the next step is expected"

  acceptance:
    accepted: true  # Receiving agent confirms
    notes: "Any concerns or clarifications"
```

### Common Handoff Patterns

```yaml
handoff_patterns:
  strategy_to_tech:
    from: "@pm or @po"
    to: "@sm"
    artifact: "Approved PRD with acceptance criteria"
    triggers: "PRD is finalized and approved"
    next: "@sm fragments into stories"

  tech_to_qa:
    from: "@dev"
    to: "@qa"
    artifact: "Implemented code with updated story checkboxes"
    triggers: "Dev marks story tasks as complete"
    next: "@qa validates against acceptance criteria"

  qa_to_devops:
    from: "@qa"
    to: "@devops"
    artifact: "Validated code, all tests passing"
    triggers: "@qa approves the story"
    next: "@devops runs quality gate and pushes"

  sales_to_finance:
    from: "@sales-strategist"
    to: "@finance-analyst"
    artifact: "Deal closed, revenue data"
    triggers: "New client signed"
    next: "@finance-analyst records revenue, updates forecast"

  people_to_tech:
    from: "@recruiter"
    to: "@architect"
    artifact: "Candidate profile for technical assessment"
    triggers: "Candidate passes initial screening"
    next: "@architect reviews technical skills"
```

---

## 6. Reporting Protocol

### Report Types

```yaml
report_types:
  department_standup:
    frequency: "weekly"
    format: "L10 format (scorecard + rocks + issues)"
    generated_by: "Director or @org-master"
    audience: "@org-master → user"

  organization_health:
    frequency: "weekly"
    format: "Cross-department health scores"
    generated_by: "@org-master"
    audience: "user"

  quarterly_review:
    frequency: "quarterly"
    format: "Rocks completion + new Rocks + KPI trends"
    generated_by: "@org-master (aggregates from all departments)"
    audience: "user"

  escalation_summary:
    frequency: "on-demand"
    format: "Open escalations with status and impact"
    generated_by: "@org-master"
    audience: "user"
```

---

## 7. Communication Rules

### General Rules

1. **Structured over informal** — All cross-department communication uses defined formats
2. **Single point of contact** — Cross-department requests go through @org-master (not agent-to-agent across departments)
3. **Context is mandatory** — No request without background and expected output
4. **Acknowledge receipt** — Receiving agent/department confirms request within:
   - Critical: 1 hour
   - High: 4 hours
   - Medium: 24 hours
   - Low: 48 hours
5. **Close the loop** — Every request gets a response, even if "unable to fulfill"

### Within Department (Intra-Department)

```yaml
intra_department:
  with_director:
    flow: "Agent → Director → Agent"
    rule: "Director coordinates, but agents can communicate directly for execution"
  without_director:
    flow: "Agent → Agent (peer-to-peer)"
    rule: "Agents coordinate directly. @org-master provides context if needed."
```

### Between Departments (Inter-Department)

```yaml
inter_department:
  flow: "@org-master mediates all cross-department communication"
  exceptions:
    - "Established handoff patterns (e.g., dev → qa) can be direct"
    - "Same-person agents in different departments can communicate directly"
  rule: "If in doubt, route through @org-master"
```

---

## 8. Communication Anti-Patterns

```yaml
anti_patterns:
  - name: "Bypass routing"
    description: "Agent sends request directly to another department's agent without @org-master"
    why_bad: "Breaks audit trail, may conflict with priorities"
    exception: "Established handoff patterns"

  - name: "Vague request"
    description: "Request without expected output, context, or deadline"
    why_bad: "Receiver can't prioritize or deliver correctly"
    fix: "Use the request protocol format"

  - name: "Silent failure"
    description: "Department receives request but never responds"
    why_bad: "Requester is blocked without knowing why"
    fix: "Mandatory acknowledgement within timeframe"

  - name: "Over-escalation"
    description: "Escalating minor issues that could be resolved at agent level"
    why_bad: "Creates bottleneck at @org-master"
    fix: "Only escalate per defined triggers"

  - name: "Under-escalation"
    description: "Sitting on blocked issues instead of escalating"
    why_bad: "Issues compound and become critical"
    fix: "Follow escalation timeframes strictly"
```

---

*Communication Protocols v1.0.0 — Ignite OS*
*Structured | Traceable | Escalation-Ready*
