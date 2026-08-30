import {
  LayoutGrid,
  GitCompareArrows,
  Target,
  PieChart,
  Waypoints,
  Sparkles,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/app', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/app/compare', label: 'Compare Products', icon: GitCompareArrows },
  { to: '/app/goals', label: 'Goal Planner', icon: Target },
  { to: '/app/portfolio', label: 'Portfolio Analyzer', icon: PieChart },
  { to: '/app/simulator', label: 'Scenario Simulator', icon: Waypoints },
  { to: '/app/insights', label: 'AI Insights', icon: Sparkles },
]

export const SETTINGS_NAV_ITEM: NavItem = { to: '/app/settings', label: 'Settings', icon: Settings }
