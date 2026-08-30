import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium font-mono tracking-tight',
  {
    variants: {
      variant: {
        neutral: 'bg-surface-raised border-border text-ink-muted',
        signal: 'bg-signal-soft border-signal-dim text-signal',
        intel: 'bg-intel-soft border-intel-dim text-intel',
        alert: 'bg-alert-soft border-alert/30 text-alert',
        gold: 'bg-gold-soft border-gold/30 text-gold',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
