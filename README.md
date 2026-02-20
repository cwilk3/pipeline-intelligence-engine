# Pipeline Intelligence Engine
## Falcon Sprint GTM Hackathon — BirdEye 2026

---

## What This Is

The Pipeline Intelligence Engine is an AI-powered account prioritization and outreach generation tool built for BirdEye Account Executives and BDRs.

A rep uploads a CSV of target accounts. The engine researches each account using web intelligence and first-party BirdEye data (previous opportunities, call transcripts, lead activity), scores each account 1-10 with a strategic rationale, and generates a full dual-persona multichannel sales play — ready to copy and paste into Salesloft or Outreach.

The result: a rep goes from a list of accounts to a prioritized pipeline strategy with personalized outreach for each account in under 90 seconds.

---

## The Problem It Solves

BirdEye's north star is 4x pipeline coverage. The bottleneck is net new meetings. Reps know which accounts to work but spend hours manually researching each one, checking Salesforce for history, reviewing Gong transcripts, and then writing outreach that often ignores everything they just found.

This tool eliminates that gap. It reads everything BirdEye knows about an account, combines it with live web research, makes a prioritization decision, and writes the outreach — all in one pass.

---

## Team

| Name | Role |
|------|------|
| Cole | Frontend — React + Tailwind UI, upload screen, account list, output hub, score display |
| Austin | Backend engine — scoring logic, agent pipeline, prompt engineering, API integration |
| Brian | Data strategy — demo account selection, Gong transcript sourcing, output quality validation |

---

## Hackathon Theme

**Theme 1: Increase Prospect Meetings (Hot Theme)**

Measurable outcome: Time to first outreach reduced from 45 minutes per account to under 10 minutes for a batch of 10. Meeting set rate improvement from higher-quality, research-led personalized outreach.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Express (Node.js) |
| AI | Claude API (claude-sonnet-4-6) |
| Web Research | Tavily API |
| CSV Parsing | PapaParse |
| State Management | React useState (no persistence needed) |

---

## Project Structure

```
pipeline-intelligence-engine/
├── README.md                    — this file
├── SPEC.md                      — full technical specification and data flow
├── PROMPTS.md                   — all three Claude prompts, fully written
├── SCORING_LOGIC.md             — scoring weights, modifiers, thresholds, rationale rules
├── FRONTEND_SPEC.md             — every screen, component, and interaction documented
├── data/
│   ├── schema.md                — canonical field definitions for all data types
│   ├── accounts-index.json      — master index of all 10 demo accounts
│   ├── geico.json               — Archetype B
│   ├── aspen-dental.json        — Archetype A
│   ├── midas.json               — Archetype A
│   ├── planet-fitness.json      — Archetype A
│   ├── marriott.json            — Archetype B
│   ├── heartland-dental.json    — Archetype C
│   ├── servicemaster.json       — Archetype C
│   ├── european-wax-center.json — Archetype D
│   ├── taco-bell.json           — Archetype D
│   └── american-family-care.json — Archetype D
└── src/                         — React + Express source (built on build days)
```

---

## Demo Accounts

10 accounts selected to demonstrate the full range of the engine across four data archetypes:

| Account | Industry | Archetype | Expected Score | Priority |
|---------|----------|-----------|---------------|----------|
| Planet Fitness | Fitness | A — Rich History | 9 | Hot |
| Aspen Dental | Healthcare | A — Rich History | 9 | Hot |
| Midas | Automotive | A — Rich History | 8 | Hot |
| Heartland Dental | Healthcare | C — Cold with Intent | 7 | Warm |
| ServiceMaster | Home Services | C — Cold with Intent | 6 | Warm |
| GEICO | Insurance | B — Partial History | 5-6 | Warm |
| Marriott | Hospitality | B — Partial History | 5 | Warm |
| European Wax Center | Beauty / Wellness | D — Truly Cold | 4 | Cold |
| American Family Care | Urgent Care | D — Truly Cold | 4 | Cold |
| Taco Bell | QSR | D — Truly Cold | 3 | Cold |

