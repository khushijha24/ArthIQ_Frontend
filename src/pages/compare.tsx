import { useMemo, useState } from 'react'
import { Search, ArrowUpDown, Plus, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CompareProductsDialog } from '@/components/compare/compare-products-dialog'
import { CATEGORY_META } from '@/constants/category-meta'
import { MOCK_PRODUCTS } from '@/constants/mock-data'
import { formatCurrency, cn } from '@/lib/utils'
import type { ProductCategory, RiskLevel } from '@/types/finance'

const CATEGORY_FILTERS: Array<{ value: ProductCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'savings', label: 'Savings' },
  { value: 'fd', label: 'FD' },
  { value: 'rd', label: 'RD' },
  { value: 'mutual_fund', label: 'Mutual Funds' },
  { value: 'stock', label: 'Stocks' },
  { value: 'bond', label: 'Bonds' },
  { value: 'etf', label: 'ETFs' },
  { value: 'gold', label: 'Gold' },
]

const RISK_TONE: Record<RiskLevel, 'signal' | 'gold' | 'alert'> = {
  low: 'signal',
  moderate: 'gold',
  high: 'alert',
}

export function ComparePage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ProductCategory | 'all'>('all')
  const [selected, setSelected] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)

  const filtered = useMemo(() => {
    return MOCK_PRODUCTS.filter((p) => {
      const matchesCategory = category === 'all' || p.category === category
      const matchesQuery =
        query.trim() === '' ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.issuer.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [query, category])

  const toggleSelected = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 4) {
        toast('You can compare up to 4 products at a time')
        return prev
      }
      return [...prev, id]
    })
  }

  const selectedProducts = MOCK_PRODUCTS.filter((p) => selected.includes(p.id))

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product or issuer…"
            className="pl-9 bg-surface"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setCategory(f.value)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                category === f.value
                  ? 'border-signal-dim bg-signal-soft text-signal'
                  : 'border-border text-ink-muted hover:text-ink hover:bg-surface-raised'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {selected.length > 0 && (
        <div className="flex items-center justify-between rounded-[var(--radius-md)] border border-intel-dim/40 bg-intel-soft px-4 py-3">
          <p className="text-xs text-intel">
            {selected.length} product{selected.length > 1 ? 's' : ''} selected for comparison
          </p>
          <Button variant="intel" size="sm" onClick={() => setCompareOpen(true)}>
            Compare selected <ArrowUpDown size={13} />
          </Button>
        </div>
      )}

      {/* Product grid */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p) => {
          const meta = CATEGORY_META[p.category]
          const isSelected = selected.includes(p.id)
          return (
            <Card
              key={p.id}
              className={cn(
                'transition-colors',
                isSelected ? 'border-signal-dim' : 'hover:border-border'
              )}
            >
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)]"
                      style={{ background: `${meta.color}1A`, color: meta.color }}
                    >
                      <meta.icon size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink leading-tight">{p.name}</p>
                      <p className="text-xs text-ink-faint">{p.issuer}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSelected(p.id)}
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border transition-colors',
                      isSelected
                        ? 'border-signal bg-signal text-canvas'
                        : 'border-border text-ink-faint hover:text-ink'
                    )}
                    aria-label={isSelected ? 'Remove from comparison' : 'Add to comparison'}
                  >
                    {isSelected ? <Check size={14} /> : <Plus size={14} />}
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                      Est. Return
                    </p>
                    <p className="mt-0.5 text-sm font-mono text-signal">
                      {p.expectedReturnMin === p.expectedReturnMax
                        ? `${p.expectedReturnMin}%`
                        : `${p.expectedReturnMin}–${p.expectedReturnMax}%`}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                      Min. Investment
                    </p>
                    <p className="mt-0.5 text-sm font-mono text-ink">
                      {p.minInvestment === 0 ? 'None' : formatCurrency(p.minInvestment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                      Lock-in
                    </p>
                    <p className="mt-0.5 text-sm font-mono text-ink">
                      {p.lockInMonths === 0 ? 'None' : `${p.lockInMonths} mo`}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
                      Liquidity
                    </p>
                    <p className="mt-0.5 text-sm font-mono text-ink capitalize">{p.liquidity}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <Badge variant={RISK_TONE[p.riskLevel]} className="capitalize">
                    {p.riskLevel} risk
                  </Badge>
                  <span className="text-[10px] text-ink-faint">{meta.label}</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-ink-muted text-sm">
          No products match your search. Try a different term or category.
        </div>
      )}

      <CompareProductsDialog
        products={selectedProducts}
        open={compareOpen}
        onOpenChange={setCompareOpen}
        onRemove={(id) => setSelected((prev) => prev.filter((x) => x !== id))}
      />
    </div>
  )
}
