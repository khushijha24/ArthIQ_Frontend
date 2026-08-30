import { useMemo, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts'
import { Waypoints, TrendingDown, TrendingUp, Wallet } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { StatCard } from '@/components/dashboard/stat-card'
import { ScenarioControls, type ScenarioState } from '@/components/simulator/scenario-controls'
import { buildScenarioSeries } from '@/lib/finance-calc'
import { formatCurrency } from '@/lib/utils'

const INITIAL_STATE: ScenarioState = {
  presentValue: 900000,
  monthlyContribution: 20000,
  annualReturnPercent: 11,
  years: 15,
  shockPercent: 20,
  shockYear: 5,
  pauseMonths: 3,
}

export function SimulatorPage() {
  const [state, setState] = useState<ScenarioState>(INITIAL_STATE)

  const series = useMemo(
    () =>
      buildScenarioSeries({
        presentValue: state.presentValue,
        monthlyContribution: state.monthlyContribution,
        annualRatePercent: state.annualReturnPercent,
        totalMonths: state.years * 12,
        shockPercent: state.shockPercent,
        shockMonth: state.shockYear * 12,
        pauseMonths: state.pauseMonths,
      }),
    [state]
  )

  const final = series[series.length - 1]
  const gap = final ? final.baseline - final.scenario : 0
  const gapPercent = final && final.baseline > 0 ? (gap / final.baseline) * 100 : 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Controls */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Waypoints size={15} className="text-intel" /> Build a Scenario
            </CardTitle>
            <CardDescription>Adjust the sliders — the chart updates instantly</CardDescription>
          </CardHeader>
          <CardContent>
            <ScenarioControls state={state} onChange={setState} />
          </CardContent>
        </Card>

        {/* Results */}
        <div className="lg:col-span-3 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label="Baseline outcome"
              value={final ? formatCurrency(final.baseline, { compact: true }) : '—'}
              icon={TrendingUp}
              tone="signal"
            />
            <StatCard
              label="With shock scenario"
              value={final ? formatCurrency(final.scenario, { compact: true }) : '—'}
              icon={TrendingDown}
              tone="intel"
            />
            <StatCard
              label="Impact of shock"
              value={final ? formatCurrency(gap, { compact: true }) : '—'}
              delta={final ? `-${gapPercent.toFixed(1)}% vs. baseline` : undefined}
              deltaUp={false}
              icon={Wallet}
              tone="gold"
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Projected Portfolio Value</CardTitle>
              <CardDescription>
                Baseline (steady growth) vs. a {state.shockPercent}% drawdown in year {state.shockYear}
                {state.pauseMonths > 0 && ` with a ${state.pauseMonths}-month contribution pause`}
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={series} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 6" stroke="var(--color-border)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="var(--color-ink-faint)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(m) => `${Math.round(m / 12)}y`}
                  />
                  <YAxis
                    stroke="var(--color-ink-faint)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    width={52}
                    tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                  />
                  <ReferenceLine
                    x={state.shockYear * 12}
                    stroke="var(--color-alert)"
                    strokeDasharray="4 4"
                    label={{ value: 'Shock', fill: 'var(--color-alert)', fontSize: 10, position: 'top' }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--color-surface-raised)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 10,
                      fontSize: 12,
                    }}
                    labelFormatter={(m) => `Year ${(Number(m) / 12).toFixed(1)}`}
                    formatter={(v, name) => [
                      formatCurrency(Number(v)),
                      name === 'baseline' ? 'Baseline' : 'With shock',
                    ]}
                  />
                  <Legend
                    formatter={(value) => (value === 'baseline' ? 'Baseline' : 'With shock')}
                    wrapperStyle={{ fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="baseline"
                    stroke="var(--color-signal)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="scenario"
                    stroke="var(--color-alert)"
                    strokeWidth={2}
                    strokeDasharray="5 3"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
