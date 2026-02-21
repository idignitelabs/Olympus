# Task: Client Negotiation

**Task ID:** client-negotiation
**Version:** 1.0
**Purpose:** Navigate a client negotiation from discovery through signed contract
**Specialist:** @chris-do
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `client_name` | string | Yes | Client or company name | "Acme Corp" |
| `project_type` | string | Yes | Type of design project | "Brand identity redesign" |
| `client_stated_budget` | string | No | Budget the client has shared | "$5,000" |
| `project_context` | string | No | Background on why the project is happening | "Launching in new market next quarter" |
| `relationship_stage` | enum | No | How well you know this client | new, warm-lead, existing, referral |
| `negotiation_pressure` | enum | No | How much pressure exists to close | low, medium, high |
| `your_target_price` | number | No | Your ideal price for this project | 12000 |

---

## Steps

### Step 1: Client Discovery
**Action:** Deeply understand the client's situation before discussing price or deliverables.
- Ask: What is prompting this project NOW? (urgency driver)
- Ask: What does success look like 6 months after delivery?
- Ask: Who else is involved in this decision? (identify decision-makers)
- Ask: What happens if this project doesn't get done? (stakes)
- Ask: Have you worked with a designer before? What was that experience?
- Document answers; look for budget signals, timeline pressure, and risk tolerance
**Output:** Client Discovery Summary — situation, urgency, success criteria, decision-makers, stakes.

### Step 2: Scope Definition
**Action:** Collaboratively define the project scope before proposing anything.
- List all deliverables the client expects
- Identify deliverables the client didn't mention but will need (scope expansion opportunities)
- Clarify: What is OUT of scope?
- Define revision rounds, approval process, and content responsibility
- Flag scope risks: vague briefs, multiple stakeholders, undefined timelines
**Output:** Scope Definition document with included deliverables, exclusions, and risk flags.

### Step 3: Value Articulation
**Action:** Frame the project in terms of business value before presenting price.
- Translate each deliverable into a business outcome
- Quantify the cost of inaction or poor execution
- Reference a relevant case study or comparable result
- Present the "before / after" transformation narrative
- Use the client's own language from the discovery call
**Output:** Value Articulation script — a narrative connecting design to business results.

### Step 4: Pricing Presentation
**Action:** Present pricing in a way that anchors, frames, and justifies investment.
- Present the highest-tier option first (anchor)
- Show 3 options: Premium → Core → Entry
- For each option: lead with outcome, then inclusions, then investment
- State price confidently, then pause (do not fill the silence)
- Do not apologize for price or volunteer discounts
- If asked "can you do better?": respond with "What does better mean to you?"
**Output:** Pricing Presentation structure delivered to client with documented response.

### Step 5: Objection Handling
**Action:** Address pricing objections without caving on value.
```
Objection: "That's more than we budgeted"
Response: "I hear you — what were you expecting to invest? Let me see if we can adjust scope to match."

Objection: "Another designer quoted half the price"
Response: "That's worth understanding — what's included in their quote? Different deliverables, different process."

Objection: "Can we start small and expand later?"
Response: "Absolutely — that's actually the Entry package. Let me show you what that looks like."

Objection: "We need more time to decide"
Response: "Of course. I have [date] held for you — shall we confirm by then?"
```
- Never discount without removing scope
- Always trade, never give
**Output:** Objection Handling log — what was raised, how it was addressed, outcome.

### Step 6: Contract Finalization
**Action:** Convert verbal agreement to signed contract.
- Send proposal/contract within 24 hours of verbal yes
- Contract must include: scope of work, payment schedule, revision policy, IP transfer terms, kill fee
- Request 30-50% upfront deposit before any work begins
- Confirm project start date and first milestone
- Send a welcome email once signed and deposit received
**Output:** Signed contract on file, deposit received, project kickoff confirmed.

---

## Output

A complete Client Negotiation Record containing:
1. Client Discovery Summary
2. Scope Definition Document
3. Value Articulation Script
4. Pricing Presentation Record
5. Objection Handling Log
6. Signed Contract

---

## Quality Criteria

- [ ] Discovery completed before any pricing discussed
- [ ] Scope defined collaboratively — client has confirmed what is included
- [ ] Value framed in client's business terms, not designer deliverables
- [ ] Pricing presented in three tiers with an anchor
- [ ] Price stated once, confidently, without apology
- [ ] All objections addressed with trade-offs, not discounts
- [ ] Contract sent within 24 hours of verbal agreement
- [ ] Deposit collected before work begins

---

*Task Version: 1.0 — client-negotiation*
