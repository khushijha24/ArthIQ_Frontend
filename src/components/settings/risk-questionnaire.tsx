import { useMemo, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SignalRing } from '@/components/shared/signal-ring'
import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types/finance'

interface Question {
  id: string
  prompt: string
  options: { label: string; score: number }[]
}

const QUESTIONS: Question[] = [
  {
    id: 'horizon',
    prompt: 'When do you expect to need most of this money?',
    options: [
      { label: 'Within 1 year', score: 4 },
      { label: '1–3 years', score: 8 },
      { label: '3–7 years', score: 14 },
      { label: '7+ years', score: 20 },
    ],
  },
  {
    id: 'reaction',
    prompt: 'Your portfolio drops 20% in a month. What do you do?',
    options: [
      { label: 'Sell everything', score: 4 },
      { label: 'Sell some', score: 8 },
      { label: 'Hold and wait', score: 14 },
      { label: 'Buy more', score: 20 },
    ],
  },
  {
    id: 'goal',
    prompt: 'What matters most for this money?',
    options: [
      { label: 'Protecting what I have', score: 4 },
      { label: 'Steady, predictable income', score: 8 },
      { label: 'Balanced growth', score: 14 },
      { label: 'Maximum long-term growth', score: 20 },
    ],
  },
  {
    id: 'experience',
    prompt: 'How would you describe your investing experience?',
    options: [
      { label: 'New to investing', score: 4 },
      { label: 'Some experience', score: 8 },
      { label: 'Moderately experienced', score: 14 },
      { label: 'Very experienced', score: 20 },
    ],
  },
  {
    id: 'income',
    prompt: 'How stable is your income right now?',
    options: [
      { label: 'Unstable / variable', score: 4 },
      { label: 'Somewhat stable', score: 8 },
      { label: 'Stable', score: 14 },
      { label: 'Very stable, with surplus', score: 20 },
    ],
  },
]

function levelFor(score: number): RiskLevel {
  if (score <= 40) return 'low'
  if (score <= 70) return 'moderate'
  return 'high'
}

export function RiskQuestionnaire({
  initialAnswers,
  onScoreChange,
}: {
  initialAnswers?: Record<string, number>
  onScoreChange?: (score: number, level: RiskLevel) => void
}) {
  const [answers, setAnswers] = useState<Record<string, number>>(initialAnswers ?? {})

  const score = useMemo(() => {
    const values = QUESTIONS.map((q) => answers[q.id] ?? 0)
    return values.reduce((s, v) => s + v, 0)
  }, [answers])

  const level = levelFor(score)
  const answeredAll = QUESTIONS.every((q) => answers[q.id] !== undefined)

  const select = (qid: string, score: number) => {
    const next = { ...answers, [qid]: score }
    setAnswers(next)
    onScoreChange?.(
      QUESTIONS.reduce((s, q) => s + (next[q.id] ?? 0), 0),
      levelFor(QUESTIONS.reduce((s, q) => s + (next[q.id] ?? 0), 0))
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        {QUESTIONS.map((q) => (
          <Card key={q.id}>
            <CardContent className="pt-5">
              <p className="text-sm font-medium text-ink mb-3">{q.prompt}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {q.options.map((opt) => {
                  const active = answers[q.id] === opt.score
                  return (
                    <button
                      key={opt.label}
                      onClick={() => select(q.id, opt.score)}
                      className={cn(
                        'rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-medium text-left transition-colors',
                        active
                          ? 'border-signal-dim bg-signal-soft text-signal'
                          : 'border-border text-ink-muted hover:text-ink hover:bg-surface-raised'
                      )}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="lg:sticky lg:top-20 h-fit">
        <CardContent className="pt-6 flex flex-col items-center text-center">
          <SignalRing
            value={(score / 100) * 100}
            label="Risk score"
            tone={level === 'high' ? 'alert' : level === 'moderate' ? 'gold' : 'signal'}
            size={132}
          />
          <Badge variant={level === 'high' ? 'alert' : level === 'moderate' ? 'gold' : 'signal'} className="mt-6 capitalize">
            {level} risk profile
          </Badge>
          <p className="mt-3 text-xs text-ink-muted leading-relaxed">
            {answeredAll
              ? 'This score drives the target allocation bands used across your dashboard and AI insights.'
              : `Answer all ${QUESTIONS.length} questions for an accurate score.`}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
