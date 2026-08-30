import { cn } from '@/lib/utils'

interface SignalRingProps {
  /** 0 - 100 */
  value: number
  size?: number
  strokeWidth?: number
  label?: string
  sublabel?: string
  tone?: 'signal' | 'intel' | 'gold' | 'alert'
  className?: string
}

const toneColorVar: Record<NonNullable<SignalRingProps['tone']>, string> = {
  signal: 'var(--color-signal)',
  intel: 'var(--color-intel)',
  gold: 'var(--color-gold)',
  alert: 'var(--color-alert)',
}

/**
 * ArthIQ's signature gauge — used for Portfolio Health Score, Risk Score,
 * and Goal Progress. A single ring reads instantly as "how am I doing"
 * the way a speedometer or a heart-rate ring does.
 */
export function SignalRing({
  value,
  size = 128,
  strokeWidth = 10,
  label,
  sublabel,
  tone = 'signal',
  className,
}: SignalRingProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference
  const color = toneColorVar[tone]

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)',
            filter: `drop-shadow(0 0 6px ${color}66)`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-2xl font-semibold text-ink leading-none">
          {Math.round(clamped)}
        </span>
        {label && (
          <span className="mt-1 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
            {label}
          </span>
        )}
      </div>
      {sublabel && (
        <span className="absolute -bottom-6 text-xs text-ink-muted whitespace-nowrap">
          {sublabel}
        </span>
      )}
    </div>
  )
}
