const priorityConfig = {
  Hot: { pill: 'bg-editorial-hotBg text-editorial-hot border border-editorial-hotBorder', dot: 'bg-editorial-hot' },
  Warm: { pill: 'bg-editorial-warmBg text-editorial-warm border border-editorial-warmBorder', dot: 'bg-editorial-warm' },
  Cold: { pill: 'bg-editorial-coldBg text-editorial-cold border border-editorial-coldBorder', dot: 'bg-editorial-cold' },
}

export default function ProcessingScreen({ accounts, progress, message }) {
  const complete = accounts.filter(a => a.status === 'complete').length

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <nav className="border-b border-editorial-border px-8 py-4 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-editorial-indigo text-xl">Pipeline</span>
          <span className="font-serif font-bold text-editorial-text text-xl">Intelligence</span>
        </div>
        <span className="font-sans text-editorial-muted text-xs">{complete} of {accounts.length} complete</span>
      </nav>

      <div className="flex-1 px-8 py-10 max-w-5xl mx-auto w-full">
        {/* Progress */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-serif font-bold text-2xl text-editorial-text">{message}</h2>
            <span className="font-sans text-editorial-indigo font-semibold text-lg">{progress}%</span>
          </div>
          <div className="h-2 bg-editorial-bg3 rounded-full overflow-hidden">
            <div
              className="h-full bg-editorial-indigo rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Account Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {accounts.map((account, i) => {
            if (!account.visible && account.status === 'pending') {
              return (
                <div key={account.id} className="border border-editorial-border rounded-xl p-4 bg-editorial-bg3 opacity-30 min-h-[100px]" />
              )
            }

            const p = account.priority ? priorityConfig[account.priority] : null

            return (
              <div
                key={account.id}
                className={`border rounded-xl p-4 transition-all duration-500 fade-in ${
                  account.status === 'complete'
                    ? 'border-editorial-green bg-editorial-greenBg shadow-sm'
                    : account.status === 'processing'
                    ? 'border-editorial-indigo bg-editorial-coldBg'
                    : 'border-editorial-border bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-sans text-editorial-muted text-xs">
                    {account.status === 'complete' ? '✓' : account.status === 'processing' ? (
                      <span className="animate-pulse">●</span>
                    ) : '○'}
                  </span>
                  {account.status === 'complete' && (
                    <span className="font-serif font-bold text-lg text-editorial-green">{account.score}</span>
                  )}
                </div>
                <div className="font-sans font-semibold text-editorial-text text-xs leading-tight">{account.name}</div>
                {account.status === 'complete' && p && (
                  <div className="mt-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${p.pill}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                      {account.priority}
                    </span>
                  </div>
                )}
                {account.status === 'processing' && (
                  <div className="mt-2 font-sans text-editorial-indigo text-xs animate-pulse">Analyzing...</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}