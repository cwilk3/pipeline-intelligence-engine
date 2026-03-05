import { useState } from 'react'

const priorityConfig = {
  Hot: {
    gradient: 'bg-gradient-hot',
    text: 'text-bold-hot',
    pill: 'bg-red-500/20 text-red-300 border border-red-500/30',
    dot: 'bg-bold-hot',
    glow: 'shadow-[0_0_40px_rgba(244,63,94,0.3)]',
    accent: 'border-red-500/30',
  },
  Warm: {
    gradient: 'bg-gradient-warm',
    text: 'text-bold-warm',
    pill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    dot: 'bg-bold-warm',
    glow: 'shadow-[0_0_40px_rgba(245,158,11,0.25)]',
    accent: 'border-amber-500/30',
  },
  Cold: {
    gradient: 'bg-gradient-cold',
    text: 'text-bold-cold',
    pill: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    dot: 'bg-bold-cold',
    glow: 'shadow-[0_0_40px_rgba(96,165,250,0.2)]',
    accent: 'border-blue-500/30',
  },
}

function CopyButton({ text, label = 'Copy' }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button
      onClick={handleCopy}
      className={`text-xs font-sans px-3 py-1.5 rounded-xl border transition-all duration-150 ${
        copied
          ? 'bg-bold-green/20 text-bold-green border-bold-green/40'
          : 'glass text-bold-muted border-bold-border hover:text-bold-purple hover:border-bold-purple/40'
      }`}
    >
      {copied ? '✓ Copied' : label}
    </button>
  )
}

