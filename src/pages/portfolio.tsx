import { AlertTriangle, ShieldCheck } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from 'recharts'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SignalRing } from '@/components/shared/signal-ring'
import { HoldingsTable } from '@/components/portfolio/holdings-table'
import { RebalanceCard } from '@/components/portfolio/rebalance-card'
import { CATEGORY_META } from '@/constants/category-meta'
import { MOCK_HOLDINGS, MOCK_REBALANCE_SUGGESTIONS, MOCK_PORTFOLIO_HEALTH } from '@/constants/mock-data'

export function PortfolioAnalyzerPage() {
  // MOCK: replace with GET /api/portfolio/holdings + POST /api/portfolio/analyze
  const holdings = MOCK_HOLDINGS
  const topHolding = [...holdings].sort((a, b) => b.allocationPercent - a.allocationPercent)[0]
  const isConcentrated = topHolding.allocationPercent >= 25

  const allocationByCategory = holdings.map((h) => ({
    category: h.category,
    label: CATEGORY_META[h.category].label,
    value: h.allocationPercent,
    color: CATEGORY_META[h.category].color,
  }))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Health + concentration */}
        <Card>
          <CardHeader>
            <CardTitle>Health Score</CardTitle>
            <CardDescription>Diversification, risk fit &amp; momentum</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <SignalRing value={MOCK_PORTFOLIO_HEALTH} label="Score" size={128} strokeWidth={10} />
            <div
              className={
                isConcentrated
                  ? 'mt-8 flex items-start gap-2 rounded-[var(--radius-md)] border border-alert/30 bg-alert-soft p-3 text-xs text-alert'
                  : 'mt-8 flex items-start gap-2 rounded-[var(--radius-md)] border border-signal-dim/40 bg-signal-soft p-3 text-xs text-signal'
              }
            >
              {isConcentrated ? <AlertTriangle size={14} className="shrink-0 mt-0.5" /> : <ShieldCheck size={14} className="shrink-0 mt-0.5" />}
              <span>
                {isConcentrated
                  ? `${topHolding.productName} is ${topHolding.allocationPercent}% of your portfolio — above the 25% concentration threshold.`
                  : 'No single holding exceeds the 25% concentration threshold.'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Category exposure bar chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Category Exposure</CardTitle>
            <CardDescription>Allocation percentage by product category</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={allocationByCategory} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 6" stroke="var(--color-border)" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="var(--color-ink-faint)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="label"
                  stroke="var(--color-ink-faint)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={90}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${v}%`, 'Allocation']}
                  cursor={{ fill: 'var(--color-surface-raised)' }}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={16}>
                  {allocationByCategory.map((c) => (
                    <Cell key={c.category} fill={c.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Holdings table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>All Holdings</CardTitle>
            <CardDescription>Click a column to sort</CardDescription>
          </CardHeader>
          <CardContent>
            <HoldingsTable holdings={holdings} />
          </CardContent>
        </Card>

        {/* Rebalancing suggestions */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Rebalancing</CardTitle>
              <CardDescription>Suggested adjustments</CardDescription>
            </div>
            <Badge variant="intel">{MOCK_REBALANCE_SUGGESTIONS.length}</Badge>
          </CardHeader>
          <CardContent>
            <RebalanceCard suggestions={MOCK_REBALANCE_SUGGESTIONS} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
