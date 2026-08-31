import { Outlet, useMatches, useLocation } from 'react-router-dom'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'

interface RouteHandle {
  title?: string
  subtitle?: string
}

export function AppLayout() {
  const matches = useMatches()
  const location = useLocation()
  const current = [...matches].reverse().find((m) => (m.handle as RouteHandle)?.title)
  const handle = (current?.handle as RouteHandle) ?? {}

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar title={handle.title ?? 'ArthIQ'} subtitle={handle.subtitle} />
        <main className="p-4 sm:p-6 overflow-hidden">
          {/* Keying on pathname remounts this wrapper on navigation, which
              re-triggers the CSS animation below — a lightweight page
              transition without pulling framer-motion into the eager
              (non-lazy) part of the bundle. */}
          <div key={location.pathname} className="arthiq-page-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
