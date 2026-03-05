import { useState } from 'react'

export default function UploadScreen({ onDemoMode, onBuildPipeline, keyStats }) {
  const [dragging, setDragging] = useState(false)
  const [fileReady, setFileReady] = useState(false)

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragging(true)
  }
  const handleDragLeave = () => setDragging(false)
  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    setFileReady(true)
  }
  const handleFileChange = (e) => {
    if (e.target.files.length > 0) setFileReady(true)
  }

  return (
    <div className="min-h-screen bg-terminal-bg flex flex-col">
      {/* Header */}
      <div className="border-b border-terminal-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-terminal-blue font-bold text-lg tracking-tight">PIE</span>
          <span className="font-mono text-terminal-muted text-xs">v1.0.0</span>
        </div>
        <span className="font-mono text-terminal-muted text-xs">FALCON SPRINT 2026</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Title */}
        <div className="text-center mb-10">
          <div className="font-mono text-terminal-muted text-xs tracking-widest uppercase mb-3">
            BirdEye // Falcon Sprint 2026
          </div>
          <h1 className="font-mono font-bold text-4xl text-white mb-2">
            Pipeline Intelligence<span className="text-terminal-blue"> Engine</span>
          </h1>
          <p className="font-sans text-terminal-muted text-sm max-w-md mx-auto mt-3">
            Drop a CSV of accounts. Get a prioritized pipeline play with research-backed scoring and dual-persona outreach — in under 90 seconds.
          </p>
        </div>

        {/* Key Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10 w-full max-w-3xl">
          {keyStats.map((s, i) => (
            <div key={i} className="bg-terminal-panel border border-terminal-border rounded p-3 text-center">
              <div className="font-mono text-terminal-blue font-bold text-2xl">{s.stat}</div>
              <div className="font-sans text-terminal-muted text-xs mt-1 leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Upload Zone */}
        <div className="w-full max-w-xl mb-4">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input').click()}
            className={`
              border-2 border-dashed rounded-lg p-16 text-center cursor-pointer transition-all duration-200
              ${dragging
                ? 'border-terminal-blue bg-terminal-panel2'
                : fileReady
                ? 'border-terminal-green bg-terminal-panel'
                : 'border-terminal-border bg-terminal-panel hover:border-terminal-blue hover:bg-terminal-panel2'
              }
            `}
          >
            <input
              id="file-input"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleFileChange}
            />
            {fileReady ? (
              <>
                <div className="text-terminal-green text-2xl mb-2">✓</div>
                <div className="font-mono text-terminal-green text-sm">CSV loaded. Ready to process.</div>
              </>
            ) : (
              <>
                <svg className="w-10 h-10 text-terminal-muted mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <div className="font-sans text-white text-sm font-medium mb-1">Drop your Salesforce account CSV here</div>
                <div className="font-mono text-terminal-muted text-xs">or click to upload · .csv files only</div>
              </>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-xl flex flex-col gap-3">
          <button
            onClick={onBuildPipeline}
            className={`
              w-full h-12 rounded font-mono font-semibold text-sm tracking-wide transition-all duration-150
              ${fileReady
                ? 'bg-terminal-blue text-white hover:bg-blue-500 shadow-blue'
                : 'bg-terminal-panel border border-terminal-border text-terminal-muted cursor-not-allowed opacity-50'
              }
            `}
            disabled={!fileReady}
          >
            {'> BUILD_PIPELINE --accounts CSV_INPUT'}
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-terminal-border" />
            <span className="font-mono text-terminal-muted text-xs">OR</span>
            <div className="flex-1 h-px bg-terminal-border" />
          </div>

          <button
            onClick={onDemoMode}
            className="w-full h-12 rounded font-mono font-semibold text-sm tracking-wide border border-terminal-blue text-terminal-blue hover:bg-terminal-blue hover:text-white transition-all duration-150"
          >
            {'> DEMO_MODE --load 10 --skip-processing'}
          </button>
          <p className="font-mono text-terminal-muted text-xs text-center">
            Demo Mode instantly loads all 10 pre-built accounts and skips the processing screen
          </p>
        </div>

        {/* Footer */}
        <div className="mt-12 font-mono text-terminal-muted text-xs text-center">
          <span className="text-terminal-blue">●</span> Processing time: ~90 seconds for 10 accounts &nbsp;|&nbsp; <span className="text-terminal-blue">●</span> No backend required in demo mode
        </div>
      </div>
    </div>
  )
}