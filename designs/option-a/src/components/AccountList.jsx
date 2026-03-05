import { useState } from 'react'

const priorityConfig = {
  Hot: { color: 'text-red-400', bg: 'bg-red-950/50 border-red-800/50', glow: 'glow-hot', dot: 'bg-red-400' },
  Warm: { color: 'text-amber-400', bg: 'bg-amber-950/50 border-amber-800/50', glow: 'glow-warm', dot: 'bg-amber-400' },
  Cold: { color: 'text-slate-400', bg: 'bg-slate-900/50 border-slate-700/50', glow: 'glow-cold', dot: 'bg-slate-500' },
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

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortBy(col); setSortDir('desc') }
  }

  const hot = accounts.filter(a => a.priority === 'Hot').length
  const warm = accounts.filter(a => a.priority === 'Warm').length
  const cold = accounts.filter(a => a.priority === 'Cold').length

  const SortIcon = ({ col }) => (
    <span className="ml-1 text-terminal-muted">
      {sortBy === col ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  )

  return (
    <div className="min-h-screen bg-terminal-bg">
      {/* Header */}
      <div className="border-b border-terminal-border px-6 py-3 flex items-center justify-between">
        <span className="font-mono text-terminal-blue font-bold text-sm">PIPELINE INTELLIGENCE ENGINE</span>
        <span className="font-mono text-terminal-muted text-xs">FALCON SPRINT 2026</span>
      </div>

      <div className="px-6 py-5">
        {/* Summary Bar */}
        <div className="flex items-center gap-6 mb-6 flex-wrap">
          <div className="font-mono text-white text-sm font-semibold">
            {accounts.length} accounts analyzed
          </div>
          <div className="flex items-center gap-1 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-red-400 inline-block" />
            <span className="text-red-400 font-semibold">{hot}</span>
            <span className="text-terminal-muted ml-1">Hot</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
            <span className="text-amber-400 font-semibold">{warm}</span>
            <span className="text-terminal-muted ml-1">Warm</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-slate-500 inline-block" />
            <span className="text-slate-400 font-semibold">{cold}</span>
            <span className="text-terminal-muted ml-1">Cold</span>
          </div>
          <div className="font-mono text-xs text-terminal-muted">
            Avg Score: <span className="text-terminal-blue font-bold">{avgScore}</span>/10
          </div>
        </div>

        {/* Table */}
        <div className="bg-terminal-panel border border-terminal-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-terminal-border">
                {[
                  { key: 'name', label: 'Account Name' },
                  { key: 'industry', label: 'Industry' },
                  { key: 'locationCount', label: 'Locations' },
                  { key: 'score', label: 'Score' },
                  { key: 'priority', label: 'Priority' },
                  { key: 'archetype', label: 'Archetype' },
                ].map(col => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="px-4 py-3 text-left font-mono text-xs text-terminal-muted uppercase tracking-widest cursor-pointer hover:text-terminal-blue transition-colors select-none"
                  >
                    {col.label}<SortIcon col={col.key} />
                  </th>
                ))}
                <th className="px-4 py-3 text-left font-mono text-xs text-terminal-muted uppercase tracking-widest">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((account, i) => {
                const p = priorityConfig[account.priority]
                return (
                  <tr
                    key={account.id}
                    onClick={() => onSelectAccount(account)}
                    className={`
                      border-b border-terminal-border/50 cursor-pointer transition-all duration-150
                      hover:bg-terminal-panel2
                      ${i % 2 === 0 ? '' : 'bg-terminal-bg/30'}
                    `}
                  >
                    <td className="px-4 py-3">
                      <div className="font-sans font-semibold text-white text-sm">{account.name}</div>
                      <div className="font-mono text-terminal-muted text-xs">{account.website}</div>
                    </td>
                    <td className="px-4 py-3 font-sans text-terminal-muted text-sm">{account.industry}</td>
                    <td className="px-4 py-3 font-mono text-terminal-text text-sm">
                      {account.locationCount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className={`
                        inline-flex items-center justify-center w-10 h-10 rounded-full
                        font-mono font-bold text-lg border ${p.bg} ${p.color} ${p.glow}
                      `}>
                        {account.score}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`
                        inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono font-semibold
                        border ${p.bg} ${p.color}
                      `}>
                        <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                        {account.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-terminal-muted bg-terminal-panel2 border border-terminal-border px-2 py-1 rounded">
                        {account.archetype}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={(e) => { e.stopPropagation(); onSelectAccount(account) }}
                        className="font-mono text-xs text-terminal-blue hover:text-white border border-terminal-blue/50 hover:bg-terminal-blue px-3 py-1 rounded transition-all duration-150"
                      >
                        {'> VIEW'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}