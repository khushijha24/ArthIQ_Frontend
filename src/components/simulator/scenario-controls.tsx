import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { formatCurrency } from '@/lib/utils'

export interface ScenarioState {
  presentValue: number
  monthlyContribution: number
  annualReturnPercent: number
  years: number
  shockPercent: number
  shockYear: number
  pauseMonths: number
}

export function ScenarioControls({
  state,
  onChange,
}: {
  state: ScenarioState
  onChange: (next: ScenarioState) => void
}) {
  const set = <K extends keyof ScenarioState>(key: K, value: ScenarioState[K]) =>
    onChange({ ...state, [key]: value })

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="sim-present">Starting value (₹)</Label>
          <Input
            id="sim-present"
            type="number"
            value={state.presentValue}
            onChange={(e) => set('presentValue', Number(e.target.value) || 0)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sim-sip">Monthly SIP (₹)</Label>
          <Input
            id="sim-sip"
            type="number"
            value={state.monthlyContribution}
            onChange={(e) => set('monthlyContribution', Number(e.target.value) || 0)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Expected annual return</Label>
          <span className="text-xs font-mono text-signal">{state.annualReturnPercent}%</span>
        </div>
        <Slider
          value={[state.annualReturnPercent]}
          onValueChange={([v]) => set('annualReturnPercent', v)}
          min={0}
          max={20}
          step={0.5}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Time horizon</Label>
          <span className="text-xs font-mono text-ink">{state.years} years</span>
        </div>
        <Slider
          value={[state.years]}
          onValueChange={([v]) => set('years', v)}
          min={1}
          max={30}
          step={1}
        />
      </div>

      <div className="pt-4 border-t border-border-soft space-y-2">
        <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
          Shock scenario
        </p>
        <div className="flex items-center justify-between">
          <Label>Market drawdown</Label>
          <span className="text-xs font-mono text-alert">-{state.shockPercent}%</span>
        </div>
        <Slider
          value={[state.shockPercent]}
          onValueChange={([v]) => set('shockPercent', v)}
          min={0}
          max={60}
          step={5}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Drawdown occurs in year</Label>
          <span className="text-xs font-mono text-ink">Year {state.shockYear}</span>
        </div>
        <Slider
          value={[state.shockYear]}
          onValueChange={([v]) => set('shockYear', v)}
          min={1}
          max={state.years}
          step={1}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Contribution pause after shock</Label>
          <span className="text-xs font-mono text-ink">{state.pauseMonths} months</span>
        </div>
        <Slider
          value={[state.pauseMonths]}
          onValueChange={([v]) => set('pauseMonths', v)}
          min={0}
          max={12}
          step={1}
        />
      </div>

      <div className="rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-3">
        <p className="text-[10px] font-mono uppercase text-ink-faint">Total contributed</p>
        <p className="mt-1 text-sm font-mono text-ink">
          {formatCurrency(
            state.presentValue + state.monthlyContribution * state.years * 12,
            { compact: true }
          )}
        </p>
      </div>
    </div>
  )
}
