# Technical Specification
## Pipeline Intelligence Engine

This document defines the full system architecture, data flow, API integration details, and implementation decisions for the Pipeline Intelligence Engine. This is the canonical technical reference for the build.

---

## 1. System Overview

The Pipeline Intelligence Engine is a React frontend with an Express backend. The frontend handles all user interaction and display. The backend handles API orchestration — Tavily research, Claude prompt execution, and data assembly — to avoid CORS issues and protect API keys.

All first-party account data is pre-loaded as static JSON files. No Salesforce or Gong API integration is required for the POC.

---

## 2. Architecture Diagram

```
[User Browser]
     |
     | Upload CSV
     v
[React Frontend — localhost:5173]
     |
     | POST /api/process-account (per account, sequential)
     v
[Express Backend — localhost:3001]
     |
     |---> [Load account JSON from /data/]
     |---> [Tavily API — web research]
     |---> [Claude API — Prompt 1: Intelligence Synthesis]
     |---> [Claude API — Prompt 2: Scoring]
     |---> [Claude API — Prompt 3: Outreach Generation]
     |
     | Return assembled account result
     v
[React Frontend — update account state, render output]
```

---

## 3. Backend API

### Base URL
`http://localhost:3001`

### Endpoint: POST /api/process-account

Processes a single account through the full pipeline.

**Request body:**
```json
{
  "accountName": "string",
  "website": "string",
  "industry": "string"
}
```

**Processing steps (in order):**
1. Match accountName to a JSON file in /data/ directory (case-insensitive, fuzzy match acceptable)
2. If match found: load full account JSON as first-party data context
3. If no match found: proceed with empty first-party data (all arrays empty, archetype D)
4. Call Tavily API with accountName + website
5. Run Prompt 1 (Intelligence Synthesis) with all available data
6. Run Prompt 2 (Scoring) with Prompt 1 output
7. Run Prompt 3 (Outreach Generation) with Prompt 1 + 2 output
8. Return assembled result

**Response body (success):**
```json
{
  "success": true,
  "accountName": "string",
  "intelligenceBrief": { ... },
  "scoring": { ... },
  "marketingPlay": { ... },
  "opsPlay": { ... }
}
```

**Response body (error):**
```json
{
  "success": false,
  "accountName": "string",
  "error": "string — description of what failed"
}
```

**Error handling:**
- If Tavily fails: continue with empty third-party research string, note the failure in the prompt context
- If Prompt 1 fails: return error, do not attempt Prompt 2 or 3
- If Prompt 2 fails: return error, do not attempt Prompt 3
- If Prompt 3 fails: return partial success with intelligenceBrief and scoring populated, marketingPlay and opsPlay null
- Never throw unhandled exceptions — always return a structured response

### Endpoint: GET /api/health

Returns 200 OK if the server is running. Used by frontend to confirm backend is available before processing.

---

## 4. Frontend to Backend Communication

The frontend calls POST /api/process-account once per account, sequentially.

```javascript
// Pseudocode — sequential processing loop
for (const account of accounts) {
  updateAccountStatus(account.id, 'researching')
  
  try {
    const result = await fetch('http://localhost:3001/api/process-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        accountName: account.name,
        website: account.website,
        industry: account.industry
      })
    })
    
    const data = await result.json()
    
    if (data.success) {
      updateAccountData(account.id, data)
      updateAccountStatus(account.id, 'complete')
    } else {
      updateAccountStatus(account.id, 'error', data.error)
    }
  } catch (err) {
    updateAccountStatus(account.id, 'error', 'Network error')
  }
}
```

The frontend does not know about or call Tavily or Claude directly. All AI calls go through the Express backend.

Status updates from the backend to the frontend during processing: The backend sends status updates via Server-Sent Events (SSE) on the endpoint GET /api/process-account/stream/:accountId, or alternatively the frontend polls a GET /api/account-status/:accountId endpoint every 500ms during processing. SSE is preferred if implementable in the build window.

If SSE or polling is too complex for the build window: the frontend can show a single "Processing..." state for each account until the POST /api/process-account call resolves, then immediately jump to complete or error. The progress screen still works — it just does not show intermediate steps.

---

## 5. Tavily API Integration

**Endpoint:** POST https://api.tavily.com/search

**Request:**
```json
{
  "api_key": "TAVILY_API_KEY from .env",
  "query": "[accountName] [website] business locations customer experience operations",
  "search_depth": "advanced",
  "max_results": 5
}
```

**Response handling:**
- Extract the content field from each result object
- Concatenate all content strings with newline separators
- Pass the concatenated string as {{tavilyResearch}} in Prompt 1
- If the response is empty or the call fails: pass the string "No third-party research available." as {{tavilyResearch}}

