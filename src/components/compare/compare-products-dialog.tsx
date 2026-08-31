import { X } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { CATEGORY_META } from '@/constants/category-meta'
import { formatCurrency, cn } from '@/lib/utils'
import type { FinancialProduct, RiskLevel } from '@/types/finance'

const RISK_TONE: Record<RiskLevel, 'signal' | 'gold' | 'alert'> = {
  low: 'signal',
  moderate: 'gold',
  high: 'alert',
}

const ROWS: { label: string; render: (p: FinancialProduct) => React.ReactNode }[] = [
  { label: 'Issuer', render: (p) => p.issuer },
  {
    label: 'Est. Return',
    render: (p) => (
      <span className="text-signal font-mono">
        {p.expectedReturnMin === p.expectedReturnMax
          ? `${p.expectedReturnMin}%`
          : `${p.expectedReturnMin}–${p.expectedReturnMax}%`}
      </span>
    ),
  },
  {
    label: 'Risk',
    render: (p) => (
      <Badge variant={RISK_TONE[p.riskLevel]} className="capitalize">
        {p.riskLevel}
      </Badge>
    ),
  },
  {
    label: 'Min. Investment',
    render: (p) => (p.minInvestment === 0 ? 'None' : formatCurrency(p.minInvestment)),
  },
  {
    label: 'Lock-in',
    render: (p) => (p.lockInMonths === 0 ? 'None' : `${p.lockInMonths} months`),
  },
  { label: 'Liquidity', render: (p) => <span className="capitalize">{p.liquidity}</span> },
]

export function CompareProductsDialog({
  products,
  open,
  onOpenChange,
  onRemove,
}: {
  products: FinancialProduct[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onRemove: (id: string) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Comparing {products.length} products</DialogTitle>
          <DialogDescription>Same attributes, side by side</DialogDescription>
        </DialogHeader>

        {products.length === 0 ? (
          <p className="text-sm text-ink-muted py-8 text-center">
            Nothing selected. Close this and pick up to 4 products to compare.
          </p>
        ) : (
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-sm border-collapse min-w-[520px]">
              <thead>
                <tr>
                  <th className="text-left py-2 pr-4 text-[10px] font-mono uppercase tracking-wider text-ink-faint w-28">
                    &nbsp;
                  </th>
                  {products.map((p) => {
                    const meta = CATEGORY_META[p.category]
                    return (
                      <th key={p.id} className="text-left py-2 px-3 align-top min-w-[150px]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                              style={{ background: `${meta.color}1A`, color: meta.color }}
                            >
                              <meta.icon size={13} />
                            </div>
                            <span className="text-xs font-semibold text-ink leading-tight">{p.name}</span>
                          </div>
                          <button
                            onClick={() => onRemove(p.id)}
                            className="text-ink-faint hover:text-alert transition-colors shrink-0"
                            aria-label={`Remove ${p.name} from comparison`}
                          >
                            <X size={13} />
                          </button>
                        </div>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row, i) => (
                  <tr key={row.label} className={cn(i % 2 === 0 && 'bg-surface-raised/40')}>
                    <td className="py-2.5 pr-4 text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                      {row.label}
                    </td>
                    {products.map((p) => (
                      <td key={p.id} className="py-2.5 px-3 text-xs text-ink">
                        {row.render(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
