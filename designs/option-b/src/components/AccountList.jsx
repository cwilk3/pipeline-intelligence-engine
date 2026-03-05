import { useState } from 'react'

const priorityConfig = {
  Hot: {
    pill: 'bg-editorial-hotBg text-editorial-hot border border-editorial-hotBorder',
    score: 'text-editorial-hot',
    scoreBg: 'bg-editorial-hotBg',
    dot: 'bg-editorial-hot',
  },
  Warm: {
    pill: 'bg-editorial-warmBg text-editorial-warm border border-editorial-warmBorder',
    score: 'text-editorial-warm',
    scoreBg: 'bg-editorial-warmBg',
    dot: 'bg-editorial-warm',
  },
  Cold: {
    pill: 'bg-editorial-coldBg text-editorial-cold border border-editorial-coldBorder',
    score: 'text-editorial-cold',
    scoreBg: 'bg-editorial-coldBg',
    dot: 'bg-editorial-cold',
  },
}

export default function AccountList({ accounts, onSelectAccount, avgScore }) {
  const [sortBy, setSortBy] = useState('score')
  const [sortDir, setSortDir] = useState('desc')

  const sorted = [...accounts].sort((a, b) => {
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
    <div className="min-h-screen bg-editorial-bg2">
      {/* Nav */}
      <nav className="bg-white border-b border-editorial-border px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-editorial-indigo text-xl">Pipeline</span>
          <span className="font-serif font-bold text-editorial-text text-xl">Intelligence</span>
        </div>
        <span className="font-sans text-editorial-muted text-xs tracking-wide uppercase">Falcon Sprint · BirdEye 2026</span>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {/* Header + Stats */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-editorial-text mb-2">Pipeline Analysis</h1>
          <p className="font-sans text-editorial-muted text-sm mb-6">
            {accounts.length} accounts analyzed · Ready to prioritize
          </p>

          <div className="flex items-center gap-6 flex-wrap">
            <div className="bg-white border border-editorial-border rounded-xl px-5 py-3 flex items-center gap-3 shadow-sm">
              <span className="w-3 h-3 rounded-full bg-editorial-hot" />
              <span className="font-sans font-semibold text-editorial-text text-sm">{hot}</span>
              <span className="font-sans text-editorial-muted text-sm">Hot</span>
            </div>
            <div className="bg-white border border-editorial-border rounded-xl px-5 py-3 flex items-center gap-3 shadow-sm">
              <span className="w-3 h-3 rounded-full bg-editorial-warm" />
              <span className="font-sans font-semibold text-editorial-text text-sm">{warm}</span>
              <span className="font-sans text-editorial-muted text-sm">Warm</span>
            </div>
            <div className="bg-white border border-editorial-border rounded-xl px-5 py-3 flex items-center gap-3 shadow-sm">
              <span className="w-3 h-3 rounded-full bg-editorial-cold" />
              <span className="font-sans font-semibold text-editorial-text text-sm">{cold}</span>
              <span className="font-sans text-editorial-muted text-sm">Cold</span>
            </div>
            <div className="bg-editorial-coldBg border border-editorial-coldBorder rounded-xl px-5 py-3 shadow-sm">
              <span className="font-sans text-editorial-muted text-sm">Avg Score: </span>
              <span className="font-serif font-bold text-editorial-indigo text-lg">{avgScore}</span>
              <span className="font-sans text-editorial-muted text-sm">/10</span>
            </div>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-sans text-editorial-muted text-xs uppercase tracking-wide mr-2">Sort by:</span>
          {[
            { key: 'score', label: 'Score' },
            { key: 'name', label: 'Name' },
            { key: 'priority', label: 'Priority' },
            { key: 'locationCount', label: 'Locations' },
          ].map(opt => (
            <button
              key={opt.key}
              onClick={() => {
                if (sortBy === opt.key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
                else { setSortBy(opt.key); setSortDir('desc') }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
                sortBy === opt.key
                  ? 'bg-editorial-indigo text-white'
                  : 'bg-white border border-editorial-border text-editorial-muted hover:text-editorial-text'
              }`}
            >
              {opt.label} {sortBy === opt.key ? (sortDir === 'desc' ? '↓' : '↑') : ''}
            </button>
          ))}
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {sorted.map((account) => {
            const p = priorityConfig[account.priority]
            return (
              <div
                key={account.id}
                onClick={() => onSelectAccount(account)}
                className="bg-white border border-editorial-border rounded-2xl p-6 cursor-pointer hover:shadow-md hover:border-editorial-indigo transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-sans font-semibold text-editorial-text text-base group-hover:text-editorial-indigo transition-colors">
                      {account.name}
                    </h3>
                    <p className="font-sans text-editorial-muted text-xs mt-0.5">{account.industry} · {account.locationCount.toLocaleString()} locations</p>
                  </div>
                  <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-full ${p.scoreBg} border border-current/10 flex-shrink-0`}>
                    <span className={`font-serif font-bold text-3xl ${p.score}`}>{account.score}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-medium ${p.pill}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                    {account.priority}
                  </span>
                  <span className="font-sans text-editorial-muted text-xs">Archetype {account.archetype}</span>
                </div>

                <p className="font-sans text-editorial-muted text-xs mt-4 leading-relaxed line-clamp-2">
                  {account.recommendedFirstMove}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}