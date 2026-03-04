import { useState } from 'react'
import { AppLayout } from './components/layout/app-layout'
import { Dashboard } from './components/dashboard/dashboard'
import { NewIssueModal } from './components/dashboard/new-issue-modal'
import { CommandPalette } from './components/layout/command-palette'
import { InboxPage } from './components/pages/inbox'
import { ProjectsPage } from './components/pages/projects'
import { ViewsPage } from './components/pages/views'
import type { SidebarPage } from './lib/data'

function App() {
  const [activePage, setActivePage] = useState<SidebarPage>('my-issues')

  const renderPage = () => {
    switch (activePage) {
      case 'inbox':
        return <InboxPage />
      case 'projects':
        return <ProjectsPage />
      case 'views':
        return <ViewsPage />
      case 'my-issues':
      case 'issues':
      case 'cycles':
      default:
        return <Dashboard />
    }
  }

  return (
    <>
      <AppLayout activePage={activePage} onPageChange={setActivePage}>
        {renderPage()}
      </AppLayout>
      <NewIssueModal />
      <CommandPalette />
    </>
  )
}

export default App
