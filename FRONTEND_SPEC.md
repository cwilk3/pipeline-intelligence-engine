# Frontend Specification
## Pipeline Intelligence Engine

This document defines every screen, component, state, and interaction in the Pipeline Intelligence Engine frontend. This is the canonical reference for the UI build.

---

## 1. Tech Stack

- React (Vite)
- Tailwind CSS
- No external UI component libraries
- No localStorage — all state lives in React memory for the session
- PapaParse for CSV parsing
- Axios for API calls

---

## 2. Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| Background primary | #0F172A | Main app background |
| Background secondary | #1E293B | Cards, sidebar, panels |
| Background tertiary | #334155 | Hover states, input fields |
| Border | #334155 | Card borders, dividers |
| Text primary | #F8FAFC | Main text |
| Text secondary | #94A3B8 | Subtext, labels, metadata |
| Accent blue | #2563EB | Primary CTAs, selected states, active tabs |
| Accent blue hover | #1D4ED8 | Hover on blue elements |
| Hot red | #EF4444 | Hot priority label, error states |
| Warm yellow | #F59E0B | Warm priority label, processing states |
| Cold gray | #64748B | Cold priority label, queued states |
| Success green | #22C55E | Complete state, copy confirmation |

### Typography

- Font: System font stack (no external fonts — keep it fast)
- App wordmark: 24px bold, Accent blue "4x" + white "Igniter" — "4x" renders in #2563EB, "Igniter" renders in white
- Page headers: 20px bold white
- Section headers: 14px semibold text-secondary uppercase tracking-wide
- Body text: 14px regular text-primary
- Small / metadata: 12px regular text-secondary

### Spacing

- Base unit: 4px
- Card padding: 24px
- Section gap: 32px
- Sidebar width: 260px (fixed)

### Border Radius

- Cards: 8px
- Buttons: 6px
- Tabs: 6px
- Score badge: 9999px (pill)

---

## 3. Global State Structure

```javascript
const [currentView, setCurrentView] = useState('input')
// Values: 'input' | 'progress' | 'output'

const [accounts, setAccounts] = useState([])
/*
accounts = [
  {
    id: number,
    name: string,
    website: string,
    industry: string,
    status: string, // 'queued' | 'researching' | 'synthesizing' | 'scoring' | 'generating' | 'complete' | 'error'
    errorMessage: string | null,
    data: {
      intelligenceBrief: object | null,   // Prompt 1 output
      scoring: object | null,              // Prompt 2 output
      marketingPlay: object | null,        // Prompt 3 output
      opsPlay: object | null               // Prompt 3 output
    }
  }
]
*/

const [selectedAccountIndex, setSelectedAccountIndex] = useState(0)
const [activeTab, setActiveTab] = useState('intelligence')
// Values: 'intelligence' | 'score' | 'marketing' | 'ops'
```

---

## 4. View 1 — Input Screen

### Layout

