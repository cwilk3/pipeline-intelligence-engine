import { useState } from 'react'

const priorityConfig = {
  Hot: {
    pill: 'bg-editorial-hotBg text-editorial-hot border border-editorial-hotBorder',
    score: 'text-editorial-hot',
    scoreBg: 'bg-editorial-hotBg',
    dot: 'bg-editorial-hot',
    border: 'border-editorial-hotBorder',
    accent: 'bg-editorial-hotBg',
  },
  Warm: {
    pill: 'bg-editorial-warmBg text-editorial-warm border border-editorial-warmBorder',
    score: 'text-editorial-warm',
    scoreBg: 'bg-editorial-warmBg',
    dot: 'bg-editorial-warm',
    border: 'border-editorial-warmBorder',
    accent: 'bg-editorial-warmBg',
  },
  Cold: {
    pill: 'bg-editorial-coldBg text-editorial-cold border border-editorial-coldBorder',
    score: 'text-editorial-cold',
    scoreBg: 'bg-editorial-coldBg',
    dot: 'bg-editorial-cold',
    border: 'border-editorial-coldBorder',
    accent: 'bg-editorial-coldBg',
  },
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className={`text-xs font-sans px-3 py-1.5 rounded-lg border transition-all duration-150 ${
        copied
          ? 'bg-editorial-greenBg text-editorial-green border-green-200'
          : 'bg-editorial-bg3 text-editorial-muted border-editorial-border hover:text-editorial-indigo hover:border-editorial-indigo'
      }`}
    >
      {copied ? '✓ Copied' : 'Copy'}
    </button>
  )
}

