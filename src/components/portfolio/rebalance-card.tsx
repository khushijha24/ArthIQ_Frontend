import { ArrowRightLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { CATEGORY_META } from '@/constants/category-meta'
import type { ProductCategory } from '@/types/finance'

interface Suggestion {
  id: string
  action: string
  category: ProductCategory
  detail: string
  impact: 'high' | 'medium' | 'low'
}

const IMPACT_TONE = { high: 'alert', medium: 'gold', low: 'neutral' } as const

export function RebalanceCard({ suggestions }: { suggestions: Suggestion[] }) {
  return (
    <div className="space-y-3">
      {suggestions.map((s) => {
        const meta = CATEGORY_META[s.category]
        return (
          <div
            key={s.id}
            className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-4"
          >
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
              style={{ background: `${meta.color}1A`, color: meta.color }}
            >
              <ArrowRightLeft size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-ink">
                  {s.action} {meta.label}
                </p>
                <Badge variant={IMPACT_TONE[s.impact]} className="capitalize text-[9px] py-0.5 px-1.5">
                  {s.impact} impact
                </Badge>
              </div>
              <p className="mt-1 text-xs text-ink-muted leading-relaxed">{s.detail}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
