# Task: Design Learning Outcomes

**Task ID:** design-learning-outcomes
**Version:** 1.0
**Purpose:** Design measurable learning outcomes for cohort-based courses using CBC principles, completion rate analysis, and engagement trigger engineering
**Specialist:** @wes-kao
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `course_name` | string | Yes | Name of the course or program | "Ignite Launch Accelerator — Cohort 3" |
| `target_learner` | string | Yes | Who the course is designed for | "Early-stage SaaS founders with < $10K MRR" |
| `course_format` | enum | Yes | Delivery modality | live-cohort, self-paced, hybrid, workshop |
| `duration` | string | Yes | Length of the course | "8 weeks", "3 days intensive", "6 months" |
| `learning_goal` | string | Yes | High-level outcome the course should achieve | "Participants can build and launch their first product sprint" |
| `existing_content` | string | No | Current content state | "Slides exist, no structured outcomes", "Starting from scratch" |
| `current_completion_rate` | number | No | Existing completion rate if this is an iteration | 0.45 (45%) |

---

## Steps

### Step 1: Learning Objective Definition
**Action:** Transform the high-level learning_goal into specific, measurable learning objectives using Bloom's Taxonomy action verbs. Each objective must be observable and assessable.
```
Bloom's Taxonomy Levels (from concrete to abstract):
  1. Remember    → recall, list, identify, name
  2. Understand  → explain, describe, summarize, classify
  3. Apply       → use, execute, implement, demonstrate
  4. Analyze     → differentiate, compare, examine, deconstruct
  5. Evaluate    → judge, assess, critique, justify
  6. Create      → design, build, formulate, develop

Learning Objective Formula:
"By the end of [module/course], learners will be able to [ACTION VERB] [SPECIFIC KNOWLEDGE/SKILL] [GIVEN CONDITION/CONTEXT]."

Example:
"By the end of Week 2, learners will be able to IDENTIFY their top 3 customer segments using the Jobs-to-be-Done framework applied to their own business."

Rules:
  - One action verb per objective
  - Each objective must be testable (can it be observed or assessed?)
  - Write 3–5 objectives per module, 1 capstone objective per course
  - Avoid vague verbs: understand, know, appreciate, learn
```
**Elicit:** Ask user to articulate 3–5 capabilities learners should have after completing the course. Transform these into formal objectives.
**Output:** Full learning objective set: 1 capstone + module-level objectives with Bloom level tagged for each.

### Step 2: Cohort-Based Course Design Principles
**Action:** Apply CBC (Cohort-Based Course) design principles to structure the course for maximum transformation and peer engagement.
```
CBC Core Principles (Wes Kao framework):

  1. Transformation, not information
     - Focus on what learners will DO differently, not what they will KNOW
     - Each session must have a "so now what?" takeaway

  2. Social learning as a feature
     - Peer breakouts: minimum 1 structured peer exercise per session
     - Accountability partners: assign cohort pairs or triads
     - Community-driven momentum: peer wins shared publicly each week

  3. Live interaction design
     - Avoid lecture-only formats: max 20 minutes of content, then interaction
     - Ask-the-room questions: 2–3 discussion prompts per session
     - Hot seat coaching: 1 volunteer per session for live problem-solving

  4. Structured milestones
     - Weekly deliverable: a concrete artifact learners create (not an assignment)
     - Showcase: end-of-cohort presentation or demo creates accountability
     - Progress visible: learners can see what they have built across weeks

  5. Specificity over generality
     - Teach ONE framework per module, not five
     - Use learners' actual businesses as case studies (not generic examples)
     - Cut content: if unsure, remove it. Overloading kills completion.
```
**Output:** CBC design checklist applied to this course with: principle, current design assessment, and improvement action for each.

### Step 3: Completion Rate Analysis
**Action:** Analyze current or projected completion rate barriers and identify the highest-impact intervention points.
```
Completion Rate Benchmark:
  Online self-paced MOOC:   2–15% typical
  Structured self-paced:    20–40% typical
  Live cohort (paid):       60–85% typical
  Well-designed CBC:        75–90% target

Completion Rate Killers (diagnose which apply):
  - Unclear value per session ("why am I doing this module?")
  - No accountability mechanism after week 1
  - Sessions are too long or too lecture-heavy
  - No quick win in the first 48 hours of the course
  - Onboarding is weak (learners don't connect with cohort before live sessions)
  - Assignment complexity spikes without scaffolding
  - No recognition system for completing milestones

For each killer identified:
  - Rate severity: High / Medium / Low
  - Proposed design fix
  - Estimated impact on completion rate
```
**Elicit:** If current_completion_rate is provided, ask user to walk through which sessions or weeks have highest dropout. Use that to prioritize which killers to address.
**Output:** Completion barrier analysis with prioritized fixes and projected impact.

