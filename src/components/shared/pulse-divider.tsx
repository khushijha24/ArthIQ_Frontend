import { cn } from '@/lib/utils'

/**
 * A thin animated "market pulse" line — ArthIQ's recurring signature motif.
 * Used as a section divider to reinforce the idea of a live financial signal.
 */
export function PulseDivider({ className }: { className?: string }) {
  return (
    <div className={cn('relative h-px w-full overflow-hidden bg-border-soft', className)}>
      <svg
        viewBox="0 0 400 20"
        preserveAspectRatio="none"
        className="absolute -top-2.5 h-5 w-full opacity-70"
      >
        <polyline
          points="0,10 60,10 75,3 90,17 105,10 400,10"
          fill="none"
          stroke="var(--color-signal)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