Full viewport height. Content centered horizontally and vertically. Dark background (#0F172A).

### Components

**Header**
- "4x" in Accent blue + "Igniter" in white, 28px bold
- Subtitle below: "Turn any account list into a prioritized pipeline play." — 15px text-secondary

**CSV Drop Zone**
- Centered below header, max-width 560px
- Dashed border 2px (#334155), border-radius 8px, padding 48px
- Icon: upload icon centered (use a simple SVG arrow-up-from-bracket)
- Primary text: "Drop your Salesforce CSV here" — 16px white
- Secondary text: "or click to upload — .csv files only" — 13px text-secondary
- On hover: border color transitions to Accent blue, background lightens slightly to #1E293B
- On drag over: same hover state, held until drop or drag leave
- On file drop or click-to-upload: parse with PapaParse immediately

**CSV Parsing Logic**
- Accept .csv only. Reject other file types with inline error message.
- Auto-map columns case-insensitively: look for columns containing "account name", "name", "company" for the account name field
- Auto-map columns containing "website", "url", "web" for website
- Auto-map columns containing "industry", "vertical", "sector" for industry
- If more than 10 rows found, take only the first 10 and show a notice: "Showing first 10 accounts. Campaign batching coming soon." in text-secondary below the table.
- If no recognizable columns found, show error: "We could not read this CSV. Make sure it includes Account Name, Website, and Industry columns."

**Account Preview Table**
- Appears below the drop zone after successful parse
- Columns: Account Name | Website | Industry | (remove row icon)
- Account Name and Website are read-only display
- Industry column: if value was parsed successfully, show as read-only text. If missing or unrecognized, show a dropdown select with options: Healthcare, Fitness, Automotive, Hospitality, Home Services, Beauty / Wellness, Quick Service Restaurant, Insurance, Financial Services, Senior Living, Retail, Other
- Remove row icon: small X icon on the right. Clicking removes that row from the list.
- Table max-height: 280px with scroll if more than 5 rows visible
- Row count shown below table: "X accounts ready" in text-secondary

**Build Button**
- Full width, max-width 560px, height 48px
- Label: "Build My Plays"
- Background: Accent blue (#2563EB)
- Disabled state: opacity 40%, not clickable — disabled when account list is empty or any Industry field is empty
- Enabled state: full opacity, hover darkens to #1D4ED8
- On click: validate all rows have Industry filled, transition to View 2, begin processing

**Footer note**
- Below button: "Processing takes approximately 60-90 seconds for 10 accounts." — 12px text-secondary centered

---

## 5. View 2 — Progress Screen

### Layout

Full viewport. Dark background. Header bar at top. Content area below.

### Components

**Header Bar**
- Left: "4x Igniter" wordmark (same as input screen)
- Center: "Building your plays..." — 16px text-secondary with animated pulse (opacity cycles 100% to 60% over 1.5s loop)
- Right: empty

**Account Cards Grid**
- 3-column grid on desktop, 2-column on tablet, 1-column on mobile
- Gap: 16px
- Cards appear immediately for all accounts in queued state

**Account Card**
- Background: #1E293B
- Border: 1px solid #334155
- Border-radius: 8px
- Padding: 20px
- Account name: 15px bold white
- Website: 12px text-secondary
- Status row: colored dot + status label (see status definitions below)
- Card does NOT show score or any output data — progress only

**Status Definitions**

| Status | Dot Color | Label |
|--------|-----------|-------|
| queued | #64748B gray | Queued |
| researching | #F59E0B yellow animated pulse | Researching... |
| synthesizing | #2563EB blue animated pulse | Analyzing... |
| scoring | #2563EB blue animated pulse | Scoring... |
| generating | #2563EB blue animated pulse | Building plays... |
| complete | #22C55E green static | Complete |
| error | #EF4444 red static | Error — check account |

**Animated pulse:** scale cycles from 1.0 to 1.3 and back over 1s loop using CSS animation.

**Processing Logic**
- Process accounts sequentially — do not start account N+1 until account N is complete or errored
- Status updates must re-render the card in real time as each step completes
- If an account errors, mark it red, continue to next account without stopping
- All API calls happen here — Tavily research, then Prompt 1, then Prompt 2, then Prompt 3, per account

**Completion State**
- When all accounts are either complete or error, the header text changes from "Building your plays..." to "Your plays are ready."
- A button appears below the grid: "View My Plays" — full width centered, max-width 320px, Accent blue, 48px height
- Clicking transitions to View 3

---

## 6. View 3 — Output Hub

### Layout

Two-panel layout. Fixed left sidebar 260px wide. Right panel fills remaining viewport. Both panels are full viewport height with independent scroll.

### Left Sidebar

**Top section**
- "4x Igniter" wordmark — 20px bold
- Below wordmark: "New Run" button — full sidebar width, height 40px, background #334155, white text, hover darkens. Clicking clears all state and returns to View 1 with a confirmation if accounts have data ("Start a new run? Your current plays will be cleared.")

**Account List**
- Scrollable list of all accounts
- Each row: 
  - Account name — 14px white
  - Priority badge (Hot / Warm / Cold) — pill badge, right-aligned. Hot = red background, Warm = yellow background, Cold = gray background. 11px bold white text.
  - Score number — shown inside the priority badge: "Hot · 9"
  - Status indicator: green dot if complete, red dot if error
- Selected account: row background #2563EB (full width), text white
- Unselected hover: background #334155
- Click any account to select it and load its output in the right panel
- Accounts with error status: row still clickable, right panel shows error state

**Bottom of sidebar**
- Account count: "10 accounts processed" — 12px text-secondary

### Right Panel

**Account Header**
- Account name — 22px bold white
- Website — 14px text-secondary, clickable link opens in new tab
- Priority badge — same pill style as sidebar but larger: 14px, shows "Hot · 9" or "Warm · 6" etc.
- All on one line with appropriate spacing

**Tab Navigation**
- Four tabs: "Intelligence Brief" | "Score & Rationale" | "Marketing Play" | "Ops Play"
- Active tab: bottom border 2px Accent blue, text white
- Inactive tab: no border, text text-secondary
- Tab bar has a bottom border 1px #334155 spanning full width

**Copy Full Section Button**
- Appears top-right of the tab content area for Marketing Play and Ops Play tabs only
- Label: "Copy Full Play"
- Small button: background #334155, white text, 13px, hover darkens
- Copies the entire play for that persona as plain text (all 7 touches concatenated with clear labels)
- On copy: button text briefly changes to "Copied!" in green for 2 seconds then resets

---

## 7. Tab Content — Intelligence Brief

### Components

**Positioning Angle**
- Section header: "POSITIONING ANGLE" — 11px semibold text-secondary uppercase
- Content: full text of positioningAngle from Prompt 1 output
- Rendered in a card: background #1E293B, border #334155, padding 20px, border-radius 8px

**Why Now**
- Section header: "WHY NOW"
- Content: full text of whyNow
- Same card style

**Trigger Events**
- Section header: "TRIGGER EVENTS TO MONITOR"
- Content: bulleted list of triggerEvents strings
- Same card style, bullets rendered as rows with a small colored dot on the left

**Stakeholder Map**
- Section header: "STAKEHOLDER MAP"
- Content: table with columns Name | Title | Role | Status | Priority
- Each row is one known contact
- Below the table: "Gaps" section showing contactGaps as a bulleted list in amber/yellow text

**Competitive Context**
- Section header: "COMPETITIVE CONTEXT"
- Only shown if knownIncumbents array is non-empty
- Content: incumbent names as tags, competitive angle as text below

**First-Party Insights**
- Section header: "FIRST-PARTY INSIGHTS"
- Content: firstPartyInsights text
- If no first-party data: show text in italic text-secondary: "No prior relationship history. Outreach is entirely research-led."

**Third-Party Insights**
- Section header: "THIRD-PARTY RESEARCH"
- Content: thirdPartyInsights text

---

## 8. Tab Content — Score & Rationale

### Components

**Score Display**
- Large centered score number — 72px bold, colored by priority (red for Hot, yellow for Warm, gray for Cold)
- Priority label below the number — 18px semibold, same color
- "out of 10" label — 14px text-secondary

**Rationale Card**
- Section header: "WHY THIS SCORE"
- Content: rationale text from Prompt 2 output
- Card style: background #1E293B, border #334155, padding 20px

**Top Signals**
- Section header: "TOP SIGNALS"
- Content: numbered list 1-3, each signal on its own row with a colored dot
- Signal 1 dot: Accent blue. Signal 2 dot: text-secondary. Signal 3 dot: text-secondary.

**Gaps**
- Section header: "GAPS TO CLOSE"
- Content: bulleted list of gaps in amber/yellow text (#F59E0B)
- If no gaps: do not show this section

**Recommended First Move**
- Section header: "RECOMMENDED FIRST MOVE"
- Content: recommendedFirstMove text from Prompt 2 output
- Rendered with a slightly different card style: left border 3px Accent blue, background #1E293B, padding 20px

---

## 9. Tab Content — Marketing Play and Ops Play

Both tabs use identical component structure. The tab label and targetPersona differ.

### Persona Header
- "Targeting: [targetPersona]" — 14px text-secondary
- "Angle: [personaAngle]" — 14px italic text-secondary

### Touch Cards

Seven touch cards rendered in sequence order. Each card:

- Background: #1E293B
- Border: 1px solid #334155
- Border-radius: 8px
- Padding: 20px
- Margin bottom: 12px

**Card Header Row**
- Left: touch label — "Email 1 — Cold Opener" or "LinkedIn Connect" or "Call Script 1" etc. — 13px semibold text-secondary uppercase
- Right: "Copy" button — small, background #334155, 12px white text, border-radius 4px

**Card Content**
- For emails: subject line shown first in bold 14px white, then a 1px divider, then body text in 14px text-primary with line breaks preserved
- For LinkedIn touches: message text in 14px text-primary
- For call scripts: two sub-sections labeled "Live Answer" and "Voicemail" separated by a divider. Each has its own copy button.

**Copy Interaction**
- Clicking "Copy" copies the full content of that touch to clipboard
- Button text changes to "Copied!" in green (#22C55E) for 2 seconds then resets to "Copy"
- For email touches, copy includes both subject and body formatted as:
  ```
  Subject: [subject]
  
  [body]
  ```
- For call scripts, individual copy buttons per sub-section copy only that sub-section

### Touch Sequence Labels

| Touch | Label |
|-------|-------|
| email1 | Email 1 — Opener |
| linkedinConnect | LinkedIn — Connect Request |
| email2 | Email 2 — Follow Up |
| callScript1 | Call Script 1 |
| linkedinMessage | LinkedIn — Message |
| email3 | Email 3 — Break-up |
| callScript2 | Call Script 2 — Final |

---

## 10. Error States

**Account Error in Output Hub**
- Right panel shows: centered error icon, "Research failed for this account." in 16px white, "The AI pipeline encountered an error processing this account." in 14px text-secondary
- No tabs shown
- "Retry Account" button — Accent blue — re-runs the full pipeline for this account only

**Empty State**
- If no accounts are loaded and user somehow reaches Output hub, redirect to Input screen

**CSV Parse Error**
- Shown inline below the drop zone in red text: specific error message
- Drop zone resets to accept a new file

---

## 11. Responsive Behavior

- Sidebar collapses to a slide-out drawer on screens under 768px wide
- Account cards grid: 3 columns on 1200px+, 2 columns on 768px-1199px, 1 column below 768px
- Touch cards stack vertically on all screen sizes (they are already full-width)
- Tab navigation scrolls horizontally on narrow screens

---

## 12. Loading and Transition Behavior

- View transitions: no animation — instant swap via state change. Keep it fast.
- Tab transitions: instant swap
- Account selection in sidebar: instant right panel swap
- Copy confirmation: 2 second timeout then reset — no animation needed
- Status dot pulse: CSS animation only — no JS timers for visual state

---

*Frontend Specification version 1.0 — Pipeline Intelligence Engine Hackathon Build*