### Step 4: Engagement Triggers
**Action:** Design specific engagement triggers at key dropout moments (hours 1, week 1, midpoint, final week).
```
Engagement Trigger Framework:

  Hour 1 — First impression:
    Trigger: Onboarding email with 3 questions to answer in community
    Goal: Get learner to introduce themselves before day 1 session
    Metric: Intro post rate in cohort community

  Day 1–3 — Quick win:
    Trigger: "First deliverable" — something they can complete in 30 minutes
    Goal: Create early momentum and proof of progress
    Metric: % who complete first deliverable

  Week 1 → Week 2 transition (highest dropout point):
    Trigger: Accountability partner check-in message prompt
    Goal: Activate peer relationship before learner disengages
    Metric: % who log in in week 2

  Midpoint (Week 4 of 8 / Month 3 of 6):
    Trigger: "Mid-course showcase" — share work in progress with cohort
    Goal: Create social commitment to complete
    Metric: % who share work-in-progress

  Final week:
    Trigger: Capstone project announcement 2 weeks early + peer pairs
    Goal: Build anticipation and accountability for final deliverable
    Metric: Capstone submission rate
```
**Output:** Engagement trigger calendar with: trigger, timing, format, responsible party, and success metric.

### Step 5: Outcome Measurement
**Action:** Define how learning outcomes will be measured during and after the course.
```
Measurement Dimensions:

  Learning Outcomes (are objectives being achieved?):
    - Pre/post assessment per module (knowledge check, not quiz)
    - Deliverable quality rubric (1–4 scale per criterion)
    - Self-reported confidence survey (before and after each module)

  Engagement Outcomes (are learners participating?):
    - Session attendance rate (live sessions)
    - Deliverable completion rate per week
    - Community activity: posts, replies, peer feedback given

  Transformation Outcomes (are learners changing behavior?):
    - 30-day post-course follow-up survey: "What have you implemented?"
    - Cohort success stories collected at week 4 and week 8
    - Business outcome tracking (where applicable): revenue, users, launch

  Satisfaction Outcomes:
    - NPS at end of course
    - Session-level feedback (1–5 + open comment after each live session)
    - Net Promoter for CBC: "Would you recommend this cohort to a peer?"

Measurement Cadence:
  During course:   Weekly engagement metrics + mid-course NPS
  End of course:   Final NPS + capstone submission rate + completion rate
  30 days post:    Follow-up survey on implementation
  90 days post:    Business outcome check-in (optional, for premium programs)
```
**Output:** Measurement framework with: outcome dimension, metric, collection method, timing, and benchmark target.

---

## Veto Conditions

- **VETO:** Learning objectives use vague verbs (understand, know, learn) → "Vague objectives cannot be measured. Replace with observable action verbs from Bloom's Taxonomy."
- **VETO:** Course has no live or synchronous component in a CBC format → "Cohort-Based Courses require peer interaction. A fully asynchronous course is not a CBC — consider relabeling or redesigning."
- **VETO:** No first-week deliverable defined → "Without an early win, completion rates collapse after week 1. Define a first deliverable learners can complete in under 60 minutes."

---

## Output Format

Learning Design Document with: objectives, CBC design assessment, completion analysis, engagement trigger calendar, and measurement framework.

---

## Quality Criteria

- [ ] Capstone learning objective defined at course level
- [ ] Module-level objectives written for all modules
- [ ] All objectives use Bloom's Taxonomy action verbs (no "understand" or "know")
- [ ] Each objective is testable and observable
- [ ] CBC design principles assessed and gaps identified
- [ ] Completion rate killers analyzed and prioritized
- [ ] Engagement trigger defined for at least 4 dropout moments
- [ ] Measurement framework covers all 4 outcome dimensions
- [ ] Pre/post measurement method defined for at least 1 outcome dimension
- [ ] 30-day post-course follow-up mechanism defined
- [ ] So What validation applied to top 3 design decisions (`checklists/so-what-validation.md`)

---

*Task Version: 1.0 — design-learning-outcomes*