**Timeout:** Set a 10 second timeout on the Tavily call. If it times out, treat as failure and proceed.

---

## 6. Claude API Integration

**Endpoint:** POST https://api.anthropic.com/v1/messages

**Headers:**
```
Content-Type: application/json
x-api-key: ANTHROPIC_API_KEY from .env
anthropic-version: 2023-06-01
```

Note: The `anthropic-dangerous-direct-browser-access` header is NOT needed since calls go through the Express backend.

**Request template:**
```json
{
  "model": "claude-sonnet-4-6",
  "max_tokens": [see per-prompt values below],
  "messages": [
    {
      "role": "user",
      "content": "[fully assembled prompt string]"
    }
  ]
}
```

**Max tokens per prompt:**
- Prompt 1 (Intelligence Synthesis): 2000
- Prompt 2 (Scoring): 1000
- Prompt 3 (Outreach Generation): 4000

**Response handling:**
- Access the text at `response.content[0].text`
- Strip any markdown code fences (```json ... ```) before parsing
- Parse as JSON with try/catch
- If JSON parse fails: log the raw response, return error for this prompt step

**Timeout:** Set a 30 second timeout per Claude call. If it times out, return error for this prompt step.

---

## 7. Account Data Matching

When the backend receives an accountName, it attempts to match it to a pre-built JSON file in /data/.

**Matching logic:**
1. Normalize the incoming accountName: lowercase, remove punctuation, trim whitespace
2. Compare against a normalized version of each filename in /data/ (remove hyphens, .json extension, lowercase)
3. If exact match found: load that file
4. If no exact match: attempt partial match (incoming name is contained in filename or vice versa)
5. If no match found: proceed with empty first-party data

**Example matches:**
- "Planet Fitness" → planet-fitness.json ✓
- "GEICO" → geico.json ✓
- "Aspen Dental" → aspen-dental.json ✓
- "Walmart" → no match → empty first-party data → Archetype D treatment

---

## 8. Environment Variables

All sensitive keys are stored in a .env file at the project root. Never commit .env to version control.

```
ANTHROPIC_API_KEY=your_anthropic_key
TAVILY_API_KEY=your_tavily_key
PORT=3001
```

The frontend accesses the backend via http://localhost:3001. No API keys are exposed to the browser.

---

## 9. Demo Mode

For the hackathon demo, the app can be run in demo mode where all 10 pre-built accounts are automatically loaded into the input screen as if a CSV was dropped. This eliminates the file upload step and makes the 3-minute demo cleaner.

**Demo mode activation:** Add a `?demo=true` query parameter to the URL. When detected, the frontend pre-populates the account list from accounts-index.json and skips the CSV upload step.

The account names, websites, and industries in demo mode come from accounts-index.json.

---

## 10. Build Priority Order

If time is limited, build and test in this order:

1. Express backend with Tavily + Prompt 1 working end-to-end for one account
2. React frontend: Input screen and Progress screen connected to the backend
3. Prompt 2 (Scoring) integrated
4. Output Hub: Score & Rationale tab rendering correctly
5. Prompt 3 (Outreach) integrated
6. Output Hub: Marketing Play and Ops Play tabs rendering correctly
7. Intelligence Brief tab rendering correctly
8. Copy functionality across all touch cards
9. Polish: animations, transitions, error states
10. Demo mode (?demo=true)

If only items 1-6 are complete by demo day, the demo is still viable. Prioritize working output over polish.

---

## 11. Known Constraints and Decisions

**Why sequential processing?**
Running all 10 accounts in parallel risks hitting Claude API rate limits and producing degraded output. Sequential processing takes 60-90 seconds but produces reliable, high-quality output every time.

**Why Express backend instead of client-side calls?**
API keys are protected. No CORS issues. Status updates are easier to manage. The backend can be swapped for a real integration layer post-hackathon without touching the frontend.

**Why static JSON files instead of live Salesforce/Gong?**
No API access available during the hackathon. Static files produce identical demo output every run, making the 3-minute demo reliable and controllable. The data structure exactly mirrors what a real integration would return.

**Why no localStorage or database?**
All state lives in React memory for the session. The app resets on page refresh. This is intentional — the tool is designed for single-session use. Persistence can be added post-hackathon.

**Why cap at 10 accounts?**
Balances demo speed with meaningful output volume. 10 accounts at roughly 8-10 seconds each = 80-100 seconds of processing. Fast enough to hold attention in a demo.

---

*Technical Specification version 1.0 — Pipeline Intelligence Engine Hackathon Build*
*Build days: March 6-7 | Demo Day: March 8, 9:00am PT*
