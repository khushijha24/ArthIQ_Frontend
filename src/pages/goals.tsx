import { useMemo, useState } from 'react'
import { Target, Wallet, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { GoalFormDialog } from '@/components/goals/goal-form-dialog'
import { GoalCard } from '@/components/goals/goal-card'
import { GoalDetailDialog } from '@/components/goals/goal-detail-dialog'
import { StatCard } from '@/components/dashboard/stat-card'
import { formatCurrency } from '@/lib/utils'
import { MOCK_GOALS } from '@/constants/mock-data'
import type { Goal } from '@/types/finance'

export function GoalsPage() {
  // MOCK: replace with GET/POST /api/goals once the backend exists.
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS)
  const [activeGoal, setActiveGoal] = useState<Goal | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const totals = useMemo(() => {
    const targetSum = goals.reduce((s, g) => s + g.targetAmount, 0)
    const savedSum = goals.reduce((s, g) => s + g.currentAmount, 0)
    const sipSum = goals.reduce((s, g) => s + g.monthlyContribution, 0)
    return { targetSum, savedSum, sipSum }
  }, [goals])

  const openGoal = (goal: Goal) => {
    setActiveGoal(goal)
    setDetailOpen(true)
  }

  const deleteGoal = (id: string) => {
    const goal = goals.find((g) => g.id === id)
    setGoals((prev) => prev.filter((g) => g.id !== id))
    if (goal) toast(`"${goal.name}" removed`)
  }

  const addGoal = (goal: Goal) => {
    setGoals((prev) => [goal, ...prev])
    toast.success(`"${goal.name}" goal created`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-ink-muted max-w-lg">
          Every goal here gets its own monthly-contribution target, calculated from your target
          amount, timeline and assumed return.
        </p>
        <GoalFormDialog onCreate={addGoal} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Combined Target"
          value={formatCurrency(totals.targetSum, { compact: true })}
          icon={Target}
          tone="intel"
        />
        <StatCard
          label="Total Saved"
          value={formatCurrency(totals.savedSum, { compact: true })}
          icon={Wallet}
          tone="signal"
        />
        <StatCard
          label="Combined Monthly SIP"
          value={formatCurrency(totals.sipSum, { compact: true })}
          icon={TrendingUp}
          tone="gold"
        />
      </div>

      {goals.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-sm text-ink-muted">No goals yet — create your first one above.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {goals.map((g) => (
            <GoalCard key={g.id} goal={g} onOpen={() => openGoal(g)} onDelete={() => deleteGoal(g.id)} />
          ))}
        </div>
      )}

      <GoalDetailDialog goal={activeGoal} open={detailOpen} onOpenChange={setDetailOpen} />
    </div>
  )
}
