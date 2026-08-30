import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts'
import { buildProjectionSeries, monthsBetween } from '@/lib/finance-calc'
import { formatCurrency } from '@/lib/utils'
import type { Goal } from '@/types/finance'

const TODAY_ISO = new Date().toISOString().slice(0, 10)

const PRIORITY_TONE = { high: 'alert', medium: 'gold', low: 'neutral' } as const

export function GoalDetailDialog({
  goal,
  open,
  onOpenChange,
}: {
  goal: Goal | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  if (!goal) return null

  const totalMonths = monthsBetween(TODAY_ISO, goal.targetDate)
  const series = buildProjectionSeries({
    presentValue: goal.currentAmount,
    monthlyContribution: goal.monthlyContribution,
    annualRatePercent: goal.expectedReturnPercent ?? 10,
    totalMonths,
  })
  const projectedFinal = series[series.length - 1]?.value ?? goal.currentAmount
  const onTrack = projectedFinal >= goal.targetAmount * 0.98

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <DialogTitle>{goal.name}</DialogTitle>
            <Badge variant={PRIORITY_TONE[goal.priority]} className="capitalize">
              {goal.priority} priority
            </Badge>
          </div>
          <DialogDescription>
            Target of {formatCurrency(goal.targetAmount, { compact: true })} by{' '}
            {new Date(goal.targetDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="rounded-[var(--radius-md)] border border-border-soft p-3">
            <p className="text-[10px] font-mono uppercase text-ink-faint">Saved so far</p>
            <p className="mt-1 text-sm font-mono text-ink">
              {formatCurrency(goal.currentAmount, { compact: true })}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border-soft p-3">
            <p className="text-[10px] font-mono uppercase text-ink-faint">Monthly SIP</p>
            <p className="mt-1 text-sm font-mono text-signal">
              {formatCurrency(goal.monthlyContribution, { compact: true })}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-border-soft p-3">
            <p className="text-[10px] font-mono uppercase text-ink-faint">Projected value</p>
            <p className="mt-1 text-sm font-mono text-ink">
              {formatCurrency(Math.round(projectedFinal), { compact: true })}
            </p>
          </div>
        </div>

        <div
          className={
            onTrack
              ? 'mb-5 rounded-[var(--radius-md)] border border-signal-dim/40 bg-signal-soft px-4 py-2.5 text-xs text-signal'
              : 'mb-5 rounded-[var(--radius-md)] border border-alert/30 bg-alert-soft px-4 py-2.5 text-xs text-alert'
          }
        >
          {onTrack
            ? `On track — projected to reach the goal by the target date at the current contribution.`
            : `Off track — at this contribution, you're projected to reach ${formatCurrency(
                Math.round(projectedFinal),
                { compact: true }
              )}, short of the ${formatCurrency(goal.targetAmount, { compact: true })} target.`}
        </div>

        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="goalGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-intel)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--color-intel)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 6" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="var(--color-ink-faint)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(m) => `${Math.round(m / 12)}y`}
              />
              <YAxis
                stroke="var(--color-ink-faint)"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                width={44}
                tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
              />
              <ReferenceLine
                y={goal.targetAmount}
                stroke="var(--color-gold)"
                strokeDasharray="4 4"
                label={{ value: 'Target', fill: 'var(--color-gold)', fontSize: 10, position: 'insideTopRight' }}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--color-surface-raised)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 10,
                  fontSize: 12,
                }}
                labelFormatter={(m) => `Year ${(Number(m) / 12).toFixed(1)}`}
                formatter={(v) => [formatCurrency(Math.round(Number(v))), 'Projected value']}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--color-intel)"
                strokeWidth={2}
                fill="url(#goalGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </DialogContent>
    </Dialog>
  )
}
