import { NavLink } from 'react-router-dom'
import {
  LayoutGrid,
  GitCompareArrows,
  Target,
  PieChart,
  Waypoints,
  Sparkles,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/shared/logo-mark'

const NAV_ITEMS = [
  { to: '/app', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/app/compare', label: 'Compare Products', icon: GitCompareArrows },
  { to: '/app/goals', label: 'Goal Planner', icon: Target },
  { to: '/app/portfolio', label: 'Portfolio Analyzer', icon: PieChart },
  { to: '/app/simulator', label: 'Scenario Simulator', icon: Waypoints },
  { to: '/app/insights', label: 'AI Insights', icon: Sparkles },
]

export function Sidebar() {
  return (
    <aside className="hidden lg:flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface/60 backdrop-blur-xl sticky top-0">
      <div className="flex items-center gap-2.5 px-6 h-16 border-b border-border">
        <LogoMark size={30} />
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          ARTH<span className="text-gradient-brand">IQ</span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5 flex flex-col gap-1">
        <span className="px-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-ink-faint">
          Workspace
        </span>
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-signal-soft text-signal'
                  : 'text-ink-muted hover:text-ink hover:bg-surface-raised'
              )
            }
          >
            <Icon size={17} strokeWidth={2} />
            {label}
          </NavLink>
        ))}

        <span className="px-3 mt-6 mb-2 text-[10px] font-mono uppercase tracking-widest text-ink-faint">
          General
        </span>
        <NavLink
          to="/app/settings"
          className={({ isActive }) =>
            cn(
              'group flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-signal-soft text-signal'
                : 'text-ink-muted hover:text-ink hover:bg-surface-raised'
            )
          }
        >
          <Settings size={17} strokeWidth={2} />
          Settings
        </NavLink>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="rounded-[var(--radius-md)] border border-intel-dim/40 bg-intel-soft p-3.5">
          <div className="flex items-center gap-2 text-intel text-xs font-semibold">
            <Sparkles size={13} />
            AI Engine
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-ink-muted">
            Personalized insights are generated from your live risk profile and goals.
          </p>
        </div>
      </div>
    </aside>
  )
}
