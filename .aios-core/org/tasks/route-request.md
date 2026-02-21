# Task: Route Request

> **Task ID:** TASK-ORG-001
> **Version:** 1.0.0
> **Created:** 2026-02-19
> **Owner Agent:** @org-master
> **Department:** org (cross-department)
> **Elicit:** true
> **Estimated Duration:** < 1 minute per request

---

## Purpose

Route an incoming user request to the correct department and agent. This is the primary routing task that @org-master executes for every request that enters the organizational system.

---

## Prerequisites

- [ ] `org/data/department-definitions.md` exists and is current
- [ ] `org/org-config.yaml` loaded with routing configuration
- [ ] At least one department has active agents

---

## Inputs

| Input | Source | Required | Description |
|-------|--------|----------|-------------|
| user_request | User message | Yes | The incoming request text |
| department_definitions | org/data/department-definitions.md | Yes | Department routing patterns |
| routing_config | org/org-config.yaml | Yes | Confidence threshold, fallback strategy |

---

## Steps

### Step 1: Parse Request

**Action:** Extract keywords and intent from the user request
**Agent:** @org-master

```
1. Tokenize the request into keywords
2. Identify the primary intent (what the user wants to accomplish)
3. Extract any explicit department/agent mentions (@dev, "sales team", etc.)
4. Note urgency indicators (ASAP, urgent, blocking, etc.)
```

**Validation:** At least 1 keyword or intent identified

---

### Step 2: Match Department

**Action:** Compare extracted keywords/intents against department routing patterns
**Agent:** @org-master

```
For each department in department-definitions.md:
  1. Count keyword matches against department.routing_patterns.keywords
  2. Score intent matches against department.routing_patterns.intents
  3. Calculate confidence = (keyword_matches + intent_matches * 2) / total_patterns

Result:
  - matched_departments: [{dept_id, confidence, matched_keywords, matched_intents}]
  - Sort by confidence descending
```

**Validation:** Matching algorithm produces a ranked list (even if empty)

---

### Step 3: Handle Match Result

**Action:** Determine routing action based on match results
**Agent:** @org-master

```
IF no matches (confidence < threshold for all):
  → Ask user for clarification
  → Provide department list for manual selection

IF single match (one dept above threshold):
  → Proceed to Step 4 with matched department

IF multiple matches (2+ depts above threshold):
  → Route to highest confidence department (primary)
  → Notify secondary department(s) for awareness
  → If confidence difference < 0.1, ask user to choose
```

**Elicit:** "I found multiple matching departments. Which should handle this?"
**Options:**
1. {Primary department} (highest confidence)
2. {Secondary department}
3. Both departments (cross-department request)
4. Let me clarify my request
**Default:** Option 1

**Validation:** Exactly one routing decision made

---

### Step 4: Check Director

**Action:** Determine if request goes through a department director or directly to specialist
**Agent:** @org-master

```
Load department from department-definitions.md:

IF department.director is not null AND director.required == true:
  → Route to @{dept}-director
  → Director handles internal routing

IF department.director is null:
  → Route directly to best specialist (Step 5)
```

**Validation:** Routing path determined (via director or direct)

---

### Step 5: Select Specialist

**Action:** If routing directly (no director), select the best specialist agent
**Agent:** @org-master

```
IF routing via director:
  → Skip this step (director handles specialist selection)

IF routing directly:
  1. Load department.agents (existing + squad + new)
  2. Filter to active agents only
  3. Match request keywords against agent roles
  4. Select best-fit agent
  5. If no clear fit, use department.routing.fallback_agent
```

**Validation:** One specialist agent selected

---

### Step 6: Format Request

**Action:** Package the request with routing context for the target agent
**Agent:** @org-master

```yaml
routed_request:
  original: "{user_request}"
  routed_to:
    department: "{dept_id}"
    agent: "@{agent_id}"
    via_director: true | false
  context:
    matched_keywords: [...]
    confidence: 0.XX
    urgency: normal | high
  instructions: "Execute within your domain. Escalate if outside scope."
```

**Validation:** Request package has all required fields

---

### Step 7: Deliver to Agent

**Action:** Hand off the formatted request to the target agent
**Agent:** @org-master

```
1. Activate target agent context
2. Deliver routed_request
3. Monitor for completion or escalation
4. Report result back to user when done
```

**Validation:** Agent acknowledges receipt and begins work

---

## Outputs

| Output | Format | Location | Description |
|--------|--------|----------|-------------|
| routing_decision | YAML object | In-memory | Department + agent selection |
| routed_request | Structured message | Delivered to agent | Packaged request with context |

---

## Error Handling

| Error Condition | Action | Escalate To |
|----------------|--------|-------------|
| No department match | Ask user for clarification with department list | User |
| Target agent inactive | Try fallback agent in same department | @org-master retries |
| Agent returns "out of scope" | Re-route to next best department | @org-master re-routes |
| 3 consecutive routing failures | HALT and report to user with diagnostics | User |

---

## Completion Criteria

- [ ] Request successfully parsed with keywords/intents
- [ ] Department matched with confidence above threshold
- [ ] Agent selected (via director or direct routing)
- [ ] Request delivered with full context
- [ ] No blocking errors

---

## Rollback

**Rollback Steps:**
1. Return unrouted request to user with explanation
2. Provide manual department/agent selection option

**Rollback Trigger:** Confidence below threshold for all departments after 2 clarification attempts

---

## Related

- **Depends On:** None (entry point task)
- **Blocks:** All department-specific tasks
- **Used By Agents:** @org-master
- **Checklist:** None
- **Template:** None
- **Workflow:** org/workflows/org-request-routing.yaml

---

*Task: Route Request v1.0.0 — Ignite OS Organization*
