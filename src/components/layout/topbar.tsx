import { Bell, Search, ChevronDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MobileNav } from './mobile-nav'

interface TopbarProps {
  title: string
  subtitle?: string
}

export function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-3 border-b border-border bg-canvas/80 backdrop-blur-xl px-4 sm:px-6">
      <div className="flex items-center gap-3 min-w-0">
        <MobileNav />
        <div className="min-w-0">
          <h1 className="font-display text-base sm:text-lg font-semibold text-ink leading-none truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-xs text-ink-muted truncate hidden sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="relative hidden md:block">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint"
          />
          <Input
            placeholder="Search products, goals…"
            className="w-64 pl-9 h-9 bg-surface"
          />
        </div>

        <button
          type="button"
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface text-ink-muted hover:text-ink transition-colors"
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-signal" />
        </button>

        <button
          type="button"
          className="flex items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface py-1.5 pl-1.5 pr-2 sm:pr-2.5 hover:bg-surface-raised transition-colors shrink-0"
        >
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-intel text-[11px] font-semibold text-white">
            AK
          </div>
          <span className="text-xs font-medium text-ink hidden sm:inline">Arjun</span>
          <Badge variant="signal" className="hidden sm:inline-flex py-0.5 px-1.5 text-[9px]">
            Moderate
          </Badge>
          <ChevronDown size={13} className="text-ink-faint hidden sm:block" />
        </button>
      </div>
    </header>
  )
}
