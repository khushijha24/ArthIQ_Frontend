import { useMemo, useState } from 'react'
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react'
import { CATEGORY_META } from '@/constants/category-meta'
import { formatCurrency, formatPercent, cn } from '@/lib/utils'
import type { PortfolioHolding } from '@/types/finance'

type SortKey = 'productName' | 'investedAmount' | 'currentValue' | 'gain' | 'allocationPercent'

export function HoldingsTable({ holdings }: { holdings: PortfolioHolding[] }) {
  const [sortKey, setSortKey] = useState<SortKey>('allocationPercent')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const rows = useMemo(() => {
    const withGain = holdings.map((h) => ({
      ...h,
      gain: h.currentValue - h.investedAmount,
      gainPercent: ((h.currentValue - h.investedAmount) / h.investedAmount) * 100,
    }))
    return [...withGain].sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1
      if (sortKey === 'productName') return a.productName.localeCompare(b.productName) * dir
      return (a[sortKey] - b[sortKey]) * dir
    })
  }, [holdings, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const columns: { key: SortKey; label: string; align?: 'right' }[] = [
    { key: 'productName', label: 'Holding' },
    { key: 'investedAmount', label: 'Invested', align: 'right' },
    { key: 'currentValue', label: 'Current', align: 'right' },
    { key: 'gain', label: 'Gain / Loss', align: 'right' },
    { key: 'allocationPercent', label: 'Allocation', align: 'right' },
  ]

  return (
    <div className="overflow-x-auto -mx-5 px-5">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border-soft">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'py-2.5 text-[10px] font-mono uppercase tracking-wider text-ink-faint cursor-pointer select-none',
                  col.align === 'right' ? 'text-right' : 'text-left'
                )}
                onClick={() => toggleSort(col.key)}
              >
                <span className={cn('inline-flex items-center gap-1', col.align === 'right' && 'flex-row-reverse')}>
                  {col.label}
                  {sortKey === col.key ? (
                    sortDir === 'asc' ? (
                      <ArrowUp size={11} />
                    ) : (
                      <ArrowDown size={11} />
                    )
                  ) : (
                    <ArrowUpDown size={11} className="opacity-40" />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((h) => {
            const meta = CATEGORY_META[h.category]
            return (
              <tr key={h.id} className="border-b border-border-soft last:border-0 hover:bg-surface-raised/50">
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)]"
                      style={{ background: `${meta.color}1A`, color: meta.color }}
                    >
                      <meta.icon size={13} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink">{h.productName}</p>
                      <p className="text-[10px] text-ink-faint">{meta.label}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-right font-mono text-xs text-ink-muted">
                  {formatCurrency(h.investedAmount, { compact: true })}
                </td>
                <td className="py-3 text-right font-mono text-xs text-ink">
                  {formatCurrency(h.currentValue, { compact: true })}
                </td>
                <td className="py-3 text-right font-mono text-xs">
                  <span className={h.gain >= 0 ? 'text-signal' : 'text-alert'}>
                    {formatCurrency(h.gain, { compact: true })}
                    <span className="ml-1 text-[10px] opacity-80">
                      ({formatPercent(h.gainPercent, { decimals: 1 })})
                    </span>
                  </span>
                </td>
                <td className="py-3 text-right font-mono text-xs text-ink">{h.allocationPercent}%</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