**Archetype definitions:**
- **A — Rich History:** Previous opportunity (reached advanced stage) + call transcripts + active lead signals. Highest scoring baseline.
- **B — Partial History:** Previous opportunity (early stage or dead) + limited transcript or no transcript + at least one lead signal.
- **C — Cold with Intent:** No previous opportunity, no transcripts, but active inbound lead signals from one or more contacts.
- **D — Truly Cold:** Zero first-party data. Score driven entirely by third-party web research and ICP fit.

---

## Data Architecture

### First-Party Data (Synthetic for POC)

All first-party data is pre-built as structured JSON files mimicking real Salesforce and Gong data. This lets the engine demonstrate full functionality without requiring live API integrations.

Three data types per account:

**Opportunities** — mirrors Salesforce closed/dead opportunity records including stage, loss reason, deal value, decision makers, and AE notes.

**Transcripts** — mirrors Gong call intelligence including key signals extracted (budget, timeline, objections, competitors, pain points), participants, sentiment, and a strategic summary.

**Leads** — mirrors Salesforce lead records under account contacts including source, campaign, MQL date, buying intent, form responses, and signal strength.

### Third-Party Data (Live)

Tavily API web research runs live per account during processing. Results are passed directly into Prompt 1 alongside the first-party data.

---

## Processing Pipeline Per Account

```
1. Load account JSON file (first-party data)
2. Call Tavily API with account name + website (third-party research)
3. Run Prompt 1 — Intelligence Synthesis (first + third party → structured brief)
4. Run Prompt 2 — Scoring (brief → score + rationale + recommended first move)
5. Run Prompt 3 — Outreach Generation (brief + score → dual-persona 7-touch sequence)
6. Update account status to complete
7. Begin next account
```

Accounts are processed **sequentially** to protect against API rate limits.

---

## Local Setup

```bash
# Clone or unzip the project
cd pipeline-intelligence-engine

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your keys:
# ANTHROPIC_API_KEY=your_key_here
# TAVILY_API_KEY=your_key_here

# Run development server
npm run dev
```

Frontend runs on `localhost:5173`
Backend runs on `localhost:3001`

---

## Key Files for Each Team Member

**Cole (Frontend):**
- FRONTEND_SPEC.md — every screen and component defined
- SCORING_LOGIC.md — score display logic, priority labels, color coding
- data/accounts-index.json — account list for hardcoded demo mode

**Austin (Backend / Engine):**
- PROMPTS.md — all three prompts ready to implement, notes at bottom for you specifically
- SCORING_LOGIC.md — scoring weights and modifier logic
- data/schema.md — canonical field definitions the engine reads
- Any individual account JSON file — see the data structure the prompts expect

**Brian (Data / QA):**
- data/accounts-index.json — full account roster with expected scores
- Any individual account JSON file — review for accuracy and realism
- SCORING_LOGIC.md — expected score ranges to validate against actual output

---

## Demo Day Plan (March 8)

**3-minute demo flow:**

1. Open the app. Drop the demo CSV. (20 seconds)
2. Hit Build. Watch all 10 accounts process in real time. (60-75 seconds)
3. Open Planet Fitness — score 9, Hot. Walk through the Intelligence Brief and score rationale. Show the Marketing Play Email 1. (45 seconds)
4. Jump to American Family Care — score 3, Cold. Show how the tool handles zero first-party data with research-driven outreach. Contrast with Planet Fitness. (30 seconds)
5. One-line close: "45 minutes of research and writing per account. 10 accounts. 90 seconds." (10 seconds)

**Backup:** Video recording is acceptable per Ameya. Record the full demo run on build day as insurance.

---

## Notes from Ameya (R&D Mentor)

- Do not get stuck on API integrations. Use static data and call it out in the demo. (Done — all first-party data is pre-built JSON)
- RevOps can pull Gong transcripts as text files if needed for additional accounts.
- Spend the most time on LLM prompt quality. That is the core of the project. (See PROMPTS.md)
- 10-25 accounts per batch is the sweet spot. (Capped at 10 for the POC)
- Video demo is totally acceptable and might be smarter for a 3-minute window.
- Future state: reps email accounts to a specific address, it processes automatically, output writes to a Salesforce field on the account.

---

*Pipeline Intelligence Engine — Falcon Sprint 2026*
*Build days: March 6-7 | Demo Day: March 8, 9:00am PT*
