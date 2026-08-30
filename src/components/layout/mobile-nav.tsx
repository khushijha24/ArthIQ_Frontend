import { useState } from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { NavLink } from 'react-router-dom'
import { Menu, X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LogoMark } from '@/components/shared/logo-mark'
import { NAV_ITEMS, SETTINGS_NAV_ITEM } from '@/constants/nav-items'

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger asChild>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface text-ink-muted hover:text-ink transition-colors lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm arthiq-fade-in lg:hidden" />
        <DialogPrimitive.Content
          className={cn(
            'fixed left-0 top-0 z-50 h-screen w-72 max-w-[85vw]',
            'flex flex-col bg-surface border-r border-border shadow-[var(--shadow-card)]',
            'arthiq-slide-in-left lg:hidden'
          )}
        >
          <DialogPrimitive.Title className="sr-only">Navigation menu</DialogPrimitive.Title>

          <div className="flex items-center justify-between px-5 h-16 border-b border-border">
            <LogoMark size={28} />
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] text-ink-faint hover:text-ink transition-colors"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </DialogPrimitive.Close>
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
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors',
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
              to={SETTINGS_NAV_ITEM.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-signal-soft text-signal'
                    : 'text-ink-muted hover:text-ink hover:bg-surface-raised'
                )
              }
            >
              <SETTINGS_NAV_ITEM.icon size={17} strokeWidth={2} />
              {SETTINGS_NAV_ITEM.label}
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
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
