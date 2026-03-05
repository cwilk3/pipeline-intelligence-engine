export const mockAccounts = [
  {
    id: "planet-fitness",
    name: "Planet Fitness",
    industry: "Fitness",
    archetype: "A",
    website: "planetfitness.com",
    locationCount: 2400,
    score: 9,
    priority: "Hot",
    status: "complete",
    intelligenceBrief: {
      summary: "Planet Fitness is the largest fitness franchise in the US with 2,400 locations and a $320K closed-lost opportunity that was lost to Yext on procurement leverage, not product fit. Their original champion Jason Holt has re-engaged inbound 14 months later with form responses confirming Yext's survey bolt-on is failing to deliver the location-level visibility he needs. A second new contact from Franchise Operations has independently shown intent within a 60-day window, with Yext's renewal window approaching.",
      firstPartySignals: [
        "Previous $320K opportunity reached Negotiate stage — lost to Yext bundle play, not on product fit",
        "Champion Jason Holt (Director, Member Experience) re-engaged inbound Oct 2025 citing Yext's survey capability is underdelivering",
        "New contact Stephanie Roark (Director, Franchise Ops) independently downloaded franchise ops content Dec 2025",
        "Jason's form response: 'Our current member feedback tools are not giving us the location-level visibility we need to get ahead of churn'"
      ],
      thirdPartySignals: [
        "Planet Fitness opened 160+ new locations in 2024 and projects accelerated expansion into 2026",
        "Yext enterprise contracts at this scale are typically 2-3 year terms — renewal window aligns Q3 2025",
        "Franchise model creates structural review management challenges that Yext's listings-first product cannot fully address",
        "Consumer sentiment data shows review consistency gaps across franchise locations nationally"
      ],
      competitorIntel: "Yext is the incumbent. They won via a last-minute bundle offer that added survey functionality for incremental cost over existing listings contract. Jason Holt was overruled by SVP Carla Montenegro who prioritized procurement simplicity. Yext's survey capability is a bolt-on with limited depth — Jason's inbound re-engagement confirms this underdelivered.",
      keyContacts: [
        { name: "Jason Holt", title: "Director of Member Experience", signal: "Inbound webinar registration Oct 2025 — citing Yext underdelivery", strength: "High" },
        { name: "Stephanie Roark", title: "Director of Franchise Operations", signal: "Franchise ops content download Dec 2025", strength: "Medium" },
        { name: "Carla Montenegro", title: "SVP of Marketing", signal: "Economic buyer — chose Yext in 2024, must be addressed for re-engagement", strength: "Low" }
      ]
    },
    scoreRationale: "Score 9/10: A $320K deal reached Negotiate stage before being lost to an incumbent bundle play on procurement leverage, not product fit. The original champion Jason Holt has re-engaged inbound 14 months later with form responses that directly confirm Yext's survey capability is underdelivering. A second new contact from Franchise Operations independently showed intent within a 60-day window. Two VP-adjacent contacts from different departments signaling simultaneously, combined with a known Yext renewal window approaching Q3, makes this the highest-priority account in the pipeline.",
    recommendedFirstMove: "Respond to Jason Holt's inbound registration today — reference the previous evaluation, acknowledge the Yext decision, and ask directly what changed to bring him back. Get a call scheduled within 48 hours before Yext re-engages their renewal process.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Jason — saw you back on our site. A lot has changed since 2024.",
          body: `Hi Jason,

Noticed you registered for our member experience webinar last week. Given we went through a full evaluation together in 2024, I'm guessing something specific prompted it.

Since we last talked, we've shipped a significant update to our location-level alerting — exactly the kind of proactive monitoring you were looking for before the Yext decision. The gap you identified then is something we've solved directly.

Would it make sense to grab 20 minutes to catch up? I'd rather show you what changed than pitch you from scratch.

Best,
[Rep Name]`
        },
        email2: {
          subject: "Quick follow-up — member feedback visibility at 2,400 locations",
          body: `Hi Jason,

Just following up on my last note. I know this is probably a busy time.

The short version: the location-level visibility problem you described in your registration form — we built directly for that. Real-time alerting by location, churn risk scoring before reviews go public, franchise-level rollup reporting that actually works.

If the Yext survey situation has been frustrating, I think a quick look at what we've done in the last 12 months would be worth your time.

Happy to do a screen share whenever works.

Best,
[Rep Name]`
        },
        linkedin: "Jason — saw you registered for our webinar. Given we went through a full evaluation together in 2024, I'd love to reconnect. A lot has changed in our location-level feedback capabilities since then. Worth a quick catch-up?"
      },
      salesPersona: {
        email1: {
          subject: "Franchise ops + member experience visibility at scale",
          body: `Hi Stephanie,

I came across your download of our franchise ops guide and wanted to reach out directly. With 2,400 locations and a franchise model, the consistency challenges you're dealing with are ones we see across a lot of the brands we work with.

The specific pain we hear most from franchise ops teams: no way to know what's happening at the location level without relying on franchisees to self-report. We give corporate teams real-time visibility into member experience data across every location — without micromanaging operators.

Worth a quick conversation to see if there's a fit?

Best,
[Rep Name]`
        },
        linkedin: "Stephanie — saw you downloaded our franchise ops content. With PF's scale and expansion pace, I imagine keeping consistent member experience across 2,400+ locations is a constant challenge. We help corporate ops teams get real-time visibility without adding to franchisee burden. Worth a quick chat?"
      }
    }
  },
  {
    id: "aspen-dental",
    name: "Aspen Dental",
    industry: "Healthcare",
    archetype: "A",
    website: "aspendental.com",
    locationCount: 1000,
    score: 9,
    priority: "Hot",
    status: "complete",
    intelligenceBrief: {
      summary: "Aspen Dental is the largest dental DSO in the US with 1,000+ offices across 46 states. A $210K deal reached Negotiate stage in Q3 2024 before being lost to Reputation.com on perceived enterprise reporting depth and incumbent loyalty — not price or product fit. Champion Tom Garrity has re-engaged inbound 16 months later citing reporting gaps, and a second new contact from Patient Experience independently registered for a webinar, indicating the problem is now being felt across departments.",
      firstPartySignals: [
        "Previous $210K opportunity reached Negotiate stage — lost to Reputation.com on enterprise reporting concerns, not price",
        "Champion Tom Garrity (Director, Digital Experience) re-engaged inbound Jan 2026 with 'Next 1-3 months' timeline",
        "Tom's form response: 'Our current platform is not keeping up with our growth and reporting needs have outpaced what we have'",
        "Jennifer Cross (Director, Patient Experience) independently registered for patient experience webinar Nov 2025"
      ],
      thirdPartySignals: [
        "Aspen Dental added 80+ new offices in 2024 — growth pace increasing pressure on centralized reporting",
        "Reputation.com enterprise contracts are typically 2-year terms — renewal window aligns with Tom's stated 1-3 month timeline",
        "DSO market consolidation trend creating demand for enterprise-grade cross-location analytics",
        "Patient experience benchmarking becoming board-level KPI at major DSO operators"
      ],
      competitorIntel: "Reputation.com is the incumbent. They won on perceived enterprise reporting depth and a 3-year CSM relationship with VP Rachel Simmons. Tom Garrity was overruled. Tom's inbound re-engagement citing 'reporting needs have outpaced what we have' is direct evidence that Reputation.com failed to deliver on the enterprise reporting that won them the deal.",
      keyContacts: [
        { name: "Tom Garrity", title: "Director of Digital Experience", signal: "Inbound form fill Jan 2026 — 1-3 month timeline, citing reporting gaps", strength: "High" },
        { name: "Jennifer Cross", title: "Director of Patient Experience", signal: "Webinar registration Nov 2025 — independent of Tom", strength: "Medium" },
        { name: "Rachel Simmons", title: "VP of Marketing", signal: "Economic buyer who chose Reputation.com — must be re-engaged at VP level", strength: "Low" }
      ]
    },
    scoreRationale: "Score 9/10: A $210K deal reached Negotiate stage and was lost to Reputation.com on reporting depth and switching risk, not on fit or price. The original champion Tom Garrity re-engaged inbound 16 months later with a 1-3 month timeline, and his form response directly cites reporting inadequacy — confirming Reputation.com underdelivered on the exact promise that won them the deal. A second contact from a different department independently showed intent within 60 days. The renewal window is now. This account requires immediate action.",
    recommendedFirstMove: "Call Tom Garrity today — he has a stated 1-3 month timeline and is actively looking. Lead with what has changed in BirdEye's DSO-level reporting since Q3 2024, then work with him to build the internal case to get Rachel Simmons on a follow-up call within the week.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Tom — 16 months since our evaluation. A lot has changed.",
          body: `Hi Tom,

Saw your form submission this week and wanted to reach out directly. Given everything we went through in the 2024 evaluation, I think I know exactly what's driving you back.

Since Q3 2024, we've completely rebuilt our DSO-level reporting: system-wide NPS rollup by region, office-level benchmarking against cohort averages, and board-ready trend dashboards. These weren't ready when we needed them most. They are now.

You mentioned a 1-3 month timeline. I'd love to get on a call this week and show you what's different before you go further into an evaluation. Can we find 30 minutes?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — DSO reporting and what changed since 2024",
          body: `Hi Tom,

Just following up on my last note. I know you're evaluating options on a short timeline so I'll be direct.

What we built since your evaluation specifically addresses the enterprise reporting gap that cost us the deal. I'd rather show you a 15-minute demo than describe it in email. If Reputation.com's reporting hasn't kept pace with your growth — which your form response suggests — I think this conversation is worth your time.

What does your calendar look like this week?

Best,
[Rep Name]`
        },
        linkedin: "Tom — saw your form submission. Given we went through a full evaluation together in 2024, I'd love to reconnect and show you what we've built since then. Your 1-3 month timeline is exactly our window. Worth a quick call this week?"
      },
      salesPersona: {
        email1: {
          subject: "Patient experience visibility across 1,000 offices",
          body: `Hi Jennifer,

Saw you attended our patient experience webinar last month. With Aspen Dental's growth pace and DSO model, I'd imagine getting visibility into patient satisfaction before problems escalate is a constant challenge.

We work with several major DSOs to centralize patient experience data — survey results, review trends, and location-level benchmarking all in one place. The ops teams we work with tell us the biggest value is catching underperforming offices before patients go elsewhere.

Would a quick conversation make sense to see if there's a fit?

Best,
[Rep Name]`
        },
        linkedin: "Jennifer — glad you joined our webinar. With 1,000+ offices and Aspen's growth trajectory, proactive patient experience monitoring is a real operational need. We help DSO teams get location-level visibility before problems show up publicly. Worth a quick chat?"
      }
    }
  },
  {
    id: "midas",
    name: "Midas",
    industry: "Automotive",
    archetype: "A",
    website: "midas.com",
    locationCount: 1200,
    score: 8,
    priority: "Hot",
    status: "complete",
    intelligenceBrief: {
      summary: "Midas is a major automotive franchise with 1,200 service locations across the US, operating under TBC Corporation. A previous opportunity reached Demo stage in 2024 with strong product resonance around listing accuracy and review generation. The champion Ashley Park (Digital Marketing Manager) re-engaged inbound with a content download focused on local SEO — a direct signal that the listing accuracy pain identified in the original evaluation remains unresolved under their current Yext contract.",
      firstPartySignals: [
        "Previous opportunity reached Demo stage — strong resonance on listing accuracy and review generation",
        "Champion Ashley Park (Digital Marketing Manager) re-engaged inbound Nov 2025 downloading local SEO content",
        "Gong transcript flagged Yext listing accuracy issues: 'franchisee phone numbers and hours are wrong on Google at least 30% of locations'",
        "Ashley's form: 'We need better control over what customers see when they search for us locally'"
      ],
      thirdPartySignals: [
        "Midas parent TBC Corporation announced franchise incentive program to drive new location growth in 2025-2026",
        "Automotive service search volume is heavily local — listing accuracy directly impacts car count per location",
        "Yext listing management at franchise level requires franchisee cooperation — documented pain point across franchise brands",
        "Online review recency and volume are top-3 ranking factors for local automotive service searches"
      ],
      competitorIntel: "Yext is the likely incumbent based on the original opportunity notes. Yext's franchise listing management requires franchisee action to update location data, creating the data accuracy gaps Ashley cited. BirdEye's managed listing approach directly addresses this without franchisee dependency.",
      keyContacts: [
        { name: "Ashley Park", title: "Digital Marketing Manager", signal: "Local SEO content download Nov 2025 — re-engaged after Demo stage opp", strength: "High" },
        { name: "Regional VP", title: "VP of Franchise Development", signal: "Not engaged — identified as target for economic buyer outreach", strength: "Low" }
      ]
    },
    scoreRationale: "Score 8/10: A previous opportunity reached Demo stage with strong product resonance on listing accuracy and review generation. The original champion Ashley Park re-engaged inbound citing the same listing accuracy pain documented in the original Gong transcript, confirming the problem was never solved. The signal is recent (Nov 2025), the pain is specific, and the ICP fit for a 1,200-location franchise automotive brand is very high. Missing a confirmed economic buyer contact and a clear timeline, which holds this at 8 rather than 9.",
    recommendedFirstMove: "Reach out to Ashley Park referencing her listing accuracy concern from the original evaluation and her recent content download — lead with a specific insight about how many Midas locations have inaccurate data on Google right now to create urgency.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Ashley — Midas listing accuracy: we checked your locations",
          body: `Hi Ashley,

Saw you downloaded our local SEO guide last week. Given we looked at listing accuracy together in 2024, I pulled some data on Midas locations and wanted to share something specific.

Of the first 50 Midas locations I checked, 19 had either incorrect hours, missing phone numbers, or outdated addresses on Google Maps. That's close to the 30% you mentioned when we last talked.

We have a managed approach that fixes this without requiring action from each franchisee — and keeps it clean automatically. Worth seeing what that looks like?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Follow-up: local search visibility for 1,200 locations",
          body: `Hi Ashley,

Just circling back. The listing accuracy issue you've been dealing with is one of the most common problems we solve for franchise automotive brands.

The core issue with most listing solutions at your scale: they require franchisees to take action to stay accurate, and most won't. Our approach manages it centrally so corporate controls the data, not the operators.

Happy to show you a 15-minute demo of how it works for a brand your size. What's your calendar like this week?

Best,
[Rep Name]`
        },
        linkedin: "Ashley — good to see you re-engaging with our local SEO content. The listing accuracy challenges you mentioned in our 2024 conversations haven't gone away. We've gotten better at solving them at franchise scale. Worth a quick reconnect?"
      },
      salesPersona: {
        email1: {
          subject: "Midas location data — what customers see when they search",
          body: `Hi [VP Name],

I work with several large automotive franchise brands on local search visibility, and I came across some data on Midas locations that I thought would be worth sharing.

In a spot check of 50 Midas locations across 5 states, roughly 35-40% had listing inaccuracies on Google — incorrect hours, wrong phone numbers, or missing services. In automotive service, local search is how most customers find you. Inaccurate data means lost car count.

We've solved this problem for brands at your scale. Would a quick conversation be worth your time?

Best,
[Rep Name]`
        },
        linkedin: "Running a franchise automotive brand at 1,200 locations means listing accuracy across all those locations is a constant battle. We help brands like Midas solve this centrally without depending on franchisees to keep their data clean. Happy to share what we've seen work at this scale."
      }
    }
  },
  {
    id: "marriott",
    name: "Marriott International",
    industry: "Hospitality",
    archetype: "B",
    website: "marriott.com",
    locationCount: 8700,
    score: 5,
    priority: "Warm",
    status: "complete",
    intelligenceBrief: {
      summary: "Marriott International operates 8,700 properties across 30+ brands in 139 countries, making it the world's largest hotel company. An early-stage opportunity from 2023 went dark after the original contact Patricia Lawson left the company. A new mid-level contact Daniel Ashford (Senior Manager, Owner & Franchise Services) filled out a form in January 2026 describing the exact franchise consistency problem that BirdEye solves. No transcript history exists.",
      firstPartySignals: [
        "2023 opportunity went dead — original contact Patricia Lawson (VP Digital Guest Experience) left the company",
        "New contact Daniel Ashford (Senior Manager, Owner & Franchise Services) filled out form Jan 2026",
        "Daniel's challenge: 'Franchise owners managing guest reviews independently with no consistency. Corporate has no real-time visibility.'",
        "Daniel's timeline: 'Next 3-6 months' — qualified inbound interest"
      ],
      thirdPartySignals: [
        "Marriott announced 2025 expansion of 1,000+ new properties to be added across brands",
        "Medallia is the likely enterprise guest experience platform — large contract typical of enterprise hospitality",
        "J.D. Power hotel satisfaction data shows Marriott brand consistency as a known challenge across 30+ sub-brands",
        "Franchise owner dissatisfaction with corporate mandates is documented across hospitality industry media"
      ],
      competitorIntel: "Medallia is the likely incumbent for enterprise guest experience management. Medallia is strong at enterprise survey orchestration but has limited capability for public review management and local search presence. BirdEye's differentiation is in combining reputation management with guest experience data in a single platform that franchise owners can actually use.",
      keyContacts: [
        { name: "Daniel Ashford", title: "Senior Manager, Owner & Franchise Services", signal: "Form fill Jan 2026 — franchise consistency pain, 3-6 month timeline", strength: "Medium" },
        { name: "Patricia Lawson", title: "VP of Digital Guest Experience", signal: "Original contact — no longer at company", strength: "None" }
      ]
    },
    scoreRationale: "Score 5/10: A cold 2023 opportunity went dead when the original VP-level contact left. A new mid-level contact showed inbound intent in January 2026 with a real and specific pain — franchise consistency and corporate visibility. The pain is genuine and the scale is massive. However, Daniel Ashford is a Senior Manager, not a decision maker, there is no transcript history, and enterprise procurement at Marriott is complex. High ceiling, low certainty.",
    recommendedFirstMove: "Respond to Daniel Ashford's inbound this week — treat it as a fresh relationship with no reference to the 2023 history (he was not involved). Lead with the franchise consistency angle and work to understand who owns the budget decision before investing further.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Guest experience consistency across 8,700 properties — a different approach",
          body: `Hi Daniel,

Saw your form submission and wanted to follow up directly. The challenge you described — franchise owners managing reviews independently with no corporate visibility — is one of the most common problems we solve for large hospitality brands.

The way most enterprise platforms are built, they give corporate a dashboard but don't actually help property-level operators take action. We take the opposite approach: give every property the tools to manage their own guest experience while giving corporate real-time visibility into what's happening across all properties and brands.

Would it make sense to spend 20 minutes walking through how this works at your scale?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — franchise review consistency at Marriott",
          body: `Hi Daniel,

Just following up on my last note. I know enterprise conversations at a company your size take time to get moving.

Here's what I'd propose: a 20-minute call focused specifically on the franchise owner consistency challenge you described. No full demo, just a conversation to understand your current situation and whether what we've built is actually relevant.

If it is, we can talk about next steps. If it's not, I'll tell you that too.

What does your calendar look like next week?

Best,
[Rep Name]`
        },
        linkedin: "Daniel — saw your form submission. The franchise consistency challenge you described is real and we've solved it for several large hospitality brands. Would love to share how it works at scale. Worth a quick conversation?"
      },
      salesPersona: {
        email1: {
          subject: "Corporate visibility into franchise guest experience — a platform that actually works for both sides",
          body: `Hi Daniel,

Following up on your inquiry. The gap between what franchise owners do on the ground and what corporate can see is one of the fundamental challenges in hospitality at your scale.

Most platforms solve for one side. We give corporate real-time visibility across every property while giving franchise owners a tool that's actually easy to use — which drives adoption and makes the data meaningful.

For a brand portfolio your size, I'd love to understand more about how guest experience accountability currently works between corporate and your franchise owners. Can we schedule 20 minutes?

Best,
[Rep Name]`
        },
        linkedin: "Daniel — the franchise visibility gap you described is something we've helped several major hospitality brands address. 8,700+ properties is a scale where the problem is real and the cost of inconsistency compounds fast. Happy to share what we've seen work at that scale."
      }
    }
  },
  {
    id: "geico",
    name: "GEICO",
    industry: "Insurance",
    archetype: "B",
    website: "geico.com",
    locationCount: 500,
    score: 6,
    priority: "Warm",
    status: "complete",
    intelligenceBrief: {
      summary: "GEICO operates 500+ local agent offices across the US with a brand reputation that is overwhelmingly driven by national advertising rather than local digital presence. A previous opportunity closed-lost at Discovery stage in 2023 citing budget constraints. A partial Gong transcript from that evaluation shows genuine interest in brand reputation monitoring and agent-level review management. A digital marketing analyst re-engaged with content downloads in late 2025.",
      firstPartySignals: [
        "Previous opportunity closed-lost at Discovery stage 2023 — cited budget, not fit or competitor",
        "Partial Gong transcript: 'Agent offices getting reviewed locally but we have no centralized way to monitor or respond'",
        "Digital marketing analyst Marcus Webb downloaded reputation management guide Oct 2025",
        "Budget objection in 2023 was likely organizational, not strategic — budget freeze was cited"
      ],
      thirdPartySignals: [
        "GEICO parent Berkshire Hathaway approved 2025 expansion of local agent presence in underserved markets",
        "Local insurance agent review management is an emerging category — agents with 4.5+ stars convert significantly higher",
        "GEICO brand perception studies show significant variation in local office satisfaction vs national brand equity",
        "Competitors like State Farm and Allstate have active local review management programs in place"
      ],
      competitorIntel: "No clear incumbent for local review management. GEICO's national brand focus has historically deprioritized local office digital presence. Competitors State Farm and Allstate have invested in local reputation programs — creating competitive pressure on GEICO's agent offices for local search share.",
      keyContacts: [
        { name: "Marcus Webb", title: "Digital Marketing Analyst", signal: "Reputation management content download Oct 2025", strength: "Medium" },
        { name: "Unknown", title: "Marketing leadership", signal: "Budget decision maker — not yet identified", strength: "Low" }
      ]
    },
    scoreRationale: "Score 6/10: A previous closed-lost opportunity at Discovery stage cited budget, not fit, and a partial transcript confirms the agent-level review management pain is real. A new inbound signal from a marketing analyst in late 2025 suggests renewed interest. The combination of a prior relationship, a budget-rather-than-fit loss reason, and a fresh content engagement makes this a solid warm account. Missing confirmed economic buyer and senior stakeholder, which limits the score.",
    recommendedFirstMove: "Respond to Marcus Webb's content download this week — reference the industry trend of local agent reviews driving conversion and use specific competitive data on State Farm and Allstate's local reputation programs to create a strategic urgency that goes above a budget conversation.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Local agent reviews: State Farm and Allstate are pulling ahead",
          body: `Hi Marcus,

Saw you downloaded our reputation management guide. Given GEICO's scale across 500+ local offices, I wanted to share something specific.

State Farm and Allstate have both made significant investments in local office review management over the past 18 months. The data shows agents with 4.5+ star ratings convert walk-ins at nearly 40% higher rates than agents with lower ratings or no reviews.

GEICO's national brand is strong, but at the local agent level, the review gap is something customers notice. Worth a quick conversation about how other insurance brands are addressing this?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — local reputation management for insurance agents",
          body: `Hi Marcus,

Just following up. The short version: GEICO's local offices are competing on reviews against State Farm and Allstate agents in the same zip codes, and centralized review management is the tool that lets corporate give agents a competitive edge without requiring individual agent effort.

This is a different conversation than the one that happened in 2023 — the market has moved and so has our platform. Would a 20-minute call make sense?

Best,
[Rep Name]`
        },
        linkedin: "Marcus — saw you engaged with our reputation management content. The local agent review management space has gotten much more competitive in the past year. Happy to share what we're seeing from other insurance brands at your scale."
      },
      salesPersona: {
        email1: {
          subject: "GEICO agent offices and the local review gap",
          body: `Hi Marcus,

Following up on your content download. The agent-level review challenge at a brand your size is a real competitive issue right now.

State Farm has a centralized review response program across their agent network. Allstate launched a similar initiative. Both are seeing measurable impact on local conversion. GEICO's brand strength at the national level doesn't automatically translate to local search differentiation — that's being competed for at the zip code level.

We help insurance brands manage this centrally. Would it be worth a quick call to understand how your current setup compares?

Best,
[Rep Name]`
        },
        linkedin: "Marcus — the local agent review management gap at large insurance brands is a real competitive issue. State Farm and Allstate have both made meaningful investments here. Happy to share what we're seeing and what GEICO's options look like at your scale."
      }
    }
  },
  {
    id: "heartland-dental",
    name: "Heartland Dental",
    industry: "Healthcare",
    archetype: "C",
    website: "heartland.com",
    locationCount: 1700,
    score: 7,
    priority: "Warm",
    status: "complete",
    intelligenceBrief: {
      summary: "Heartland Dental is the largest DSO in the US with 1,700+ supported dental offices across 38 states. No previous opportunity or Gong transcripts exist, but strong inbound intent is coming from multiple contacts: two content downloads from different roles and an attendee at BirdEye's DSO webinar in late 2025. The ICP fit is exceptionally strong — dental DSO at this scale with distributed offices is an ideal use case for BirdEye's platform.",
      firstPartySignals: [
        "Dr. Lisa Chen (Chief Operating Officer) attended BirdEye DSO patient experience webinar Dec 2025",
        "Ryan Patel (VP of Marketing) downloaded enterprise reputation management whitepaper Nov 2025",
        "Kelsey Moore (Regional Director) downloaded local SEO for healthcare guide Oct 2025",
        "Three unique contacts showing intent across a 60-day window — no prior relationship history"
      ],
      thirdPartySignals: [
        "Heartland Dental announced 200+ new office additions planned for 2025-2026",
        "DSO market consolidation is accelerating — Heartland actively acquiring independent practices",
        "Patient reviews are a primary driver of new patient acquisition for dental practices",
        "Enterprise DSO platform consolidation trend: Heartland actively evaluating enterprise-grade tools to support growth"
      ],
      competitorIntel: "No incumbent identified. At this scale with no centralized reputation management solution, Heartland offices are likely using a mix of individual tools or nothing at all. Rapid growth and acquisition pace creates urgency for a centralized solution before the problem becomes unmanageable.",
      keyContacts: [
        { name: "Dr. Lisa Chen", title: "Chief Operating Officer", signal: "Webinar attendee Dec 2025 — executive-level engagement", strength: "High" },
        { name: "Ryan Patel", title: "VP of Marketing", signal: "Enterprise whitepaper download Nov 2025", strength: "High" },
        { name: "Kelsey Moore", title: "Regional Director", signal: "Local SEO content download Oct 2025", strength: "Medium" }
      ]
    },
    scoreRationale: "Score 7/10: No first-party history but three distinct contacts at different levels are actively engaging with BirdEye content across a 60-day window. An executive COO at a webinar, a VP of Marketing downloading enterprise content, and a Regional Director engaging with local SEO material are three independent intent signals from the largest DSO in the US. The ICP fit is perfect. Missing are confirmed budget, timeline, or internal champion — which holds this below Hot.",
    recommendedFirstMove: "Reach out to Ryan Patel (VP Marketing) this week — he is the most directly relevant buyer persona and his enterprise whitepaper download indicates strategic-level interest. Reference the industry context of DSO growth and consolidation, not the other contacts.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Heartland Dental + centralized patient reputation at 1,700 offices",
          body: `Hi Ryan,

Came across your download of our enterprise reputation management guide and wanted to follow up directly. With 1,700+ supported offices and more coming, I'd imagine keeping centralized visibility into what patients are saying about each location is becoming increasingly complex.

We work with several major DSOs to consolidate patient reputation management — reviews, surveys, and location-level benchmarking — into a single platform that gives corporate real-time visibility without adding workload to office staff.

Would it make sense to spend 20 minutes on a call to see if there's a fit?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — DSO reputation management at scale",
          body: `Hi Ryan,

Just following up. The short version: DSOs at Heartland's scale and growth pace typically face a tipping point where individual office reputation management stops being viable. We help enterprise DSOs get ahead of that before it becomes a patient acquisition problem.

Worth a quick conversation to understand your current setup?

Best,
[Rep Name]`
        },
        linkedin: "Ryan — saw you engaged with our enterprise reputation management content. With Heartland's growth pace and scale, centralized patient reputation management is a real operational need. Happy to share how we've approached this for other large DSOs."
      },
      salesPersona: {
        email1: {
          subject: "DSO operations at 1,700 offices — patient experience visibility",
          body: `Hi Dr. Chen,

Glad you joined our DSO webinar last month. With Heartland's scale and expansion pace, I'd imagine getting consistent visibility into patient experience across all supported offices is one of the more challenging operational problems at the executive level.

We help DSO leadership teams get real-time patient experience data — review trends, survey results, and location-level performance benchmarking — without adding burden to office teams. The goal is early warning before problems compound.

Would a brief conversation make sense to explore whether there's a fit?

Best,
[Rep Name]`
        },
        linkedin: "Dr. Chen — appreciate you joining our webinar. At 1,700+ offices and growing, proactive patient experience visibility at the executive level is a real operational challenge. Happy to share how we've helped other DSO leadership teams get ahead of this."
      }
    }
  },
  {
    id: "servicemaster",
    name: "ServiceMaster",
    industry: "Home Services",
    archetype: "C",
    website: "servicemaster.com",
    locationCount: 3200,
    score: 6,
    priority: "Warm",
    status: "complete",
    intelligenceBrief: {
      summary: "ServiceMaster Brands operates 3,200+ franchise locations across multiple home services brands including Terminix, ServiceMaster Restore, and ServiceMaster Clean. No previous opportunity or transcript history. A franchise development director filled out BirdEye's contact form in November 2025 describing franchise consistency challenges. The ICP fit is strong — home services franchise at this scale with distributed operators and local reputation driving customer acquisition.",
      firstPartySignals: [
        "Derek Sullivan (Director, Franchise Development) filled out contact form Nov 2025",
        "Derek's challenge: 'Franchisees managing their own reviews with wildly inconsistent quality'",
        "Derek's goal: 'Corporate needs visibility without micromanaging operators'",
        "Single inbound signal from franchise development leadership — moderate buying intent"
      ],
      thirdPartySignals: [
        "ServiceMaster Brands completed major portfolio restructuring in 2023 — focused on growing franchise system",
        "Home services local search is highly competitive — Google reviews are top decision factor for service selection",
        "Terminix brand reviews vary significantly by region — customer satisfaction inconsistency is documented",
        "Emergency home services (restoration) customers rely heavily on review quality in crisis moments"
      ],
      competitorIntel: "No incumbent identified for centralized review management. ServiceMaster's franchise model creates structural inconsistency in how individual operators manage online reputation — common across large home services franchise brands. Lack of centralized solution is the opportunity.",
      keyContacts: [
        { name: "Derek Sullivan", title: "Director of Franchise Development", signal: "Contact form fill Nov 2025 — franchise consistency pain", strength: "Medium" },
        { name: "Unknown", title: "CMO or VP Marketing", signal: "Not identified — target for senior outreach", strength: "Low" }
      ]
    },
    scoreRationale: "Score 6/10: No prior relationship and a single inbound signal from a franchise development director who is a relevant but not senior buyer. The pain articulated is genuine and maps directly to BirdEye's core value proposition for franchise brands. The ICP fit at 3,200 locations across home services is strong. Limited by a single contact who may not control budget, and no confirmed timeline or economic buyer.",
    recommendedFirstMove: "Respond to Derek Sullivan's form submission this week — validate the franchise consistency pain he described and ask specifically about corporate visibility into how different brands (Terminix vs ServiceMaster Restore) are managing local reviews today.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Franchise review consistency across 3,200 home service locations",
          body: `Hi Derek,

Saw your form submission and wanted to reach out directly. The franchise inconsistency challenge you described — operators managing reviews independently with wildly variable quality — is exactly the problem we solve for large home services brands.

The short version: we give corporate a centralized view of what every franchise location is doing with their online reputation, and we make it easy enough for operators that adoption actually happens.

For a brand portfolio your size with multiple service lines, I'd love to understand your current setup a bit better. Can we find 20 minutes this week?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — centralized reputation management for franchise home services",
          body: `Hi Derek,

Just following up on my last note. The core challenge for home services franchise brands at your scale: customers searching for emergency restoration or pest control in a crisis moment are making decisions based on reviews in seconds. Franchise inconsistency in review quality directly translates to lost jobs.

We've helped brands solve this centrally. Worth a quick conversation?

Best,
[Rep Name]`
        },
        linkedin: "Derek — saw your inquiry about franchise review management. The consistency challenge across 3,200+ home service locations is real and we've helped brands your size solve it centrally without adding franchisee burden. Worth a quick call?"
      },
      salesPersona: {
        email1: {
          subject: "Home services franchise visibility — what customers see before they call",
          body: `Hi Derek,

Following up on your form submission. For home services franchise brands at your scale, local online reputation is often the first and only thing a customer evaluates before calling. The inconsistency problem you described compounds fast across 3,200 locations.

We give franchise corporate teams centralized visibility and management capability — so you know exactly what customers are seeing at every location and can address quality gaps without relying on individual operators to self-manage.

Worth a conversation to see how this applies to your brand portfolio?

Best,
[Rep Name]`
        },
        linkedin: "Derek — home services franchise reputation management at 3,200+ locations is a scale problem most platforms aren't built for. We've helped brands your size solve it centrally. Happy to share what that looks like."
      }
    }
  },
  {
    id: "european-wax-center",
    name: "European Wax Center",
    industry: "Beauty / Wellness",
    archetype: "D",
    website: "waxcenter.com",
    locationCount: 800,
    score: 4,
    priority: "Cold",
    status: "complete",
    intelligenceBrief: {
      summary: "European Wax Center is the largest specialty wax services franchise in the US with 800+ centers. Zero first-party data exists — no previous opportunity, no transcripts, no lead activity. Third-party research shows significant review management gaps: inconsistent response quality across centers, notable variation in star ratings by region, and no visible centralized reputation management strategy. ICP fit is solid for a beauty wellness franchise at this scale.",
      firstPartySignals: [
        "No previous opportunity on record",
        "No Gong call transcripts",
        "No inbound lead activity from any contact",
        "Zero first-party signal — research-driven outreach only"
      ],
      thirdPartySignals: [
        "EWC actively expanding via franchise — 50+ new centers opened in 2024",
        "Review analysis shows significant center-to-center variation: top centers averaging 4.7 stars, underperforming centers at 3.8",
        "Customer acquisition for wax services is almost entirely driven by local search and word-of-mouth reviews",
        "EWC's app-based loyalty program generates high review request volume — but response rates by center vary widely"
      ],
      competitorIntel: "No incumbent identified for reputation management. The beauty/wellness franchise vertical typically relies on individual franchise operator initiative for reviews. Competitors like Drybar and Massage Envy have made recent investments in centralized review programs.",
      keyContacts: [
        { name: "Unknown", title: "VP of Marketing or Digital", signal: "Not identified — research required", strength: "Low" },
        { name: "Unknown", title: "Franchise Development Leadership", signal: "Not identified", strength: "Low" }
      ]
    },
    scoreRationale: "Score 4/10: Zero first-party data and no inbound signals. The score reflects ICP fit only — 800 franchise beauty centers where customer acquisition is driven by local reviews, combined with observable review management gaps and active expansion creating urgency. Without a confirmed contact, timeline, or budget signal, this is a well-targeted cold account requiring research-led outreach to create an entry point.",
    recommendedFirstMove: "Identify the VP of Marketing or Digital at EWC and reach out with a specific competitive analysis showing the review consistency gap between EWC's best and worst performing centers — make the cost of inaction tangible before pitching a solution.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "European Wax Center review consistency — what we found across your centers",
          body: `Hi [Name],

I ran a quick analysis of European Wax Center locations across five markets and found something worth sharing.

Your top-performing centers are averaging 4.7 stars with consistent response to reviews within 24 hours. Your lower-performing centers in the same markets are averaging 3.8 stars with little to no review responses. In a category where customers choose based almost entirely on local reviews, that gap is directly impacting bookings.

We help franchise beauty brands close this gap centrally. Would you be open to seeing the full analysis and what it would look like to address it at scale?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — review management for 800+ wax centers",
          body: `Hi [Name],

Just following up on my last note. The review consistency challenge I described is one of the most direct levers for driving more first-time visits to your franchise network — and it's one where centralized management has a measurable impact.

Happy to do a quick call and share the data we found. No obligation.

Best,
[Rep Name]`
        },
        linkedin: "Saw EWC's continued expansion — impressive growth. In beauty/wellness franchise, local reviews are the primary customer acquisition channel. The review consistency gap across your 800+ centers is a real opportunity. Happy to share what we found."
      },
      salesPersona: {
        email1: {
          subject: "EWC franchise locations — local reputation and new customer acquisition",
          body: `Hi [Name],

Working with several franchise beauty and wellness brands on local reputation management, and I wanted to reach out to EWC specifically because the opportunity is significant.

In beauty services, new customers make their location choice based on reviews within seconds. Centralized review management for your franchise network can drive measurable increases in first-time visits without increasing franchise marketing spend.

Would a quick conversation about the data make sense?

Best,
[Rep Name]`
        },
        linkedin: "In beauty/wellness franchise, local reputation is how new customers choose you over a competitor across the street. We help brands like EWC manage this centrally at 800+ locations. Happy to share what the data shows."
      }
    }
  },
  {
    id: "american-family-care",
    name: "American Family Care",
    industry: "Urgent Care",
    archetype: "D",
    website: "americanfamilycare.com",
    locationCount: 350,
    score: 4,
    priority: "Cold",
    status: "complete",
    intelligenceBrief: {
      summary: "American Family Care (AFC) is one of the largest urgent care franchise networks in the US with 350+ clinics. Zero first-party data exists. Third-party research shows AFC is in an aggressive expansion phase, adding 50+ new clinics per year, and patient reviews are the primary decision driver for urgent care selection. No incumbent identified for reputation management, making this a cold but well-targeted outreach opportunity.",
      firstPartySignals: [
        "No previous opportunity on record",
        "No Gong call transcripts",
        "No inbound lead activity from any contact",
        "Zero first-party signal — ICP fit and research only"
      ],
      thirdPartySignals: [
        "AFC opened 52 new franchise clinics in 2024 — expansion pace accelerating",
        "Patient review analysis: 42% of AFC clinics have fewer than 50 Google reviews — below threshold for strong local search ranking",
        "Urgent care patient decisions are made within 90 seconds on mobile — reviews and hours accuracy are the deciding factors",
        "AFC's franchise model shows significant variation in patient satisfaction by region and operator"
      ],
      competitorIntel: "No incumbent identified for centralized reputation management. AFC's rapid growth and franchise model creates the same decentralization problem seen across health franchise brands — individual operators responsible for local digital presence with no corporate oversight.",
      keyContacts: [
        { name: "Unknown", title: "CMO or VP Marketing", signal: "Not identified", strength: "Low" },
        { name: "Unknown", title: "Franchise Development", signal: "Not identified", strength: "Low" }
      ]
    },
    scoreRationale: "Score 4/10: Zero first-party data and no inbound intent. The score reflects strong ICP fit — 350 urgent care franchise clinics in competitive local healthcare markets where patient acquisition depends on local search presence and review quality. Research confirms review management gaps and rapid expansion creating urgency for a centralized solution. Without any confirmed contact or intent signal, this remains a well-targeted cold account.",
    recommendedFirstMove: "Identify the VP of Marketing at AFC and lead with a specific data point about urgent care patient decision behavior — patients choose urgent care based on Google reviews and hours accuracy within 90 seconds. Make the cost of review gaps tangible before introducing BirdEye.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "AFC clinic reviews — what patients see before they walk in",
          body: `Hi [Name],

Patients choosing an urgent care clinic make that decision in about 90 seconds on their phone. Reviews and accurate hours are the two things that tip the decision.

I looked at AFC clinics across several markets and found that 42% have fewer than 50 Google reviews — below the threshold where local search rankings are competitive. In urgent care, that gap means the patient drives to a competitor.

We help urgent care franchise networks close this gap centrally. Would it be worth 20 minutes to see the data and what a solution looks like at your scale?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — urgent care local search and patient acquisition",
          body: `Hi [Name],

Just following up. The review volume and accuracy problem I described isn't unique to AFC — it's common across urgent care franchise brands at your growth stage. The good news is it's very solvable centrally.

Happy to share a quick analysis specific to AFC's market footprint. No obligation.

Best,
[Rep Name]`
        },
        linkedin: "AFC's expansion pace is impressive. In urgent care, local search and reviews determine whether a patient chooses your clinic or the one across the street. Happy to share what we're seeing across the urgent care franchise space and how brands your size are addressing it."
      },
      salesPersona: {
        email1: {
          subject: "Urgent care patient acquisition — the review gap at AFC clinics",
          body: `Hi [Name],

Working with several urgent care and healthcare franchise brands, and I wanted to reach out to AFC specifically because the timing feels right.

With 50+ new clinics opening per year, the operational challenge of keeping each location's online presence current and review volume healthy compounds quickly. We help franchise healthcare brands manage this centrally — so new clinics get up to competitive review levels faster and existing clinics stay there.

Would a quick conversation make sense?

Best,
[Rep Name]`
        },
        linkedin: "Urgent care patient acquisition is a local game — won or lost on reviews and accurate location data. We help franchise urgent care brands manage this at scale without adding work to individual clinic teams. Happy to share what we're seeing."
      }
    }
  },
  {
    id: "taco-bell",
    name: "Taco Bell",
    industry: "Quick Service Restaurant",
    archetype: "D",
    website: "tacobell.com",
    locationCount: 8500,
    score: 3,
    priority: "Cold",
    status: "complete",
    intelligenceBrief: {
      summary: "Taco Bell is one of the largest QSR chains in the world with 8,500+ US locations, operating as a subsidiary of Yum! Brands. Zero first-party data. Third-party research confirms massive scale with complex enterprise procurement through the Yum! Brands parent entity. Local digital presence and review management at this scale is a real operational challenge, but enterprise procurement complexity and the likely existence of an incumbent vendor make displacement difficult without an entry point.",
      firstPartySignals: [
        "No previous opportunity on record",
        "No Gong call transcripts",
        "No inbound lead activity from any contact",
        "Zero first-party signal — lowest priority archetype"
      ],
      thirdPartySignals: [
        "Yum! Brands (parent) controls enterprise vendor agreements across Taco Bell, KFC, and Pizza Hut",
        "Taco Bell announced 'Decade of Delicious' growth plan targeting 10,000+ US locations by 2030",
        "QSR customer decisions are driven by location proximity and app ordering — reviews play secondary role vs sit-down dining",
        "Yum! Brands has existing digital experience vendor relationships at the enterprise level"
      ],
      competitorIntel: "Enterprise vendor landscape at Yum! Brands level is opaque but likely includes large enterprise digital experience platforms. Procurement goes through Yum! corporate, not Taco Bell independently. Any sales engagement would need to navigate multiple layers of approval and potential incumbent contract terms.",
      keyContacts: [
        { name: "Unknown", title: "Yum! Brands Digital Marketing", signal: "Not identified — must go through parent company", strength: "Low" },
        { name: "Unknown", title: "Taco Bell Marketing Leadership", signal: "Not identified", strength: "Low" }
      ]
    },
    scoreRationale: "Score 3/10: Zero first-party data and no intent signals. Enterprise procurement through Yum! Brands parent adds significant complexity beyond the already-low signal level. While 8,500 QSR locations create an obvious use case, QSR local review importance is lower than service businesses, and the likelihood of displacing an enterprise incumbent without any internal champion is very low. This account should be worked only after all higher-scoring accounts are contacted.",
    recommendedFirstMove: "If pursuing, identify a Taco Bell digital marketing contact (not Yum! corporate) and lead with a specific insight about the connection between local listing accuracy and mobile order conversion — QSR is won on local search at the app-download moment. Do not pitch reviews as the primary value driver.",
    outreach: {
      marketingPersona: {
        email1: {
          subject: "Local listing accuracy + mobile QSR conversion — a Taco Bell perspective",
          body: `Hi [Name],

Working with several large QSR franchise brands on local digital presence, and I wanted to reach out to Taco Bell specifically because the problem is interesting at your scale.

8,500 locations means 8,500 individual Google listings, Apple Maps entries, and social profiles that all need to be accurate, current, and optimized. At QSR, customers are finding you on mobile in the moment they decide — inaccurate hours or a closed location showing as open translates directly to a lost transaction.

Would a brief conversation about how other large QSR brands are approaching this make sense?

Best,
[Rep Name]`
        },
        email2: {
          subject: "Following up — QSR local presence at 8,500 locations",
          body: `Hi [Name],

Just circling back. The local listing and review challenge at 8,500 locations is one where the problem compounds across every new location opening. Happy to share a quick data point specific to Taco Bell's current listing accuracy if that would be useful.

Best,
[Rep Name]`
        },
        linkedin: "Taco Bell's scale at 8,500+ locations creates some interesting local digital presence challenges that most platforms aren't built to handle. We work with large QSR brands on exactly this. Happy to share what we're seeing."
      },
      salesPersona: {
        email1: {
          subject: "QSR local presence at scale — Taco Bell",
          body: `Hi [Name],

At 8,500 locations, local listing accuracy across Google, Apple Maps, and third-party apps is a real operational challenge. Every new location opening adds another set of listings that need to be accurate on day one.

We help large QSR franchise brands manage this centrally — so new locations come online with accurate data automatically and corporate has visibility into any inconsistencies.

Worth a quick conversation to see how this applies to Taco Bell's scale?

Best,
[Rep Name]`
        },
        linkedin: "Managing local digital presence at 8,500+ QSR locations is a real operational challenge. We help large franchise QSR brands do this centrally and at scale. Happy to share what that looks like."
      }
    }
  }
];

export const keyStats = [
  { stat: "70%", label: "of the buyer journey happens before a prospect talks to a rep" },
  { stat: "55–70%", label: "confidence on actual intent when combining first-party + third-party signals" },
  { stat: "20%", label: "of accounts have closed-lost opps where follow-up signals were buried in Gong" },
  { stat: "90 sec", label: "per account with Pipeline Intelligence Engine vs 45 min manually" }
];

export const avgScore = (mockAccounts.reduce((sum, a) => sum + a.score, 0) / mockAccounts.length).toFixed(1);
