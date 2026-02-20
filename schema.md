# Data Schema
## Pipeline Intelligence Engine

This document defines every field across all data types used by the Pipeline Intelligence Engine. This is the canonical reference for the backend engine, prompt layer, and frontend. Any ambiguity in field usage should be resolved by this document.

---

## 1. Account (Root Object)

Every account file contains one root `account` object.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Legal or brand name of the company |
| website | string | yes | Primary website URL including https:// |
| industry | string | yes | Broad industry category (Healthcare, Fitness, Automotive, etc.) |
| vertical | string | yes | Specific vertical within the industry (Dental / DSO, QSR / Franchise, etc.) |
| locationCount | integer | yes | Approximate number of locations / offices / properties |
| headquarters | string | yes | City and state of corporate headquarters |
| description | string | yes | 1-2 sentence description of the business model |
| archetype | string | yes | One of: A, B, C, D |
| archetypeLabel | string | yes | Human-readable archetype description |

### Archetype Definitions

| Archetype | Label | First-Party Richness | Scoring Baseline |
|-----------|-------|----------------------|-----------------|
| A | Rich History | Opportunity + Transcript(s) + Lead activity | 7-9 |
| B | Partial History | Opportunity (no transcript or limited) + Lead activity | 4-6 |
| C | Cold with Intent | No opportunity, no transcript, Lead activity present | 5-7 |
| D | Truly Cold | No first-party data of any kind | 2-4 |

---

## 2. Opportunities Array