function Card({ children, className = '' }) {
  return (
    <div className={`bg-white border border-editorial-border rounded-xl p-6 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <p className="font-sans text-editorial-muted text-xs font-semibold uppercase tracking-wider mb-3">{children}</p>
  )
}

function EmailCard({ email, label = 'Email' }) {
  const copyText = `Subject: ${email.subject}\n\n${email.body}`
  return (
    <div className="border border-editorial-border rounded-xl overflow-hidden mb-4">
      <div className="flex items-center justify-between px-4 py-3 border-b border-editorial-border bg-editorial-bg2">
        <span className="font-sans text-editorial-muted text-xs font-semibold uppercase tracking-wide">{label}</span>
        <CopyButton text={copyText} />
      </div>
      <div className="px-4 py-3 border-b border-editorial-border bg-white">
        <p className="font-sans font-semibold text-editorial-text text-sm">{email.subject}</p>
      </div>
      <div className="px-4 py-4 bg-white">
        <pre className="font-sans text-editorial-text text-sm whitespace-pre-wrap leading-relaxed">{email.body}</pre>
      </div>
    </div>
  )
}

function LinkedInCard({ message, label = 'LinkedIn' }) {
  return (
    <div className="border border-editorial-border rounded-xl overflow-hidden mb-4">
      <div className="flex items-center justify-between px-4 py-3 border-b border-editorial-border bg-editorial-bg2">
        <span className="font-sans text-editorial-muted text-xs font-semibold uppercase tracking-wide">{label}</span>
        <CopyButton text={message} />
      </div>
      <div className="px-4 py-4 bg-white">
        <p className="font-sans text-editorial-text text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  )
}

export default function AccountDetail({ account, onBack }) {
  const [tab, setTab] = useState('intelligence')
  const p = priorityConfig[account.priority]

  const tabs = [
    { id: 'intelligence', label: 'Intelligence Brief' },
    { id: 'score', label: 'Score & Rationale' },
    { id: 'marketing', label: 'Marketing Outreach' },
    { id: 'sales', label: 'Sales Outreach' },
  ]

  return (
    <div className="min-h-screen bg-editorial-bg2">
      {/* Nav */}
      <nav className="bg-white border-b border-editorial-border px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="font-sans text-editorial-muted text-sm hover:text-editorial-indigo transition-colors flex items-center gap-1"
          >
            ← Back
          </button>
          <span className="text-editorial-border">|</span>
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-editorial-indigo text-xl">Pipeline</span>
            <span className="font-serif font-bold text-editorial-text text-xl">Intelligence</span>
          </div>
        </div>
        <span className="font-sans text-editorial-muted text-xs">Falcon Sprint · BirdEye 2026</span>
      </nav>

      {/* Account Header */}
      <div className={`${p.accent} border-b ${p.border} px-8 py-8`}>
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-6">
          <div>
            <h1 className="font-serif font-bold text-4xl text-editorial-text mb-2">{account.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-sans text-editorial-muted text-sm">{account.website}</span>
              <span className="text-editorial-border">·</span>
              <span className="font-sans text-editorial-muted text-sm">{account.industry}</span>
              <span className="text-editorial-border">·</span>
              <span className="font-sans text-editorial-muted text-sm">{account.locationCount.toLocaleString()} locations</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-full ${p.scoreBg} border-2 ${p.border} flex flex-col items-center justify-center shadow-sm`}>
              <span className={`font-serif font-bold text-4xl ${p.score}`}>{account.score}</span>
            </div>
            <div>
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-sans font-semibold ${p.pill}`}>
                <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                {account.priority}
              </span>
              <p className="font-sans text-editorial-muted text-xs mt-1">Archetype {account.archetype}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-editorial-border sticky top-[73px] z-10">
        <div className="max-w-5xl mx-auto px-8">
          <div className="flex">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`
                  font-sans text-sm py-4 px-5 border-b-2 transition-all duration-150 -mb-px
                  ${tab === t.id
                    ? 'border-editorial-indigo text-editorial-indigo font-semibold'
                    : 'border-transparent text-editorial-muted hover:text-editorial-text'
                  }
                `}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-5xl mx-auto px-8 py-8">

        {tab === 'intelligence' && (
          <div className="space-y-5">
            <Card>
              <SectionTitle>Executive Summary</SectionTitle>
              <p className="font-sans text-editorial-text text-sm leading-relaxed">{account.intelligenceBrief.summary}</p>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card>
                <SectionTitle>First-Party Signals</SectionTitle>
                <ul className="space-y-3">
                  {account.intelligenceBrief.firstPartySignals.map((s, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-editorial-coldBg text-editorial-cold text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-sans font-bold">{i + 1}</span>
                      <span className="font-sans text-editorial-text text-sm leading-snug">{s}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <SectionTitle>Third-Party Research</SectionTitle>
                <ul className="space-y-3">
                  {account.intelligenceBrief.thirdPartySignals.map((s, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-editorial-stone mt-1 flex-shrink-0">→</span>
                      <span className="font-sans text-editorial-text text-sm leading-snug">{s}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card>
              <SectionTitle>Competitor Intelligence</SectionTitle>
              <p className="font-sans text-editorial-text text-sm leading-relaxed">{account.intelligenceBrief.competitorIntel}</p>
            </Card>

            <Card>
              <SectionTitle>Key Contacts</SectionTitle>
              <div className="space-y-3">
                {account.intelligenceBrief.keyContacts.map((c, i) => (
                  <div key={i} className="flex items-start gap-4 py-3 border-b border-editorial-border last:border-0">
                    <div className="w-8 h-8 rounded-full bg-editorial-bg3 flex items-center justify-center flex-shrink-0">
                      <span className="font-serif text-editorial-muted text-sm">{c.name[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-sans font-semibold text-editorial-text text-sm">{c.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-sans font-medium ${
                          c.strength === 'High' ? 'bg-editorial-hotBg text-editorial-hot' :
                          c.strength === 'Medium' ? 'bg-editorial-warmBg text-editorial-warm' :
                          c.strength === 'None' ? 'bg-editorial-bg3 text-editorial-muted' :
                          'bg-editorial-coldBg text-editorial-cold'
                        }`}>
                          {c.strength}
                        </span>
                      </div>
                      <p className="font-sans text-editorial-muted text-xs">{c.title}</p>
                      <p className="font-sans text-editorial-text text-xs mt-1 leading-snug">{c.signal}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'score' && (
          <div className="space-y-5">
            <div className={`${p.accent} border ${p.border} rounded-2xl p-10 text-center`}>
              <div className={`font-serif font-bold text-9xl ${p.score} mb-2`}>{account.score}</div>
              <div className={`font-sans font-semibold text-xl ${p.score} mb-1`}>{account.priority} Priority</div>
              <div className="font-sans text-editorial-muted text-sm">out of 10</div>
            </div>

            <Card>
              <SectionTitle>Why This Score</SectionTitle>
              <p className="font-sans text-editorial-text text-sm leading-relaxed">{account.scoreRationale}</p>
            </Card>

            <Card>
              <SectionTitle>Recommended First Move</SectionTitle>
              <div className="border-l-4 border-editorial-indigo pl-4">
                <p className="font-sans text-editorial-text text-sm leading-relaxed">{account.recommendedFirstMove}</p>
              </div>
            </Card>

            <Card>
              <SectionTitle>Data Archetype</SectionTitle>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl ${p.scoreBg} flex items-center justify-center border ${p.border}`}>
                  <span className={`font-serif font-bold text-3xl ${p.score}`}>{account.archetype}</span>
                </div>
                <div>
                  <p className="font-sans font-semibold text-editorial-text text-sm">
                    {account.archetype === 'A' ? 'Rich History' :
                     account.archetype === 'B' ? 'Partial History' :
                     account.archetype === 'C' ? 'Cold with Intent' : 'Truly Cold'}
                  </p>
                  <p className="font-sans text-editorial-muted text-xs mt-0.5">
                    {account.archetype === 'A' ? 'Advanced opportunity + transcripts + active leads' :
                     account.archetype === 'B' ? 'Early/dead opportunity + limited signals' :
                     account.archetype === 'C' ? 'No history but active inbound intent signals' : 'Zero first-party data — research-driven only'}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {tab === 'marketing' && (
          <div>
            <div className="bg-editorial-coldBg border border-editorial-coldBorder rounded-xl px-5 py-3 mb-6 flex items-center gap-3">
              <span className="font-sans text-editorial-cold text-xs font-semibold uppercase tracking-wide">Persona:</span>
              <span className="font-sans text-editorial-text text-xs">Marketing / Digital Leader — Brand reputation, customer experience, review strategy</span>
            </div>
            <EmailCard email={account.outreach.marketingPersona.email1} label="Email 1 — Opener" />
            <EmailCard email={account.outreach.marketingPersona.email2} label="Email 2 — Follow Up" />
            <LinkedInCard message={account.outreach.marketingPersona.linkedin} label="LinkedIn Message" />
          </div>
        )}

        {tab === 'sales' && (
          <div>
            <div className="bg-editorial-warmBg border border-editorial-warmBorder rounded-xl px-5 py-3 mb-6 flex items-center gap-3">
              <span className="font-sans text-editorial-warm text-xs font-semibold uppercase tracking-wide">Persona:</span>
              <span className="font-sans text-editorial-text text-xs">Sales / Operations / Franchise Leader — Operational consistency, franchise visibility, revenue impact</span>
            </div>
            <EmailCard email={account.outreach.salesPersona.email1} label="Email 1 — Opener" />
            <LinkedInCard message={account.outreach.salesPersona.linkedin} label="LinkedIn Message" />
          </div>
        )}
      </div>
    </div>
  )
}