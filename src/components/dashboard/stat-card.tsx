import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

interface StatCardProps {
  label: string
  value: string
  delta?: string
  deltaUp?: boolean
  icon: LucideIcon
  tone?: 'signal' | 'intel' | 'gold'
}

export function StatCard({ label, value, delta, deltaUp = true, icon: Icon, tone = 'signal' }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <span className="text-xs font-mono uppercase tracking-wider text-ink-muted">{label}</span>
        <div
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)]',
            tone === 'signal' && 'bg-signal-soft text-signal',
            tone === 'intel' && 'bg-intel-soft text-intel',
            tone === 'gold' && 'bg-gold-soft text-gold'
          )}
        >
          <Icon size={15} />
        </div>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-2xl font-semibold text-ink tracking-tight">{value}</span>
      </div>
      {delta && (
        <span className={cn('mt-1 inline-block text-xs font-mono', deltaUp ? 'text-signal' : 'text-alert')}>
          {delta}
        </span>
      )}
    </Card>
  )
}
