import { useState } from 'react'

const priorityConfig = {
  Hot: { color: 'text-red-400', border: 'border-red-800/50', bg: 'bg-red-950/40', glow: 'glow-hot' },
  Warm: { color: 'text-amber-400', border: 'border-amber-800/50', bg: 'bg-amber-950/40', glow: 'glow-warm' },
  Cold: { color: 'text-slate-400', border: 'border-slate-700/50', bg: 'bg-slate-900/40', glow: 'glow-cold' },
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
      className={`font-mono text-xs px-3 py-1 rounded border transition-all duration-150 ${
        copied
          ? 'text-terminal-green border-terminal-green bg-terminal-green/10'
          : 'text-terminal-muted border-terminal-border hover:text-terminal-blue hover:border-terminal-blue'
      }`}
    >
      {copied ? '✓ Copied' : label}
    </button>
  )
}

function SectionCard({ title, children, className = '' }) {
  return (
    <div className={`bg-terminal-panel border border-terminal-border rounded-lg p-4 ${className}`}>
      <div className="font-mono text-terminal-muted text-xs uppercase tracking-widest mb-3">{title}</div>
      {children}
    </div>
  )
}

function EmailCard({ email }) {
  const copyText = `Subject: ${email.subject}\n\n${email.body}`
  return (
    <div className="bg-terminal-panel2 border border-terminal-border rounded-lg p-4 mb-3">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-terminal-muted text-xs uppercase tracking-wide">Email</span>
        <CopyButton text={copyText} />
      </div>
      <div className="font-mono text-terminal-blue text-xs mb-2 pb-2 border-b border-terminal-border">
        Subject: {email.subject}
      </div>
      <pre className="font-sans text-terminal-text text-sm whitespace-pre-wrap leading-relaxed">{email.body}</pre>
    </div>
  )
}

