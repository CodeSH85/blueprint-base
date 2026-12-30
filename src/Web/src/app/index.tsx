import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { TestComponent } from '@/components/test'
import { SideBar } from '@/components/system/side-bar'
import { TopBar } from '@/components/system/top-bar'
import { FolderOpen, LayoutDashboard, PanelLeftClose, PanelLeftOpen } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home
})

function Home() {
  const modules = [
    {
      name: 'Dashboard',
      key: 'dashboard',
      icon: <LayoutDashboard />
    },
    {
      name: 'Browse',
      key: 'browse',
      icon: <FolderOpen />
    }
  ]

  const [isExpanded, setIsExpanded] = useState(false)

  const topBarItems = [
    {
      key: 'sidebarToggle',
      label: 'Toggle sidebar',
      icon: isExpanded ? <PanelLeftClose /> : <PanelLeftOpen />,
      onClick: () => setIsExpanded(!isExpanded)
    }
  ]

  return (
    <main className="flex flex-col root h-full">
      <TopBar items={topBarItems} />
      <div className="flex grow overflow-hidden">
        <SideBar expand={isExpanded} modules={modules} />
        <div className="flex-1 p-4 overflow-auto">
          <TestComponent />
        </div>
      </div>
    </main>
  )
}
