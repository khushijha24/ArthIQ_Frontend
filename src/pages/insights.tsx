import { useMemo, useState } from 'react'
import { Sparkles, TrendingUp, AlertTriangle, ShieldAlert, ThumbsUp, ThumbsDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { MOCK_AI_INSIGHTS } from '@/constants/mock-data'
import type { AIInsight } from '@/types/finance'

const TYPE_META: Record<
  AIInsight['type'],
  { label: string; icon: typeof Sparkles; tone: 'signal' | 'intel' | 'gold' | 'alert' }
> = {
  allocation: { label: 'Allocation', icon: TrendingUp, tone: 'intel' },
  opportunity: { label: 'Opportunity', icon: Sparkles, tone: 'signal' },
  risk: { label: 'Risk', icon: ShieldAlert, tone: 'gold' },
  warning: { label: 'Warning', icon: AlertTriangle, tone: 'alert' },
}

const FILTERS: Array<{ value: AIInsight['type'] | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'allocation', label: 'Allocation' },
  { value: 'opportunity', label: 'Opportunity' },
  { value: 'risk', label: 'Risk' },
  { value: 'warning', label: 'Warning' },
]

export function InsightsPage() {
  const [filter, setFilter] = useState<AIInsight['type'] | 'all'>('all')
  // MOCK: replace with GET /api/insights. Feedback below should POST back
  // to the ML service so the recommendation model can learn from it.
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({})

  const filtered = useMemo(
    () => (filter === 'all' ? MOCK_AI_INSIGHTS : MOCK_AI_INSIGHTS.filter((i) => i.type === filter)),
    [filter]
  )

  const setVote = (id: string, vote: 'up' | 'down') => {
    setFeedback((prev) => {
      const next = { ...prev }
      if (next[id] === vote) {
        delete next[id]
      } else {
        next[id] = vote
      }
      return next
    })
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
              filter === f.value
                ? 'border-intel-dim bg-intel-soft text-intel'
                : 'border-border text-ink-muted hover:text-ink hover:bg-surface-raised'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filtered.map((insight) => {
          const meta = TYPE_META[insight.type]
          const vote = feedback[insight.id]
          return (
            <Card key={insight.id}>
              <CardContent className="pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)]',
                        meta.tone === 'signal' && 'bg-signal-soft text-signal',
                        meta.tone === 'intel' && 'bg-intel-soft text-intel',
                        meta.tone === 'gold' && 'bg-gold-soft text-gold',
                        meta.tone === 'alert' && 'bg-alert-soft text-alert'
                      )}
                    >
                      <meta.icon size={16} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-ink">{insight.title}</p>
                        <Badge variant={meta.tone}>{meta.label}</Badge>
                      </div>
                      <p className="mt-1.5 text-xs text-ink-muted leading-relaxed max-w-2xl">
                        {insight.explanation}
                      </p>
                    </div>
                  </div>
                  <Badge variant="neutral" className="shrink-0">
                    {insight.confidence}% confidence
                  </Badge>
                </div>

                <div className="mt-4 pt-3 border-t border-border-soft flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                    Was this useful?
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setVote(insight.id, 'up')}
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border transition-colors',
                        vote === 'up'
                          ? 'border-signal bg-signal-soft text-signal'
                          : 'border-border text-ink-faint hover:text-ink'
                      )}
                      aria-label="Mark helpful"
                    >
                      <ThumbsUp size={12} />
                    </button>
                    <button
                      onClick={() => setVote(insight.id, 'down')}
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] border transition-colors',
                        vote === 'down'
                          ? 'border-alert bg-alert-soft text-alert'
                          : 'border-border text-ink-faint hover:text-ink'
                      )}
                      aria-label="Mark not helpful"
                    >
                      <ThumbsDown size={12} />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-sm text-ink-muted">
            No insights of this type right now.
          </div>
        )}
      </div>
    </div>
  )
}
