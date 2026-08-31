import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Seamless infinite horizontal marquee. Content is duplicated once and the
 * whole track animates from 0 to -50%, so the loop point is invisible.
 * Pauses on hover so the numbers can actually be read.
 */
export function Marquee({
  children,
  durationSeconds = 28,
  className,
}: {
  children: ReactNode
  durationSeconds?: number
  className?: string
}) {
  return (
    <div className={cn('group relative overflow-hidden', className)}>
      <div
        className="flex w-max items-center gap-10 group-hover:[animation-play-state:paused]"
        style={{
          animation: `arthiq-marquee ${durationSeconds}s linear infinite`,
        }}
      >
        <div className="flex items-center gap-10 shrink-0">{children}</div>
        <div className="flex items-center gap-10 shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
