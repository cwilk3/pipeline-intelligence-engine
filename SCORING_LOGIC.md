# Scoring Logic
## Pipeline Intelligence Engine

This document defines how every account is scored 1-10, how the rationale is formatted, and how the priority label is assigned. This is the canonical reference for the scoring prompt and the frontend display layer.

---

## 1. Scoring Philosophy

The score answers one question for the rep: **where should I spend my time first?**

It is not a lead score. It is not a fit score. It is a prioritization score that combines signal strength, first-party context, and business urgency into a single number the rep can act on immediately.

A high score means: the signals are strong, the timing is right, and waiting costs pipeline.
A low score means: the ICP fit may be there but the signals are weak — work it, but after the higher scores.

---

## 2. Scoring Inputs

The scoring engine reads the following inputs from the account data file before producing a score:

**From syntheticDataNotes:**
- archetype (A / B / C / D)
- hasOpportunity (boolean)
- hasTranscript (boolean)
- hasLeadActivity (boolean)
- scoringContext (narrative)

**From opportunities array (if present):**
- Stage reached
- Loss reason
- Deal value
- Time since close date (recency)
- Competitor mentioned

**From transcripts array (if present):**
- Budget mentioned and context
- Timeline mentioned and context
- Sentiment
- Number of objections
- Follow-up requests made

**From leads array (if present):**
- Number of lead signals
- Signal strength per lead
- Buying intent per lead
- Recency of most recent MQL date
- Number of unique contacts showing intent

**From third-party research (Tavily):**
- Expansion signals (new locations, new markets)
- Leadership changes
- Competitive market signals
- Funding or growth announcements
- Negative press or operational issues

---

## 3. Scoring Weights

| Factor | Weight | What It Measures |
|--------|--------|------------------|
| First-party signal strength | 40% | Richness of opp history, transcript quality, lead activity recency and volume |
| Third-party research quality | 25% | Expansion signals, leadership changes, competitive market context |
| Recency of signals | 20% | How recent are the most meaningful signals — last 30 days scores higher than 18 months ago |
| Stakeholder coverage | 10% | Do we know who the decision makers are? Do we have a champion? |
| Deal size potential | 5% | Location count and vertical as proxy for ACV potential |

---

## 4. Score Modifiers

The following conditions modify the base score up or down regardless of weighted inputs:

### Positive Modifiers (add to base score)

| Condition | Modifier |
|-----------|----------|
| Original champion re-engaged inbound | +1.5 |
| Two or more contacts showing intent simultaneously | +1.0 |
| Competitor identified as incumbent + contact re-engaged | +1.5 |
| Lead showing pricing page visit (active evaluation mode) | +1.0 |
| MQL date within last 30 days | +0.5 |
| Previous deal reached Negotiate or Finalize stage | +1.0 |
| Loss reason was budget freeze (not fit or competitor) | +0.5 |
| Expansion signal found in third-party research | +0.5 |

### Negative Modifiers (subtract from base score)

| Condition | Modifier |
|-----------|----------|
| Original contact no longer at company, no new contact | -1.0 |
| Loss reason was chose competitor with active contract | -0.5 |
| Most recent signal older than 12 months | -1.0 |
| Only one low-intent signal (Early awareness only) | -0.5 |
| Enterprise procurement complexity (Yum! Brands, large holding company) | -0.5 |
| No stakeholder identified at Director level or above | -0.5 |

---

## 5. Score Bands and Priority Labels

| Score | Priority Label | Color | What It Means |
|-------|---------------|-------|---------------|
| 8-10 | Hot | Red | Act today. Strong signals, warm relationship, timing is right. |
| 5-7 | Warm | Yellow | Prioritize this week. Real signals but missing budget, timeline, or senior contact. |
| 2-4 | Cold | Gray | Work it but after Hot and Warm. ICP fit is there but signals are weak or absent. |

---

## 6. Score Output Format

The scoring engine returns the following structured output per account:

```json
{
  "score": 8,
  "priority": "Hot",
  "rationale": "string — 3-5 sentences explaining exactly why this score was assigned. Must reference specific signals from the data, not generic statements. Must explain what is driving urgency and what is missing.",
  "topSignals": [
    "string — the single strongest signal driving this score",
    "string — second strongest signal",
    "string — third strongest signal"
  ],
  "gaps": [
    "string — what is missing that would push this score higher",
    "string — second gap if applicable"
  ],
  "recommendedFirstMove": "string — one sentence describing the single best first action the rep should take given this score and these signals"
}
```

---

## 7. Rationale Writing Rules

The rationale must follow these rules without exception:

- Always reference specific data points from the account file — deal value, stage reached, contact name and title, MQL date, loss reason. Never write in generalities.
- Never use m-dashes (-- or —). Use commas or periods instead.
- Explain the score, do not just state it. "This account scores 8 because..." not "This is a strong account."
- The rationale must answer three questions: What happened before? What is happening now? Why does timing matter?
- Maximum 5 sentences. Minimum 3 sentences.
- Write from the perspective of a senior sales strategist advising the rep — direct, specific, and actionable.

### Rationale Example (Archetype A — Aspen Dental)

"This account scores 9 because a $210K deal reached Negotiate stage in Q3 2024 before being lost to Reputation.com on reporting gaps and switching risk, not on fit or price. Tom Garrity, the Director of Digital Experience who championed BirdEye through the evaluation, has re-engaged inbound 16 months later citing the exact same reporting deficiencies that cost BirdEye the deal. A second contact, Jennifer Cross in Patient Experience, independently registered for a BirdEye webinar in November indicating the problem is now being felt across departments. Reputation.com almost certainly underdelivered on enterprise reporting and the contract renewal window is approaching. The recommended first move is to respond to Tom's inbound today and schedule a call within 48 hours before Reputation.com re-engages their renewal process."

### Rationale Example (Archetype D — American Family Care)

"This account scores 4 because there is no prior relationship history and no inbound intent signals of any kind. The score reflects ICP fit only — 450 urgent care franchise clinics in competitive local healthcare markets where new patient acquisition is driven almost entirely by local search presence and online ratings. The absence of first-party signals means we have no confirmed budget, timeline, or internal champion. The recommended first move is a research-led cold outreach to the VP of Marketing using a specific competitive market insight to create a reason to engage."

---

## 8. Expected Score Ranges by Archetype

These ranges are guidelines not ceilings. Modifiers can push scores above or below the archetype baseline.

| Archetype | Baseline Range | Common Score |
|-----------|---------------|--------------|
| A — Rich History | 7-9 | 8 |
| B — Partial History | 4-6 | 5 |
| C — Cold with Intent | 5-7 | 6 |
| D — Truly Cold | 2-4 | 3-4 |

---

## 9. Demo Account Expected Scores

| Account | Archetype | Expected Score | Priority |
|---------|-----------|---------------|----------|
| Planet Fitness | A | 9 | Hot |
| Aspen Dental | A | 9 | Hot |
| Midas | A | 8 | Hot |
| Heartland Dental | C | 7 | Warm |
| ServiceMaster | C | 6 | Warm |
| GEICO | B | 5-6 | Warm |
| Marriott | B | 5 | Warm |
| European Wax Center | D | 4 | Cold |
| American Family Care | D | 4 | Cold |
| Taco Bell | D | 3 | Cold |

---

*Scoring Logic version 1.0 — Pipeline Intelligence Engine Hackathon Build*
