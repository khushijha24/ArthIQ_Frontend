import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] text-sm font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-signal text-canvas hover:brightness-110 active:brightness-95 shadow-[var(--shadow-glow-signal)]',
        secondary:
          'bg-surface-raised text-ink border border-border hover:bg-surface-overlay',
        intel:
          'bg-intel text-white hover:brightness-110 shadow-[var(--shadow-glow-intel)]',
        outline:
          'border border-border bg-transparent text-ink hover:bg-surface-raised',
        ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-surface-raised',
        destructive: 'bg-alert text-white hover:brightness-110',
        link: 'text-signal underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
