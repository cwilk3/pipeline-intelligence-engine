import { useState } from 'react'

export default function UploadScreen({ onDemoMode, onBuildPipeline, keyStats }) {
  const [dragging, setDragging] = useState(false)
  const [fileReady, setFileReady] = useState(false)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Nav */}
      <nav className="border-b border-editorial-border px-8 py-4 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-editorial-indigo text-xl">Pipeline</span>
          <span className="font-serif font-bold text-editorial-text text-xl">Intelligence</span>
        </div>
        <span className="font-sans text-editorial-muted text-xs tracking-wide uppercase">Falcon Sprint · BirdEye 2026</span>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-12 max-w-2xl">
          <p className="font-sans text-editorial-indigo text-sm font-semibold tracking-wider uppercase mb-4">
            Account Prioritization Engine
          </p>
          <h1 className="font-serif font-bold text-5xl text-editorial-text leading-tight mb-4">
            Stop guessing.<br />
            <span className="text-editorial-indigo">Start prioritizing.</span>
          </h1>
          <p className="font-sans text-editorial-muted text-lg leading-relaxed">
            Upload a CSV of accounts. Get research-backed scores, competitive intelligence, and ready-to-send outreach for every account in under 90 seconds.
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 w-full max-w-3xl">
          {keyStats.map((s, i) => (
            <div key={i} className="bg-white border border-editorial-border rounded-xl p-5 text-center shadow-sm">
              <div className="font-serif font-bold text-3xl text-editorial-indigo mb-1">{s.stat}</div>
              <div className="font-sans text-editorial-muted text-xs leading-tight">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Upload Card */}
        <div className="w-full max-w-lg bg-white border border-editorial-border rounded-2xl shadow-sm p-8">
          {/* Drop Zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); setFileReady(true) }}
            onClick={() => document.getElementById('b-file-input').click()}
            className={`
              border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 mb-6
              ${dragging
                ? 'border-editorial-indigo bg-editorial-coldBg'
                : fileReady
                ? 'border-editorial-green bg-editorial-greenBg'
                : 'border-editorial-border hover:border-editorial-indigo hover:bg-editorial-bg3'
              }
            `}
          >
            <input id="b-file-input" type="file" accept=".csv" className="hidden" onChange={() => setFileReady(true)} />
            {fileReady ? (
              <>
                <div className="text-editorial-green text-3xl mb-2">✓</div>
                <p className="font-sans font-medium text-editorial-green">CSV ready to process</p>
              </>
            ) : (
              <>
                <svg className="w-10 h-10 text-editorial-stone mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <p className="font-sans font-medium text-editorial-text mb-1">Drop your Salesforce account CSV here</p>
                <p className="font-sans text-editorial-muted text-sm">or click to browse · .csv files only</p>
              </>
            )}
          </div>

          {/* Buttons */}
          <button
            onClick={onBuildPipeline}
            disabled={!fileReady}
            className={`
              w-full h-12 rounded-xl font-sans font-semibold text-sm transition-all duration-150 mb-3
              ${fileReady
                ? 'bg-editorial-indigo text-white hover:bg-indigo-700 shadow-sm'
                : 'bg-editorial-bg3 text-editorial-stone cursor-not-allowed'
              }
            `}
          >
            Build My Pipeline
          </button>

          <div className="flex items-center gap-3 mb-3">
            <div className="flex-1 h-px bg-editorial-border" />
            <span className="font-sans text-editorial-muted text-xs">or</span>
            <div className="flex-1 h-px bg-editorial-border" />
          </div>

          <button
            onClick={onDemoMode}
            className="w-full h-12 rounded-xl font-sans font-semibold text-sm border-2 border-editorial-indigo text-editorial-indigo hover:bg-editorial-coldBg transition-all duration-150"
          >
            Demo Mode — Load 10 Accounts Instantly
          </button>
          <p className="font-sans text-editorial-muted text-xs text-center mt-2">
            Skips processing · jumps straight to results · perfect for the 3-minute demo
          </p>
        </div>
      </div>
    </div>
  )
}