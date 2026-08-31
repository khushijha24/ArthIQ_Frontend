import { useEffect, useState } from 'react'
import { Wallet, TrendingUp, Percent, ArrowUpRight, Sparkles, ChevronRight, Banknote } from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { StatCard } from '@/components/dashboard/stat-card'
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton'
import { SignalRing } from '@/components/shared/signal-ring'
import { CATEGORY_META } from '@/constants/category-meta'
import { formatCurrency, formatPercent, cn } from '@/lib/utils'
import {
  MOCK_PORTFOLIO_SUMMARY,
  MOCK_PORTFOLIO_HEALTH,
  MOCK_PORTFOLIO_TIMELINE,
  MOCK_HOLDINGS,
  MOCK_GOALS,
  MOCK_AI_INSIGHTS,
  MOCK_RISK_PROFILE,
} from '@/constants/mock-data'

export function DashboardPage() {
  const s = MOCK_PORTFOLIO_SUMMARY

  // MOCK: this simulated delay stands in for the real network latency of
  // GET /api/portfolio/summary etc. Once real API calls replace the MOCK_*
  // constants, swap this for actual loading/error state from that request —
  // this skeleton pattern is the one to replicate on other pages.
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 550)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <DashboardSkeleton />

  return (
    <div className="space-y-6">
      {/* Stat row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Current Value"
          value={formatCurrency(s.currentValue, { compact: true })}
          delta={formatPercent(s.returnsPercent)}
          icon={Wallet}
          tone="signal"
        />
        <StatCard
          label="Total Invested"
          value={formatCurrency(s.investedAmount, { compact: true })}
          icon={Banknote}
          tone="intel"
        />
        <StatCard
          label="Total Returns"
          value={formatCurrency(s.totalReturns, { compact: true })}
          delta={formatPercent(s.returnsPercent)}
          icon={TrendingUp}
          tone="signal"
        />
        <StatCard
          label="XIRR"
          value={`${s.xirr}%`}
          delta="Annualized"
          deltaUp
          icon={Percent}
          tone="gold"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Portfolio timeline */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Portfolio Value</CardTitle>
              <CardDescription>Last 7 months</CardDescription>
            </div>
            <Badge variant="signal">
              <ArrowUpRight size={11} /> +{s.returnsPercent}%
            </Badge>
          </CardHeader>
          <CardContent className="h-72 pr-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_PORTFOLIO_TIMELINE} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-signal)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-signal)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke="var(--color-border)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="var(--color-ink-faint)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--color-ink-faint)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  width={48}
                />
                <Tooltip
                  contentStyle={{
                    background: 'var(--color-surface-raised)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                  labelStyle={{ color: 'var(--color-ink-muted)' }}
                  formatter={(v) => [formatCurrency(Number(v ?? 0)), 'Value']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="var(--color-signal)"
                  strokeWidth={2}
                  fill="url(#portfolioGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Portfolio health */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Health</CardTitle>
            <CardDescription>Diversification, risk fit &amp; momentum</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center pt-2">
            <SignalRing value={MOCK_PORTFOLIO_HEALTH} label="Score" size={140} strokeWidth={11} />
            <div className="mt-8 w-full space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">Risk profile</span>
                <Badge variant="intel" className="capitalize">{MOCK_RISK_PROFILE.level}</Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">Horizon</span>
                <span className="text-ink font-mono">{MOCK_RISK_PROFILE.horizonYears} yrs</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-ink-muted">Risk score</span>
                <span className="text-ink font-mono">{MOCK_RISK_PROFILE.score}/100</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Allocation */}
        <Card>
          <CardHeader>
            <CardTitle>Allocation</CardTitle>
            <CardDescription>By product category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_HOLDINGS}
                    dataKey="allocationPercent"
                    nameKey="category"
                    innerRadius={48}
                    outerRadius={68}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {MOCK_HOLDINGS.map((h) => (
                      <Cell key={h.id} fill={CATEGORY_META[h.category].color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface-raised)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                    formatter={(v, _n, p) => [
                      `${v}%`,
                      CATEGORY_META[(p.payload as { category: keyof typeof CATEGORY_META }).category].label,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {MOCK_HOLDINGS.map((h) => {
                const meta = CATEGORY_META[h.category]
                return (
                  <div key={h.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: meta.color }} />
                      <span className="text-ink-muted">{meta.label}</span>
                    </div>
                    <span className="font-mono text-ink">{h.allocationPercent}%</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles size={15} className="text-intel" /> AI Insights
              </CardTitle>
              <CardDescription>Personalized to your profile and goals</CardDescription>
            </div>
            <Button variant="ghost" size="sm">
              View all <ChevronRight size={14} />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_AI_INSIGHTS.map((insight) => (
              <div
                key={insight.id}
                className="rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-ink">{insight.title}</p>
                  <Badge
                    variant={
                      insight.type === 'warning' || insight.type === 'risk' ? 'alert' : 'intel'
                    }
                    className="shrink-0"
                  >
                    {insight.confidence}%
                  </Badge>
                </div>
                <p className="mt-1.5 text-xs text-ink-muted leading-relaxed">{insight.explanation}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Goals strip */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Goals in progress</CardTitle>
            <CardDescription>Tracking against target date and contribution</CardDescription>
          </div>
          <Button variant="ghost" size="sm">
            Manage goals <ChevronRight size={14} />
          </Button>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_GOALS.map((g) => {
            const pct = Math.min(100, (g.currentAmount / g.targetAmount) * 100)
            return (
              <div key={g.id} className="rounded-[var(--radius-md)] border border-border-soft p-4">
                <p className="text-sm font-medium text-ink truncate">{g.name}</p>
                <p className="mt-1 text-xs text-ink-muted font-mono">
                  {formatCurrency(g.currentAmount, { compact: true })} / {formatCurrency(g.targetAmount, { compact: true })}
                </p>
                <div className="mt-3 h-1.5 w-full rounded-full bg-surface-raised overflow-hidden">
                  <div
                    className={cn('h-full rounded-full bg-signal')}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-ink-faint">{Math.round(pct)}% complete</p>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </div>
  )
}
