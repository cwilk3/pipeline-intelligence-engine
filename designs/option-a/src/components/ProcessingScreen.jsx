import { useEffect, useRef } from 'react'

export default function ProcessingScreen({ logs, accounts, progress }) {
  const logEndRef = useRef(null)

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  const complete = accounts.filter(a => a.status === 'complete').length
  const total = accounts.length || 10

  return (
    <div className="min-h-screen bg-terminal-bg flex flex-col">
      {/* Header */}
      <div className="border-b border-terminal-border px-6 py-3 flex items-center justify-between">
        <span className="font-mono text-terminal-blue font-bold text-sm">PIPELINE INTELLIGENCE ENGINE</span>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-terminal-warm animate-pulse" />
          <span className="font-mono text-terminal-warm text-xs">PROCESSING</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 pt-4 pb-2">
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-terminal-muted text-xs">Analysis progress</span>
          <span className="font-mono text-terminal-blue text-xs">{complete}/{total} accounts</span>
        </div>
        <div className="h-1 bg-terminal-panel2 rounded-full overflow-hidden">
          <div
            className="h-full bg-terminal-blue transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className="font-mono text-terminal-blue text-xs">{progress}%</span>
        </div>
      </div>

      <div className="flex-1 flex gap-4 px-6 pb-6 min-h-0">
        {/* Terminal Log */}
        <div className="flex-1 flex flex-col">
          <div className="font-mono text-terminal-muted text-xs mb-2 uppercase tracking-widest">
            — System Log —
          </div>
          <div className="flex-1 bg-terminal-panel border border-terminal-border rounded-lg p-4 overflow-y-auto scrollbar-terminal font-mono text-xs leading-relaxed max-h-[calc(100vh-220px)]">
            {logs.map((log) => (
              <div key={log.id} className="log-line">
                {log.text === '' ? (
                  <div className="h-3" />
                ) : (
                  <span
                    className={
                      log.text.startsWith('>') && log.text.includes('complete')
                        ? 'text-terminal-green'
                        : log.text.startsWith('>')
                        ? 'text-terminal-blue'
                        : log.text.includes('[first-party')
                        ? 'text-terminal-cyan'
                        : 'text-terminal-muted'
                    }
                  >
                    {log.text}
                  </span>
                )}
                {'\n'}
              </div>
            ))}
            <span className="cursor-blink text-terminal-blue">▊</span>
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Account Status Grid */}
        <div className="w-64 flex-shrink-0">
          <div className="font-mono text-terminal-muted text-xs mb-2 uppercase tracking-widest">
            — Queue —
          </div>
          <div className="space-y-1">
            {accounts.map((account, i) => (
              <div
                key={account.id}
                className={`
                  flex items-center justify-between px-3 py-2 rounded border text-xs font-mono transition-all
                  ${account.status === 'complete'
                    ? 'bg-terminal-panel border-terminal-green/30 text-terminal-green'
                    : account.status === 'processing'
                    ? 'bg-terminal-panel2 border-terminal-blue text-terminal-blue'
                    : 'bg-terminal-panel border-terminal-border text-terminal-muted'
                  }
                `}
              >
                <span className="truncate text-xs">{account.name}</span>
                <span className="ml-2 flex-shrink-0">
                  {account.status === 'complete' ? '✓' : account.status === 'processing' ? (
                    <span className="animate-pulse">▶</span>
                  ) : '○'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}