function GlassCard({ children, className = '' }) {
  return (
    <div className={`glass rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  )
}

function SLabel({ children }) {
  return <p className="font-sans text-bold-muted text-xs uppercase tracking-widest mb-3 font-medium">{children}</p>
}

function EmailCard({ email, label }) {
  const copyText = `Subject: ${email.subject}\n\n${email.body}`
  return (
    <div className="glass rounded-2xl overflow-hidden mb-4 border border-bold-border">
      <div className="flex items-center justify-between px-5 py-3 border-b border-bold-border">
        <span className="font-sans text-bold-muted text-xs uppercase tracking-wider">{label}</span>
        <CopyButton text={copyText} />
      </div>
      <div className="px-5 py-3 border-b border-bold-border bg-white/[0.02]">
        <p className="font-sans font-semibold text-bold-text text-sm">{email.subject}</p>
      </div>
      <div className="px-5 py-4">
        <pre className="font-sans text-bold-text text-sm whitespace-pre-wrap leading-relaxed">{email.body}</pre>
      </div>
    </div>
  )
}

function LinkedInCard({ message, label }) {
  return (
    <div className="glass rounded-2xl overflow-hidden mb-4 border border-bold-border">
      <div className="flex items-center justify-between px-5 py-3 border-b border-bold-border">
        <span className="font-sans text-bold-muted text-xs uppercase tracking-wider">{label}</span>
        <CopyButton text={message} />
      </div>
      <div className="px-5 py-4">
        <p className="font-sans text-bold-text text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  )
}

export default function AccountDetail({ account, onBack }) {
  const [tab, setTab] = useState('intelligence')
  const p = priorityConfig[account.priority]

  const tabs = [
    { id: 'intelligence', label: 'Intelligence' },
    { id: 'score', label: 'Score & Rationale' },
    { id: 'marketing', label: 'Marketing Play' },
    { id: 'sales', label: 'Sales Play' },
  ]

  return (
    <div className="min-h-screen bg-bold-bg grid-bg relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bold-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-bold-blue/10 rounded-full blur-3xl pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-bold-border">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="font-sans text-bold-muted text-sm hover:text-bold-purple transition-colors flex items-center gap-1.5"
          >
            ← Back
          </button>
          <span className="text-bold-border">|</span>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold font-heading text-sm">PI</span>
            </div>
            <span className="font-heading font-semibold text-bold-text text-sm">Pipeline Intelligence</span>
          </div>
        </div>
        <span className="text-bold-muted text-xs font-sans">Falcon Sprint · BirdEye 2026</span>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 px-8 py-10 border-b border-bold-border">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-8 fade-in-up">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans font-medium ${p.pill}`}>
                <span className={`w-2 h-2 rounded-full ${p.dot}`} />
                {account.priority} Priority
              </span>
              <span className="glass text-bold-muted text-xs px-3 py-1.5 rounded-full">Archetype {account.archetype}</span>
            </div>
            <h1 className="font-heading font-bold text-5xl text-bold-text mb-2">{account.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-sans text-bold-muted text-sm">{account.website}</span>
              <span className="text-bold-border">·</span>
              <span className="font-sans text-bold-muted text-sm">{account.industry}</span>
              <span className="text-bold-border">·</span>
              <span className="font-sans text-bold-muted text-sm">{account.locationCount.toLocaleString()} locations</span>
            </div>
          </div>

          {/* Score Hero */}
          <div className={`flex-shrink-0 w-28 h-28 rounded-full ${p.gradient} flex flex-col items-center justify-center ${p.glow}`}>
            <span className="font-heading font-bold text-white text-5xl leading-none">{account.score}</span>
            <span className="font-sans text-white/70 text-xs mt-1">/ 10</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 border-b border-bold-border sticky top-0 bg-bold-bg/90 backdrop-blur-glass">
        <div className="max-w-5xl mx-auto px-8">
          <div className="flex">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`
                  font-sans text-sm py-4 px-6 border-b-2 transition-all duration-200 -mb-px
                  ${tab === t.id
                    ? 'border-bold-purple text-bold-purple font-semibold'
                    : 'border-transparent text-bold-muted hover:text-bold-text'
                  }
                `}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 py-8">

        {tab === 'intelligence' && (
          <div className="space-y-5 fade-in">
            <GlassCard>
              <SLabel>Executive Summary</SLabel>
              <p className="font-sans text-bold-text text-sm leading-relaxed">{account.intelligenceBrief.summary}</p>
            </GlassCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <GlassCard>
                <SLabel>First-Party Signals</SLabel>
                <ul className="space-y-3">
                  {account.intelligenceBrief.firstPartySignals.map((s, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{i + 1}</span>
                      </span>
                      <span className="font-sans text-bold-text text-sm leading-snug">{s}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              <GlassCard>
                <SLabel>Third-Party Research</SLabel>
                <ul className="space-y-3">
                  {account.intelligenceBrief.thirdPartySignals.map((s, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="gradient-text-teal mt-1 flex-shrink-0 font-bold text-sm">→</span>
                      <span className="font-sans text-bold-text text-sm leading-snug">{s}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>

            <GlassCard>
              <SLabel>Competitor Intelligence</SLabel>
              <p className="font-sans text-bold-text text-sm leading-relaxed">{account.intelligenceBrief.competitorIntel}</p>
            </GlassCard>

            <GlassCard>
              <SLabel>Key Contacts</SLabel>
              <div className="space-y-4">
                {account.intelligenceBrief.keyContacts.map((c, i) => (
                  <div key={i} className="flex items-start gap-4 pb-4 border-b border-bold-border last:border-0 last:pb-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <span className="font-heading text-white font-bold text-base">{c.name[0]}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-heading font-semibold text-bold-text text-sm">{c.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-sans ${
                          c.strength === 'High' ? 'bg-red-500/20 text-red-300' :
                          c.strength === 'Medium' ? 'bg-amber-500/20 text-amber-300' :
                          c.strength === 'None' ? 'bg-bold-border text-bold-muted' :
                          'bg-blue-500/20 text-blue-300'
                        }`}>
                          {c.strength}
                        </span>
                      </div>
                      <p className="font-sans text-bold-muted text-xs mb-1">{c.title}</p>
                      <p className="font-sans text-bold-text text-xs leading-snug">{c.signal}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {tab === 'score' && (
          <div className="space-y-5 fade-in">
            {/* Score Hero */}
            <div className="glass rounded-3xl p-12 text-center">
              <div className={`inline-flex items-center justify-center w-40 h-40 rounded-full ${p.gradient} ${p.glow} mb-6`}>
                <span className="font-heading font-bold text-white text-7xl">{account.score}</span>
              </div>
              <div className={`font-heading font-bold text-3xl ${p.text} mb-1`}>{account.priority} Priority</div>
              <div className="font-sans text-bold-muted text-sm">out of 10 · Archetype {account.archetype}</div>
            </div>

            <GlassCard>
              <SLabel>Why This Score</SLabel>
              <p className="font-sans text-bold-text text-sm leading-relaxed">{account.scoreRationale}</p>
            </GlassCard>

            <GlassCard>
              <SLabel>Recommended First Move</SLabel>
              <div className="flex gap-4">
                <div className="w-1 rounded-full bg-gradient-primary flex-shrink-0" />
                <p className="font-sans text-bold-text text-sm leading-relaxed">{account.recommendedFirstMove}</p>
              </div>
            </GlassCard>

            <GlassCard>
              <SLabel>Data Archetype</SLabel>
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl ${p.gradient} flex items-center justify-center ${p.glow}`}>
                  <span className="font-heading font-bold text-white text-3xl">{account.archetype}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-bold-text text-base">
                    {account.archetype === 'A' ? 'Rich History' :
                     account.archetype === 'B' ? 'Partial History' :
                     account.archetype === 'C' ? 'Cold with Intent' : 'Truly Cold'}
                  </p>
                  <p className="font-sans text-bold-muted text-xs mt-1">
                    {account.archetype === 'A' ? 'Previous advanced opp + Gong transcripts + active lead signals' :
                     account.archetype === 'B' ? 'Early or dead opportunity + limited first-party signals' :
                     account.archetype === 'C' ? 'No prior history but active inbound intent from multiple contacts' : 'Zero first-party data — score driven by ICP fit and web research'}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        )}

        {tab === 'marketing' && (
          <div className="fade-in">
            <div className="glass rounded-2xl px-5 py-3 mb-6 border border-bold-purple/30 flex items-center gap-3">
              <span className="font-sans text-bold-muted text-xs font-medium uppercase tracking-wide">Persona:</span>
              <span className="font-sans text-bold-text text-xs">Marketing / Digital Leader — Brand reputation, customer experience, review strategy</span>
            </div>
            <EmailCard email={account.outreach.marketingPersona.email1} label="Email 1 — Opener" />
            <EmailCard email={account.outreach.marketingPersona.email2} label="Email 2 — Follow Up" />
            <LinkedInCard message={account.outreach.marketingPersona.linkedin} label="LinkedIn" />
          </div>
        )}

        {tab === 'sales' && (
          <div className="fade-in">
            <div className="glass rounded-2xl px-5 py-3 mb-6 border border-bold-warm/30 flex items-center gap-3">
              <span className="font-sans text-bold-muted text-xs font-medium uppercase tracking-wide">Persona:</span>
              <span className="font-sans text-bold-text text-xs">Sales / Operations / Franchise Leader — Operational consistency, franchise visibility, revenue impact</span>
            </div>
            <EmailCard email={account.outreach.salesPersona.email1} label="Email 1 — Opener" />
            <LinkedInCard message={account.outreach.salesPersona.linkedin} label="LinkedIn" />
          </div>
        )}
      </div>
    </div>
  )
}