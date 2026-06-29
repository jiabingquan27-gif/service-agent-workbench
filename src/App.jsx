import { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import AgentWorkbench from './components/AgentWorkbench'
import CaseLibrary from './components/CaseLibrary'
import Rules from './components/Rules'
import ProjectInfo from './components/ProjectInfo'

const pages = {
  home: Home,
  workbench: AgentWorkbench,
  cases: CaseLibrary,
  rules: Rules,
  info: ProjectInfo,
}

export default function App() {
  const [activePage, setActivePage] = useState('home')
  const [prefill, setPrefill] = useState(null)
  const ActivePage = pages[activePage]

  const openWorkbenchWithCase = (caseItem) => {
    setPrefill({
      scenario: caseItem.scenario,
      message: caseItem.message,
      sourceId: caseItem.id,
    })
    setActivePage('workbench')
  }

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <Header activePage={activePage} onNavigate={setActivePage} />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <ActivePage
          onNavigate={setActivePage}
          onUseCase={openWorkbenchWithCase}
          prefill={prefill}
          onPrefillConsumed={() => setPrefill(null)}
        />
      </main>
    </div>
  )
}
