import { useState } from 'react'
import { mockAccounts, keyStats, avgScore } from '../../shared/mockData.js'
import UploadScreen from './components/UploadScreen.jsx'
import ProcessingScreen from './components/ProcessingScreen.jsx'
import AccountList from './components/AccountList.jsx'
import AccountDetail from './components/AccountDetail.jsx'

export default function App() {
  const [view, setView] = useState('upload') // 'upload' | 'processing' | 'list' | 'detail'
  const [accounts, setAccounts] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [processingLogs, setProcessingLogs] = useState([])
  const [processingProgress, setProcessingProgress] = useState(0)

  const handleDemoMode = () => {
    setAccounts(mockAccounts)
    setView('list')
  }

  const handleBuildPipeline = async () => {
    const processingAccounts = mockAccounts.map(a => ({ ...a, status: 'queued' }))
    setAccounts(processingAccounts)
    setProcessingLogs([])
    setProcessingProgress(0)
    setView('processing')

    const addLog = (line) => {
      setProcessingLogs(prev => [...prev, { id: Date.now() + Math.random(), text: line }])
    }

    addLog('> Pipeline Intelligence Engine initializing...')
    addLog('> Loading first-party signal data from Salesforce + Gong...')
    await delay(600)
    addLog('> Connecting to third-party research module...')
    await delay(400)
    addLog('> Starting sequential account analysis...')
    await delay(300)

    for (let i = 0; i < mockAccounts.length; i++) {
      const account = mockAccounts[i]
      setAccounts(prev => prev.map((a, idx) => idx === i ? { ...a, status: 'processing' } : a))

      addLog(``)
      addLog(`> Analyzing ${account.name}...`)
      await delay(300)
      addLog(`  [archetype: ${account.archetype}] [locations: ${account.locationCount.toLocaleString()}]`)
      await delay(200)

      const fpCount = account.intelligenceBrief.firstPartySignals.filter(s => !s.includes('Zero')).length
      addLog(`  [first-party: ${fpCount} signal${fpCount !== 1 ? 's' : ''}] [third-party: scanning web...]`)
      await delay(400)
      addLog(`  [scoring: running weighted analysis...]`)
      await delay(400)
      addLog(`  [outreach: generating dual-persona plays...]`)
      await delay(500)

      setAccounts(prev => prev.map((a, idx) =>
        idx === i ? { ...a, status: 'complete', score: account.score, priority: account.priority } : a
      ))
      setProcessingProgress(Math.round(((i + 1) / mockAccounts.length) * 100))

      const priorityTag = account.priority === 'Hot' ? '🔴' : account.priority === 'Warm' ? '🟡' : '⚪'
      addLog(`> ${account.name} complete. Score: ${account.score}/10 — ${account.priority} ${priorityTag}`)

      if (i < mockAccounts.length - 1) await delay(200)
    }

    await delay(400)
    addLog(``)
    addLog(`> Analysis complete. ${mockAccounts.length} accounts processed.`)
    addLog(`> ${mockAccounts.filter(a => a.priority === 'Hot').length} Hot | ${mockAccounts.filter(a => a.priority === 'Warm').length} Warm | ${mockAccounts.filter(a => a.priority === 'Cold').length} Cold`)
    addLog(`> Average score: ${avgScore}/10`)
    addLog(`> Navigating to results...`)

    await delay(1200)
    setView('list')
  }

  const handleSelectAccount = (account) => {
    setSelectedAccount(account)
    setView('detail')
  }

  const handleBackToList = () => {
    setView('list')
    setSelectedAccount(null)
  }

  return (
    <div className="min-h-screen bg-terminal-bg font-sans">
      {view === 'upload' && (
        <UploadScreen
          onDemoMode={handleDemoMode}
          onBuildPipeline={handleBuildPipeline}
          keyStats={keyStats}
        />
      )}
      {view === 'processing' && (
        <ProcessingScreen
          logs={processingLogs}
          accounts={accounts}
          progress={processingProgress}
        />
      )}
      {view === 'list' && (
        <AccountList
          accounts={accounts.length ? accounts : mockAccounts}
          onSelectAccount={handleSelectAccount}
          avgScore={avgScore}
        />
      )}
      {view === 'detail' && selectedAccount && (
        <AccountDetail
          account={selectedAccount}
          onBack={handleBackToList}
        />
      )}
    </div>
  )
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}