import { Calendar, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency, cn } from '@/lib/utils'
import type { Goal } from '@/types/finance'

const PRIORITY_TONE = { high: 'alert', medium: 'gold', low: 'neutral' } as const

export function GoalCard({
  goal,
  onOpen,
  onDelete,
}: {
  goal: Goal
  onOpen: () => void
  onDelete: () => void
}) {
  const pct = Math.min(100, (goal.currentAmount / goal.targetAmount) * 100)
  const targetLabel = new Date(goal.targetDate).toLocaleDateString('en-IN', {
    month: 'short',
    year: 'numeric',
  })

  return (
    <Card
      className="group relative cursor-pointer hover:border-signal-dim transition-colors"
      onClick={onOpen}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-ink leading-tight pr-5">{goal.name}</p>
          <Badge variant={PRIORITY_TONE[goal.priority]} className="capitalize shrink-0">
            {goal.priority}
          </Badge>
        </div>

        <p className="mt-2 text-xs text-ink-muted font-mono">
          {formatCurrency(goal.currentAmount, { compact: true })} of{' '}
          {formatCurrency(goal.targetAmount, { compact: true })}
        </p>

        <div className="mt-3 h-1.5 w-full rounded-full bg-surface-raised overflow-hidden">
          <div className={cn('h-full rounded-full bg-signal')} style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-ink-faint">{Math.round(pct)}% complete</span>
          <span className="flex items-center gap-1 text-[11px] text-ink-faint">
            <Calendar size={11} /> {targetLabel}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-border-soft flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase text-ink-faint">Monthly SIP</span>
          <span className="text-xs font-mono text-signal">
            {formatCurrency(goal.monthlyContribution, { compact: true })}
          </span>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
        className="absolute top-4 right-4 flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] text-ink-faint opacity-0 group-hover:opacity-100 hover:text-alert transition-opacity"
        aria-label={`Delete ${goal.name}`}
      >
        <Trash2 size={13} />
      </button>
    </Card>
  )
}