Each account contains an `opportunities` array. Archetype D accounts have an empty array `[]`. Archetype C accounts have an empty array `[]`. All others have one or more opportunity objects.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier. Format: OPP-[ACCT]-[###] |
| name | string | yes | Opportunity name as it would appear in Salesforce |
| stage | string | yes | Final stage reached. Must be one of the exact BirdEye Salesforce stages (see below) |
| disposition | string | yes | One of: Lost to Competitor, No Decision, Budget Frozen, Chose Competitor, Ghosted / Unresponsive |
| lossReason | string | yes | One of: Chose Competitor, Budget Frozen, Ghosted / Unresponsive, No Decision, Timing, Internal Politics |
| dealValue | integer | yes | Annual contract value in USD at time of evaluation |
| closeDate | string | yes | ISO date format YYYY-MM-DD |
| followUpDate | string | yes | ISO date format YYYY-MM-DD — date set for re-engagement |
| decisionMakers | array | yes | Array of decision maker objects (see below) |
| winLossDescription | string | yes | Narrative description of what happened — written as an AE would write it in Salesforce |
| productsDiscussed | array | yes | Array of BirdEye product strings discussed during the evaluation |
| competitorsMentioned | array | yes | Array of competitor name strings. Empty array if none. |
| notes | string | yes | Strategic notes on re-engagement approach based on what happened |

### Salesforce Stage Names (Exact — Do Not Deviate)

- Qualify
- Discovery
- Align
- Acceptance
- Negotiate
- Finalize
- Closed Won
- Closed Lost
- Dead

### Decision Maker Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Full name |
| title | string | yes | Job title |
| role | string | yes | One of: Economic Buyer, Champion, Technical Evaluator, Initial Contact, Influencer |
| status | string | yes | Current status — brief description of their current engagement state |

### BirdEye Products (Valid Values)

- Reviews AI
- Listings AI
- Surveys
- Insights AI
- Social AI
- Webchat AI
- Local Pages
- Marketing Automation
- Ticketing
- Competitors AI

---

## 3. Transcripts Array

Each account contains a `transcripts` array. Archetype C and D accounts have an empty array `[]`. Archetype B accounts have zero or one transcript. Archetype A accounts have one to three transcripts.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier. Format: TRANSCRIPT-[ACCT]-[###] |
| callDate | string | yes | ISO date format YYYY-MM-DD |
| callType | string | yes | One of: Discovery, Demo, Align, Negotiate, Follow-up, Check-in |
| durationMinutes | integer | yes | Approximate call duration in minutes |
| participants | array | yes | Array of participant objects (see below) |
| keySignals | object | yes | Structured signal extraction object (see below) |
| summary | string | yes | 3-5 sentence narrative summary written from the AE perspective — what happened, what it means, what to do next |

### Participant Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Full name |
| title | string | no | Job title (omit for BirdEye internal participants) |
| role | string | yes | One of: Seller, Prospect, Economic Buyer, Champion, Technical Evaluator |

### Key Signals Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| budgetMentioned | boolean | yes | Whether budget was discussed on the call |
| budgetContext | string or null | yes | If budgetMentioned is true, describe what was said. Null if false. |
| timelineMentioned | boolean | yes | Whether timeline or urgency was discussed |
| timelineContext | string or null | yes | If timelineMentioned is true, describe what was said. Null if false. |
| objections | array | yes | Array of verbatim or near-verbatim objection strings raised on the call. Empty array if none. |
| competitorsMentioned | array | yes | Array of competitor names mentioned. Empty array if none. |
| currentSpend | string or null | yes | Description of current spend if shared. Null if not discussed. |
| followUpRequests | array | yes | Array of strings describing what the prospect asked for as next steps. Empty array if none. |
| painPointsExpressed | array | yes | Array of strings describing specific pain points the prospect articulated. Minimum two per transcript. |
| sentiment | string | yes | One of: Very positive, Positive, Positive but non-committal, Neutral, Tense, Negative |

---

## 4. Leads Array

Each account contains a `leads` array. Archetype D accounts have an empty array `[]`. All others have one or more lead objects.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | yes | Unique identifier. Format: LEAD-[ACCT]-[###] |
| contact | object | yes | Contact object (see below) |
| leadSource | string | yes | One of: Form Fill, Webinar Registration, Content Download, Pricing Page Visit, Demo Request, Event Registration, Referral |
| channel | string | yes | One of: Paid Search, Organic Search, Email, Direct, Social, Event, Referral |
| campaignSource | string | yes | One of: Google, Bing, Marketo, Direct, SEO, LinkedIn, Event |
| campaignMedium | string | yes | One of: CPC, Email, Organic, Direct, Social, Event |
| campaignName | string or null | yes | Salesforce campaign name string. Null if Direct or no campaign. |
| clickURL | string | yes | URL the contact clicked to reach BirdEye |
| leadURL | string | yes | URL the contact landed on |
| MQLDate | string | yes | ISO datetime format YYYY-MM-DDTHH:MM:SS |
| buyingIntent | string | yes | One of: Actively looking for a solution, Researching solutions, Early awareness |
| formResponses | object or null | yes | Key form field responses if leadSource is Form Fill or similar. Null if Pricing Page Visit or no form. |
| signalStrength | string | yes | One of: High, Medium, Low |
| notes | string | yes | Strategic interpretation of this lead signal in context of the full account picture |

### Contact Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Full name |
| title | string | yes | Job title |
| email | string | yes | Work email address |
| phone | string | yes | Direct phone number in format ###-###-#### |
| linkedIn | string | yes | LinkedIn URL path |

### Form Responses Object

Form responses vary by campaign type but should always include the following when present:

| Field | Type | Description |
|-------|------|-------------|
| numberOfLocations | string | Location count range selected |
| currentChallenge | string | Free text response describing their problem |
| whatAreYouLookingFor | string | Free text response describing desired solution |
| timeline | string | Selected or entered timeline |

---

## 5. Synthetic Data Notes Object

Every account file contains a `syntheticDataNotes` object. This object is used by the scoring engine and prompt layer to understand the account context programmatically.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| archetype | string | yes | One of: A, B, C, D |
| firstPartyRichness | string | yes | Human-readable description of first-party data quality |
| hasOpportunity | boolean | yes | True if opportunities array is non-empty |
| hasTranscript | boolean | yes | True if transcripts array is non-empty |
| hasLeadActivity | boolean | yes | True if leads array is non-empty |
| scoringContext | string | yes | 3-5 sentence narrative explaining how the scoring engine should interpret this account. Includes expected score range. |
| outreachType | string | yes | One-line description of the outreach posture — warm re-engagement, sharp cold, research-driven, etc. |
| keyNarrative | string | yes | The single most important story the data tells. 2-3 sentences. This is the spine of all outreach generated for this account. |

---

## 6. Field Validation Rules

The following rules apply across all data files and must be enforced at runtime:

- All date fields must be ISO format. No MM/DD/YYYY.
- All stage names must match the Salesforce stage list exactly. No variations.
- All BirdEye product names must match the valid values list exactly.
- signalStrength must be High, Medium, or Low — no other values.
- sentiment must be one of the six defined values — no free text variations.
- Empty arrays must be represented as `[]` — never null or omitted.
- Null fields must be explicitly `null` — never omitted or empty string.
- Phone numbers must follow the format ###-###-####.
- All URLs must include https:// except where http:// is the actual URL.

---

## 7. File Naming Convention

All account data files follow this naming convention:

`[company-name-hyphenated].json`

Examples:
- geico.json
- aspen-dental.json
- planet-fitness.json
- american-family-care.json

The master index file is always: `accounts-index.json`

---

*Schema version 1.0 — Pipeline Intelligence Engine Hackathon Build*
