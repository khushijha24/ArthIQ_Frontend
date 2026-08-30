import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { requiredMonthlySip, monthsBetween } from '@/lib/finance-calc'
import { formatCurrency } from '@/lib/utils'
import type { Goal } from '@/types/finance'

const goalSchema = z.object({
  name: z.string().min(2, 'Name your goal'),
  targetAmount: z.coerce.number().positive('Enter a target amount'),
  currentAmount: z.coerce.number().min(0, 'Cannot be negative'),
  targetDate: z.string().min(1, 'Pick a target date'),
  expectedReturnPercent: z.coerce.number().min(0).max(30),
  priority: z.enum(['low', 'medium', 'high']),
})

type GoalFormInput = z.input<typeof goalSchema>
type GoalFormValues = z.output<typeof goalSchema>

const TODAY_ISO = new Date().toISOString().slice(0, 10)

export function GoalFormDialog({ onCreate }: { onCreate: (goal: Goal) => void }) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<GoalFormInput, unknown, GoalFormValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: '',
      targetAmount: 1000000,
      currentAmount: 0,
      targetDate: '',
      expectedReturnPercent: 11,
      priority: 'medium',
    },
  })

  const values = watch()
  const targetAmountNum = Number(values.targetAmount) || 0
  const currentAmountNum = Number(values.currentAmount) || 0
  const expectedReturnNum = Number(values.expectedReturnPercent) || 0
  const months = values.targetDate ? monthsBetween(TODAY_ISO, values.targetDate) : 0
  const previewSip =
    targetAmountNum > 0 && months > 0
      ? requiredMonthlySip({
          targetAmount: targetAmountNum,
          presentValue: currentAmountNum,
          annualRatePercent: expectedReturnNum,
          months,
        })
      : null

  const onSubmit = (data: GoalFormValues) => {
    const monthlyContribution = previewSip ?? 0
    onCreate({
      id: `g-${Date.now()}`,
      name: data.name,
      targetAmount: data.targetAmount,
      currentAmount: data.currentAmount,
      targetDate: data.targetDate,
      monthlyContribution,
      priority: data.priority,
      expectedReturnPercent: data.expectedReturnPercent,
    })
    reset()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Plus size={15} /> New Goal
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a financial goal</DialogTitle>
          <DialogDescription>
            ArthIQ calculates the monthly contribution needed as you fill this in.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="goal-name">Goal name</Label>
            <Input id="goal-name" placeholder="e.g. Retirement Corpus" {...register('name')} />
            {errors.name && <p className="text-xs text-alert">{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="target-amount">Target amount (₹)</Label>
              <Input id="target-amount" type="number" min={0} {...register('targetAmount')} />
              {errors.targetAmount && (
                <p className="text-xs text-alert">{errors.targetAmount.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="current-amount">Already saved (₹)</Label>
              <Input id="current-amount" type="number" min={0} {...register('currentAmount')} />
              {errors.currentAmount && (
                <p className="text-xs text-alert">{errors.currentAmount.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="target-date">Target date</Label>
              <Input id="target-date" type="date" min={TODAY_ISO} {...register('targetDate')} />
              {errors.targetDate && <p className="text-xs text-alert">{errors.targetDate.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="expected-return">Assumed return (% p.a.)</Label>
              <Input
                id="expected-return"
                type="number"
                step="0.5"
                min={0}
                max={30}
                {...register('expectedReturnPercent')}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Priority</Label>
            <Controller
              control={control}
              name="priority"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="rounded-[var(--radius-md)] border border-signal-dim/40 bg-signal-soft p-4">
            <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint">
              Required monthly contribution
            </p>
            <p className="mt-1 font-display text-2xl font-semibold text-signal">
              {previewSip !== null ? formatCurrency(Math.round(previewSip)) : '—'}
            </p>
            <p className="mt-1 text-[11px] text-ink-muted">
              {months > 0
                ? `Over ${months} months, assuming ${expectedReturnNum || 0}% annual returns`
                : 'Pick a target date to see the required monthly contribution'}
            </p>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Create goal
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
