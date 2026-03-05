import { useState } from 'react'

const priorityConfig = {
  Hot: {
    gradient: 'bg-gradient-hot',
    text: 'text-bold-hot',
    pill: 'bg-red-500/20 text-red-300 border border-red-500/30',
    dot: 'bg-bold-hot',
    card: 'hover:border-red-500/40',
    glow: 'hover:shadow-[0_8px_32px_rgba(244,63,94,0.25)]',
  },
  Warm: {
    gradient: 'bg-gradient-warm',
    text: 'text-bold-warm',
    pill: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    dot: 'bg-bold-warm',
    card: 'hover:border-amber-500/40',
    glow: 'hover:shadow-[0_8px_32px_rgba(245,158,11,0.2)]',
  },
  Cold: {
    gradient: 'bg-gradient-cold',
    text: 'text-bold-cold',
    pill: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    dot: 'bg-bold-cold',
    card: 'hover:border-blue-500/40',
    glow: 'hover:shadow-[0_8px_32px_rgba(96,165,250,0.2)]',
  },
}

export default function AccountList({ accounts, onSelectAccount, avgScore }) {
  const [sortBy, setSortBy] = useState('score')
  const [sortDir, setSortDir] = useState('desc')
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? accounts : accounts.filter(a => a.priority === filter)
  const sorted = [...filtered].sort((a, b) => {
    let av = a[sortBy], bv = b[sortBy]
    if (typeof av === 'string') av = av.toLowerCase()
    if (typeof bv === 'string') bv = bv.toLowerCase()
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const hot = accounts.filter(a => a.priority === 'Hot').length
  const warm = accounts.filter(a => a.priority === 'Warm').length
  const cold = accounts.filter(a => a.priority === 'Cold').length

  return (
    <div className="min-h-screen bg-bold-bg grid-bg relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bold-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-bold-teal/10 rounded-full blur-3xl pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-bold-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold font-heading text-sm">PI</span>
          </div>
          <span className="font-heading font-semibold text-bold-text text-sm">Pipeline Intelligence</span>
        </div>
        <span className="text-bold-muted text-xs font-sans uppercase tracking-wider">Falcon Sprint · BirdEye 2026</span>
      </nav>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-8">
        {/* Header */}
        <div className="mb-8 fade-in-up">
          <h1 className="font-heading font-bold text-4xl text-bold-text mb-1">
            Your <span className="gradient-text">Pipeline</span>
          </h1>
          <p className="font-sans text-bold-muted text-sm">{accounts.length} accounts analyzed and prioritized</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 fade-in-up" style={{animationDelay:'0.05s'}}>
          <div className="glass rounded-2xl p-5 text-center">
            <div className="font-heading font-bold text-3xl text-bold-hot mb-1">{hot}</div>
            <div className="font-sans text-bold-muted text-xs">Hot Accounts</div>
            <div className="w-full h-1 mt-3 bg-gradient-hot rounded-full opacity-60" />
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <div className="font-heading font-bold text-3xl text-bold-warm mb-1">{warm}</div>
            <div className="font-sans text-bold-muted text-xs">Warm Accounts</div>
            <div className="w-full h-1 mt-3 bg-gradient-warm rounded-full opacity-60" />
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <div className="font-heading font-bold text-3xl text-bold-cold mb-1">{cold}</div>
            <div className="font-sans text-bold-muted text-xs">Cold Accounts</div>
            <div className="w-full h-1 mt-3 bg-gradient-cold rounded-full opacity-60" />
          </div>
          <div className="glass rounded-2xl p-5 text-center">
            <div className="font-heading font-bold text-3xl gradient-text mb-1">{avgScore}</div>
            <div className="font-sans text-bold-muted text-xs">Avg Score / 10</div>
            <div className="w-full h-1 mt-3 bg-gradient-primary rounded-full opacity-60" />
          </div>
        </div>

        {/* Filter + Sort */}
        <div className="flex items-center gap-3 mb-6 flex-wrap fade-in-up" style={{animationDelay:'0.1s'}}>
          <div className="flex items-center gap-2 mr-2">
            {['all', 'Hot', 'Warm', 'Cold'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-xl text-xs font-sans font-medium transition-all duration-150 ${
                  filter === f
                    ? 'bg-gradient-primary text-white'
                    : 'glass text-bold-muted hover:text-bold-text'
                }`}
              >
                {f === 'all' ? 'All' : f}
              </button>
            ))}
          </div>
          <div className="h-4 w-px bg-bold-border" />
          <span className="font-sans text-bold-muted text-xs">Sort:</span>
          {[
            { key: 'score', label: 'Score' },
            { key: 'name', label: 'Name' },
            { key: 'locationCount', label: 'Locations' },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => {
                if (sortBy === opt.key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
                else { setSortBy(opt.key); setSortDir('desc') }
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-sans transition-all duration-150 ${
                sortBy === opt.key
                  ? 'bg-bold-purple/30 text-bold-purple border border-bold-purple/40'
                  : 'glass text-bold-muted hover:text-bold-text'
              }`}
            >
              {opt.label} {sortBy === opt.key ? (sortDir === 'desc' ? '↓' : '↑') : ''}
            </button>
          ))}
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {sorted.map((account, i) => {
            const p = priorityConfig[account.priority]
            return (
              <div
                key={account.id}
                onClick={() => onSelectAccount(account)}
                className={`
                  glass rounded-2xl p-6 cursor-pointer transition-all duration-300 card-hover
                  border border-bold-border ${p.card} ${p.glow} fade-in-up
                `}
                style={{animationDelay: `${i * 0.05}s`, opacity: 0, animationFillMode: 'forwards'}}
              >
                {/* Top row: name + score */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 pr-3">
                    <h3 className="font-heading font-semibold text-bold-text text-base leading-tight mb-1">
                      {account.name}
                    </h3>
                    <p className="font-sans text-bold-muted text-xs">{account.industry} · {account.locationCount.toLocaleString()} locations</p>
                  </div>
                  <div className={`flex-shrink-0 w-14 h-14 rounded-full ${p.gradient} flex items-center justify-center shadow-lg`}>
                    <span className="font-heading font-bold text-white text-2xl">{account.score}</span>
                  </div>
                </div>

                {/* Priority + archetype */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium ${p.pill}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                    {account.priority}
                  </span>
                  <span className="font-sans text-bold-muted text-xs">Archetype {account.archetype}</span>
                </div>

                {/* First move preview */}
                <p className="font-sans text-bold-muted text-xs leading-relaxed line-clamp-2">
                  {account.recommendedFirstMove}
                </p>

                {/* Bottom bar */}
                <div className="mt-4 pt-3 border-t border-bold-border flex items-center justify-between">
                  <span className="font-sans text-bold-muted text-xs">{account.website}</span>
                  <span className="font-sans text-bold-purple text-xs">View →</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}