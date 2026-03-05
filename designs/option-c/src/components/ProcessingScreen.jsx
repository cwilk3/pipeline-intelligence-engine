const priorityGradient = {
  Hot: 'bg-gradient-hot',
  Warm: 'bg-gradient-warm',
  Cold: 'bg-gradient-cold',
}

export default function ProcessingScreen({ accounts, progress }) {
  const complete = accounts.filter(a => a.status === 'complete').length
  const total = accounts.length || 10
  const isDone = complete === total && total > 0

  return (
    <div className="min-h-screen bg-bold-bg grid-bg relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-bold-purple/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bold-blue/15 rounded-full blur-3xl pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 border-b border-bold-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold font-heading text-sm">PI</span>
          </div>
          <span className="font-heading font-semibold text-bold-text text-sm">Pipeline Intelligence</span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isDone ? 'bg-bold-green' : 'bg-bold-warm animate-pulse'}`} />
          <span className={`font-sans text-xs ${isDone ? 'text-bold-green' : 'text-bold-warm'}`}>
            {isDone ? 'Analysis complete' : `${complete} of ${total} accounts analyzed`}
          </span>
        </div>
      </nav>

      <div className="relative z-10 max-w-6xl mx-auto px-8 py-10">
        {/* Progress Section */}
        <div className="mb-10 text-center">
          <h2 className="font-heading font-bold text-4xl text-bold-text mb-2">
            {isDone ? (
              <span className="gradient-text">Pipeline Ready.</span>
            ) : (
              <>Building your <span className="gradient-text">intelligence brief...</span></>
            )}
          </h2>
          <p className="font-sans text-bold-muted text-sm mb-6">
            Combining first-party signals with live web research
          </p>

          {/* Progress bar */}
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans text-bold-muted text-xs">{complete}/{total} complete</span>
              <span className="font-heading font-bold text-bold-blue text-lg">{progress}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{background:'rgba(255,255,255,0.08)'}}>
              <div
                className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Account Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {accounts.map((account, i) => {
            const isVisible = account.revealed || account.status === 'complete'
            const isProcessing = account.status === 'processing'
            const isComplete = account.status === 'complete'
            const pg = account.priority ? priorityGradient[account.priority] : null

            if (!isVisible) {
              return (
                <div
                  key={account.id}
                  className="rounded-2xl border border-bold-border h-36 opacity-20"
                  style={{background:'rgba(255,255,255,0.02)'}}
                />
              )
            }

            return (
              <div
                key={account.id}
                className={`
                  rounded-2xl border p-4 h-36 flex flex-col justify-between transition-all duration-700 fade-in
                  ${isComplete
                    ? 'border-bold-purple/40 processing-card'
                    : isProcessing
                    ? 'border-bold-blue/60 animate-pulse'
                    : 'border-bold-border'
                  }
                `}
                style={{background: isProcessing ? 'rgba(59,130,246,0.08)' : undefined}}
              >
                <div>
                  <div className="font-heading font-semibold text-bold-text text-xs leading-tight mb-1">
                    {account.name}
                  </div>
                  {isProcessing && (
                    <div className="font-sans text-bold-blue text-xs animate-pulse">Analyzing...</div>
                  )}
                </div>

                {isComplete && (
                  <div className="score-pop">
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${pg || 'bg-gradient-primary'} mb-1`}>
                      <span className="font-heading font-bold text-white text-lg">{account.score}</span>
                    </div>
                    <div>
                      <span className="font-sans text-white/60 text-xs">{account.priority}</span>
                    </div>
                  </div>
                )}

                {isProcessing && (
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-bold-blue animate-bounce" style={{animationDelay:'0ms'}} />
                    <span className="w-1.5 h-1.5 rounded-full bg-bold-blue animate-bounce" style={{animationDelay:'150ms'}} />
                    <span className="w-1.5 h-1.5 rounded-full bg-bold-blue animate-bounce" style={{animationDelay:'300ms'}} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}