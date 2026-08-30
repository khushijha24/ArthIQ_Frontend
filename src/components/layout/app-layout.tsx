import { Outlet, useMatches } from 'react-router-dom'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'

interface RouteHandle {
  title?: string
  subtitle?: string
}

export function AppLayout() {
  const matches = useMatches()
  const current = [...matches].reverse().find((m) => (m.handle as RouteHandle)?.title)
  const handle = (current?.handle as RouteHandle) ?? {}

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar title={handle.title ?? 'ArthIQ'} subtitle={handle.subtitle} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
