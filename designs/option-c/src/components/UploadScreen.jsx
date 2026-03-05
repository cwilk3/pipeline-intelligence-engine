import { useState } from 'react'

export default function UploadScreen({ onDemoMode, onBuildPipeline, keyStats }) {
  const [dragging, setDragging] = useState(false)
  const [fileReady, setFileReady] = useState(false)

  return (
    <div className="min-h-screen bg-bold-bg grid-bg relative overflow-hidden flex flex-col">
      {/* Ambient gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-bold-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bold-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-bold-teal/10 rounded-full blur-3xl pointer-events-none" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold font-heading text-sm">PI</span>
          </div>
          <span className="font-heading font-semibold text-bold-text text-sm">Pipeline Intelligence</span>
        </div>
        <span className="text-bold-muted text-xs font-sans uppercase tracking-wider">Falcon Sprint · BirdEye 2026</span>
      </nav>

      <div className="flex-1 relative z-10 flex flex-col items-center justify-center px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-10 fade-in-up">
          <p className="font-sans text-bold-muted text-sm uppercase tracking-widest mb-4">
            AI-Powered Account Prioritization
          </p>
          <h1 className="font-heading font-bold text-6xl md:text-7xl leading-none mb-4">
            <span className="gradient-text">Pipeline</span><br />
            <span className="text-bold-text">Intelligence.</span>
          </h1>
          <p className="font-sans text-bold-muted text-lg max-w-xl mx-auto leading-relaxed">
            Drop a CSV. Get AI-scored accounts with research-backed intelligence and ready-to-send outreach — for every account in your pipeline.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 w-full max-w-3xl fade-in-up" style={{animationDelay:'0.1s'}}>
          {keyStats.map((s, i) => (
            <div key={i} className="glass rounded-2xl p-5 text-center">
              <div className="font-heading font-bold text-3xl gradient-text mb-1">{s.stat}</div>
              <div className="font-sans text-bold-muted text-xs leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Upload zone */}
        <div className="w-full max-w-lg fade-in-up" style={{animationDelay:'0.2s'}}>
          <div className="glass rounded-3xl p-8">
            {/* Drop zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); setFileReady(true) }}
              onClick={() => document.getElementById('c-file').click()}
              className={`
                border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 mb-6
                ${dragging
                  ? 'border-bold-purple bg-bold-purple/10'
                  : fileReady
                  ? 'border-bold-green bg-bold-green/10'
                  : 'border-bold-border hover:border-bold-purple/50 hover:bg-white/5'
                }
              `}
            >
              <input id="c-file" type="file" accept=".csv" className="hidden" onChange={() => setFileReady(true)} />
              {fileReady ? (
                <>
                  <div className="text-bold-green text-4xl mb-2">✓</div>
                  <p className="font-heading text-bold-green font-semibold">CSV loaded and ready</p>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                  </div>
                  <p className="font-heading font-semibold text-bold-text mb-1">Drop your account CSV here</p>
                  <p className="font-sans text-bold-muted text-sm">or click to browse · .csv files only</p>
                </>
              )}
            </div>

            {/* Buttons */}
            <button
              onClick={onBuildPipeline}
              disabled={!fileReady}
              className={`
                w-full h-14 rounded-2xl font-heading font-semibold text-base transition-all duration-200 mb-4
                ${fileReady
                  ? 'bg-gradient-primary text-white pulse-glow hover:scale-[1.02]'
                  : 'glass text-bold-muted cursor-not-allowed'
                }
              `}
            >
              Build My Pipeline
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-bold-border" />
              <span className="font-sans text-bold-muted text-xs">or</span>
              <div className="flex-1 h-px bg-bold-border" />
            </div>

            <button
              onClick={onDemoMode}
              className="w-full h-14 rounded-2xl font-heading font-semibold text-base border-2 border-bold-purple/60 text-bold-purple hover:bg-bold-purple/10 hover:border-bold-purple transition-all duration-200 hover:scale-[1.01]"
            >
              Demo Mode — 10 Accounts Instantly
            </button>
            <p className="font-sans text-bold-muted text-xs text-center mt-3">
              Skips processing · perfect for the 3-minute pitch
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}