# Task: Security Community Engagement

**Task ID:** security-community-engagement
**Version:** 1.0
**Purpose:** Develop and execute a strategy for meaningful engagement with the security community to build brand, attract talent, share knowledge, and strengthen the security ecosystem
**Specialist:** @marcus-carey
**Mode:** Interactive (elicit=true)

---

## Inputs

| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `actor_type` | enum | Yes | Who is engaging with the community | individual, company, team |
| `actor_name` | string | Yes | Name of person or organization | "Jane Silva — Senior Security Engineer" |
| `goals` | string | Yes | Primary objectives for community engagement | "Build reputation as AppSec expert, attract talent, give back" |
| `current_presence` | string | No | Existing community activities | "Occasional Twitter posts, attended 2 BSides events" |
| `available_time` | string | No | Hours per month available for community activities | "5-10 hours per month" |
| `budget` | string | No | Budget for sponsorships, events, or content creation | "$2,000/year" |
| `target_communities` | string | No | Specific communities to prioritize | "OWASP, DEF CON, local BSides, Twitter/X security community" |

---

## Steps

### Step 1: Community Audit
**Action:** Map the security community landscape and assess current presence and opportunities.
- Identify major security community segments:
  - Online: Twitter/X security community, LinkedIn security groups, Reddit (r/netsec, r/AskNetsec), Discord servers
  - Events: DEF CON, Black Hat, BSides (local and national), OWASP AppSec conferences, SANS summits
  - Organizations: OWASP, ISACA, ISSA, (ISC)2 chapters, Women in Cybersecurity (WiCys), SANS
  - Content platforms: security blogs, podcasts (Darknet Diaries, Risky Business, SANS StormCast), YouTube channels
- Audit current presence: where is the actor already known? What reputation exists?
- Identify gaps: where should presence exist given goals and target domain?
- Research target communities: understand norms, key influencers, contribution opportunities, and gatekeepers
- Assess competitor presence: for organizations, where are peers engaging?
- Define engagement priority communities: ranked by alignment to goals and realistic participation ability

**Output:** Community landscape map with prioritized engagement opportunities and current presence assessment.

### Step 2: Engagement Strategy
**Action:** Define the type, tone, and approach to community engagement for each priority community.
- Define positioning: what does this actor want to be known for? (e.g., "AppSec expert who makes security accessible to developers")
- Content pillars: 2-4 core topics to consistently create content and share expertise on
- Engagement principles: be authentic, give more than you take, acknowledge others' work, engage with beginners kindly
- Give-to-ask ratio: plan to contribute significantly before seeking anything from the community
- Voice and tone guide: technical depth level, approachability, humor policy, controversial topic stance
- Engagement tactics per platform:
  - Twitter/X: daily engagement (replies, shares, original insights), use of relevant hashtags
  - LinkedIn: weekly articles or posts, engagement on others' content, job and career commentary
  - Local BSides/OWASP: attend, volunteer, propose talks, sponsor if organizational budget allows
  - GitHub/Open Source: contribute to security tools, share detection rules, publish research
- Red lines: topics to avoid engaging on publicly, positions that could create risk

**Output:** Community engagement strategy with positioning, content pillars, tone guide, platform-specific tactics, and engagement red lines.

### Step 3: Content Plan
**Action:** Create a sustainable, repeatable content calendar for the next 90 days.
- Content types by effort:
  - Low effort (15-30 min): tweet/post sharing a useful resource with commentary, reply to trending security discussion
  - Medium effort (2-4 hours): blog post or LinkedIn article on a specific security topic or experience
  - High effort (1-2 days): original research publication, conference talk submission, open-source tool release
- 90-day content calendar: specific topics, formats, and target publish dates
- Repurposing strategy: one piece of high-effort content generates 5-10 low-effort posts
- Content sourcing: real-world work experiences (anonymized), research findings, opinions on industry trends, beginner education, tool tutorials
- Define publishing cadence: what is sustainable given available time? 1 article/month + 3 posts/week is better than burning out
- Editorial standards: accuracy first, cite sources, be clear about opinion vs fact
- Track engagement metrics: which content resonates most, adjust based on data

**Output:** 90-day content calendar with topics, formats, scheduled dates, and repurposing plan.

### Step 4: Event Participation
**Action:** Plan meaningful participation in security events beyond passive attendance.
- Identify relevant events for the next 12 months: local BSides, national conferences, virtual events, chapter meetings
- Define participation level per event: attendee, volunteer, speaker, sponsor, trainer, CTF competitor
- Conference talk strategy: identify talk topics that showcase expertise and provide genuine value to attendees
  - Research talk ideas: original research, lessons learned from real incidents, tool demos, career/community talks
  - Submit CFPs (Calls for Papers) 6-12 months before events: most major conferences have competitive CFP processes
  - Start with local/regional events before targeting DEF CON, Black Hat, or RSA
- Workshop and training: propose workshops at OWASP, security chapter events, or company-sponsored training days
- Networking plan per event: identify 3-5 people to connect with before attending, follow up within 48 hours post-event
- Budget allocation: prioritize 2-3 key events over attending many superficially

**Output:** 12-month event calendar with participation level, CFP submission deadlines, networking goals, and budget allocation.

### Step 5: Contribution Tracking
**Action:** Measure and track community engagement progress to demonstrate impact and adjust strategy.
- Define metrics aligned to goals:
  - Brand building: follower growth, content reach and engagement, speaking invitations received
  - Talent attraction: inbound candidates mentioning community presence, referrals from community connections
  - Knowledge sharing: post views, article reads, GitHub stars/forks, training attendee count
  - Personal growth: connections made, mentorship relationships, collaboration opportunities
- Tracking tools: Twitter/LinkedIn analytics, GitHub insights, Google Analytics for blog, conference talk acceptance tracking
- Monthly review: assess which activities are generating results, discontinue what is not working
- Quarterly goal review: are community engagement goals on track to meet the stated objectives?
- Contribution portfolio: maintain a log of all contributions — talks, articles, open source, mentorship — for professional portfolio
- Celebrate milestones: acknowledge community impact achievements, encourage continued engagement

**Output:** Contribution tracking dashboard with metrics definitions, measurement tools, review cadence, and milestone targets.

---

## Veto Conditions

- **VETO:** Strategy proposes engagement volume exceeding available time → "Unsustainable commitments lead to burnout and public ghosting. Scale strategy to realistic time budget."
- **VETO:** Content plan includes sharing confidential employer or client information → "Never share client-specific information. Anonymize all work-based examples. Legal and reputational exposure is real."

---

## Output

Complete community engagement strategy: landscape assessment, positioning and strategy, 90-day content calendar, 12-month event plan, and contribution tracking framework.

---

## Quality Criteria

- [ ] At least 5 specific communities identified and prioritized
- [ ] Positioning statement defined (what to be known for)
- [ ] Engagement strategy is sustainable within available time
- [ ] 90-day content calendar includes specific topics and formats
- [ ] Content plan includes both high-effort and low-effort formats
- [ ] At least 2 event participation plans beyond passive attendance
- [ ] CFP submission strategy defined for relevant conferences
- [ ] Metrics defined for each stated engagement goal
- [ ] Monthly review process defined
- [ ] Red lines and content guardrails documented

---

*Task Version: 1.0 — security-community-engagement — @marcus-carey*