function LinkedInCard({ message, label = 'LinkedIn Message' }) {
  return (
    <div className="bg-terminal-panel2 border border-terminal-border rounded-lg p-4 mb-3">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-terminal-muted text-xs uppercase tracking-wide">{label}</span>
        <CopyButton text={message} />
      </div>
      <p className="font-sans text-terminal-text text-sm leading-relaxed">{message}</p>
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
    <div className="min-h-screen bg-terminal-bg">
      {/* Header */}
      <div className="border-b border-terminal-border px-6 py-3 flex items-center justify-between sticky top-0 bg-terminal-bg z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="font-mono text-terminal-muted text-xs hover:text-terminal-blue transition-colors"
          >
            {'← BACK'}
          </button>
          <span className="text-terminal-border">|</span>
          <span className="font-mono text-terminal-blue font-bold text-sm">PIPELINE INTELLIGENCE ENGINE</span>
        </div>
        <span className="font-mono text-terminal-muted text-xs">FALCON SPRINT 2026</span>
      </div>

      {/* Account Header */}
      <div className="px-6 py-5 border-b border-terminal-border">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-sans font-bold text-2xl text-white">{account.name}</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="font-mono text-terminal-muted text-xs">{account.website}</span>
              <span className="text-terminal-border">·</span>
              <span className="font-mono text-terminal-muted text-xs">{account.industry}</span>
              <span className="text-terminal-border">·</span>
              <span className="font-mono text-terminal-muted text-xs">{account.locationCount.toLocaleString()} locations</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`
              flex items-center justify-center w-14 h-14 rounded-full font-mono font-bold text-2xl
              border-2 ${p.border} ${p.color} ${p.glow}
            `}>
              {account.score}
            </div>
            <div>
              <div className={`font-mono font-bold text-lg ${p.color}`}>{account.priority}</div>
              <div className="font-mono text-terminal-muted text-xs">out of 10</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-terminal-border px-6 sticky top-[53px] bg-terminal-bg z-10">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`
              font-mono text-xs py-3 px-4 border-b-2 transition-all duration-150 -mb-px
              ${tab === t.id
                ? 'border-terminal-blue text-terminal-blue'
                : 'border-transparent text-terminal-muted hover:text-white'
              }
            `}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="px-6 py-5 max-w-4xl">
        {tab === 'intelligence' && (
          <div className="space-y-4">
            <SectionCard title="Executive Summary">
              <p className="font-sans text-terminal-text text-sm leading-relaxed">{account.intelligenceBrief.summary}</p>
            </SectionCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SectionCard title="First-Party Signals">
                <ul className="space-y-2">
                  {account.intelligenceBrief.firstPartySignals.map((sig, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="text-terminal-blue mt-0.5 flex-shrink-0">▸</span>
                      <span className="font-sans text-terminal-text leading-snug">{sig}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>

              <SectionCard title="Third-Party Research">
                <ul className="space-y-2">
                  {account.intelligenceBrief.thirdPartySignals.map((sig, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span className="text-terminal-cyan mt-0.5 flex-shrink-0">▸</span>
                      <span className="font-sans text-terminal-text leading-snug">{sig}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>

            <SectionCard title="Competitor Intel">
              <p className="font-sans text-terminal-text text-sm leading-relaxed">{account.intelligenceBrief.competitorIntel}</p>
            </SectionCard>

            <SectionCard title="Key Contacts">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-terminal-border">
                      <th className="text-left font-mono text-terminal-muted text-xs py-2 pr-4">Name</th>
                      <th className="text-left font-mono text-terminal-muted text-xs py-2 pr-4">Title</th>
                      <th className="text-left font-mono text-terminal-muted text-xs py-2 pr-4">Signal</th>
                      <th className="text-left font-mono text-terminal-muted text-xs py-2">Strength</th>
                    </tr>
                  </thead>
                  <tbody>
                    {account.intelligenceBrief.keyContacts.map((c, i) => (
                      <tr key={i} className="border-b border-terminal-border/40">
                        <td className="py-2 pr-4 font-sans text-white text-sm font-semibold">{c.name}</td>
                        <td className="py-2 pr-4 font-sans text-terminal-muted text-xs">{c.title}</td>
                        <td className="py-2 pr-4 font-sans text-terminal-text text-xs leading-snug max-w-xs">{c.signal}</td>
                        <td className="py-2">
                          <span className={`font-mono text-xs px-2 py-0.5 rounded border ${
                            c.strength === 'High' ? 'text-red-400 border-red-800/50 bg-red-950/30' :
                            c.strength === 'Medium' ? 'text-amber-400 border-amber-800/50 bg-amber-950/30' :
                            c.strength === 'None' ? 'text-slate-600 border-slate-800 bg-slate-900/30' :
                            'text-slate-400 border-slate-700/50 bg-slate-900/30'
                          }`}>
                            {c.strength}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          </div>
        )}

        {tab === 'score' && (
          <div className="space-y-4">
            {/* Big Score */}
            <div className={`${p.bg} border ${p.border} rounded-lg p-8 text-center`}>
              <div className={`font-mono font-bold text-8xl ${p.color} ${p.glow} mb-2`}>{account.score}</div>
              <div className={`font-mono font-semibold text-2xl ${p.color} mb-1`}>{account.priority}</div>
              <div className="font-mono text-terminal-muted text-sm">out of 10</div>
            </div>

            <SectionCard title="Score Rationale">
              <p className="font-sans text-terminal-text text-sm leading-relaxed">{account.scoreRationale}</p>
            </SectionCard>

            <SectionCard title="Recommended First Move">
              <div className="border-l-2 border-terminal-blue pl-4">
                <p className="font-sans text-terminal-text text-sm leading-relaxed">{account.recommendedFirstMove}</p>
              </div>
            </SectionCard>

            <SectionCard title="Archetype">
              <div className="flex items-center gap-3">
                <span className="font-mono text-3xl font-bold text-terminal-blue">{account.archetype}</span>
                <div>
                  <div className="font-sans text-white text-sm font-semibold">
                    {account.archetype === 'A' ? 'Rich History' :
                     account.archetype === 'B' ? 'Partial History' :
                     account.archetype === 'C' ? 'Cold with Intent' : 'Truly Cold'}
                  </div>
                  <div className="font-mono text-terminal-muted text-xs">
                    {account.archetype === 'A' ? 'Previous opp + transcripts + active leads' :
                     account.archetype === 'B' ? 'Previous opp (early/dead) + limited signals' :
                     account.archetype === 'C' ? 'No history but active inbound intent' : 'Zero first-party data'}
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>
        )}

        {tab === 'marketing' && (
          <div className="space-y-4">
            <div className="bg-terminal-panel border border-terminal-border rounded-lg p-3 mb-4">
              <span className="font-mono text-terminal-muted text-xs">Persona: </span>
              <span className="font-mono text-terminal-blue text-xs font-semibold">Marketing / Digital Leader</span>
              <span className="font-mono text-terminal-muted text-xs ml-4">Angle: </span>
              <span className="font-mono text-terminal-cyan text-xs">Brand reputation, patient/customer experience, review strategy</span>
            </div>

            <div className="font-mono text-terminal-muted text-xs uppercase tracking-widest mb-2">Email Sequence</div>
            <EmailCard email={account.outreach.marketingPersona.email1} />
            <EmailCard email={account.outreach.marketingPersona.email2} />

            <div className="font-mono text-terminal-muted text-xs uppercase tracking-widest mb-2 mt-4">LinkedIn</div>
            <LinkedInCard message={account.outreach.marketingPersona.linkedin} />
          </div>
        )}

        {tab === 'sales' && (
          <div className="space-y-4">
            <div className="bg-terminal-panel border border-terminal-border rounded-lg p-3 mb-4">
              <span className="font-mono text-terminal-muted text-xs">Persona: </span>
              <span className="font-mono text-terminal-blue text-xs font-semibold">Sales / Operations / Franchise Leader</span>
              <span className="font-mono text-terminal-muted text-xs ml-4">Angle: </span>
              <span className="font-mono text-terminal-cyan text-xs">Franchise consistency, ops visibility, revenue impact</span>
            </div>

            <div className="font-mono text-terminal-muted text-xs uppercase tracking-widest mb-2">Email Sequence</div>
            <EmailCard email={account.outreach.salesPersona.email1} />

            <div className="font-mono text-terminal-muted text-xs uppercase tracking-widest mb-2 mt-4">LinkedIn</div>
            <LinkedInCard message={account.outreach.salesPersona.linkedin} />
          </div>
        )}
      </div>
    </div>
  )
}