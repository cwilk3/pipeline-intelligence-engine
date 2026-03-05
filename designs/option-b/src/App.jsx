import { useState } from 'react'
import { mockAccounts, keyStats, avgScore } from '../../shared/mockData.js'
import UploadScreen from './components/UploadScreen.jsx'
import ProcessingScreen from './components/ProcessingScreen.jsx'
import AccountList from './components/AccountList.jsx'
import AccountDetail from './components/AccountDetail.jsx'

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export default function App() {
  const [view, setView] = useState('upload')
  const [accounts, setAccounts] = useState([])
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [processingAccounts, setProcessingAccounts] = useState([])
  const [processingProgress, setProcessingProgress] = useState(0)
  const [processingMessage, setProcessingMessage] = useState('Analyzing your accounts...')

  const handleDemoMode = () => {
    setAccounts(mockAccounts)
    setView('list')
  }

  const handleBuildPipeline = async () => {
    const initial = mockAccounts.map(a => ({ ...a, status: 'pending', visible: false }))
    setProcessingAccounts(initial)
    setProcessingProgress(0)
    setProcessingMessage('Analyzing your accounts...')
    setView('processing')

    await delay(300)

    for (let i = 0; i < mockAccounts.length; i++) {
      // Make card appear
      setProcessingAccounts(prev => prev.map((a, idx) =>
        idx === i ? { ...a, visible: true, status: 'processing' } : a
      ))
      await delay(600)

      // Complete card
      setProcessingAccounts(prev => prev.map((a, idx) =>
        idx === i ? { ...a, status: 'complete' } : a
      ))
      setProcessingProgress(Math.round(((i + 1) / mockAccounts.length) * 100))

      if (i < mockAccounts.length - 1) await delay(300)
    }

    setProcessingMessage('Your pipeline is ready.')
    await delay(1000)

    const completed = mockAccounts.map(a => ({ ...a, status: 'complete' }))
    setAccounts(completed)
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
    <div className="min-h-screen bg-editorial-bg2 font-sans">
      {view === 'upload' && (
        <UploadScreen
          onDemoMode={handleDemoMode}
          onBuildPipeline={handleBuildPipeline}
          keyStats={keyStats}
        />
      )}
      {view === 'processing' && (
        <ProcessingScreen
          accounts={processingAccounts}
          progress={processingProgress}
          message={processingMessage}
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