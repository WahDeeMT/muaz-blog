import type { ReactNode } from 'react'
import { Sidebar } from '../navigation/Sidebar'
import { TopNav } from './TopNav'
import { RightSidebar } from './RightSidebar'

type AppShellProps = {
  children: ReactNode
  showRightSidebar?: boolean
}

export function AppShell({ children, showRightSidebar = false }: AppShellProps) {
  return (
    <div className="app-shell flex min-h-screen bg-background-primary text-primary">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col border-l border-subtle">
        <TopNav />
        <main className="flex flex-1 gap-4 px-6 pb-6 pt-4 lg:px-8 lg:pb-8">
          <section className="glass-panel flex-1 p-4 lg:p-6">{children}</section>
          {showRightSidebar && (
            <aside className="hidden w-80 lg:block">
              <RightSidebar />
            </aside>
          )}
        </main>
      </div>
    </div>
  )
}

