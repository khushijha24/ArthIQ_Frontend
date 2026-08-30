import { cn } from '@/lib/utils'
import { LogoMark } from './logo-mark'

export function Logo({ className, tagline = false }: { className?: string; tagline?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <LogoMark size={32} />
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          ARTH<span className="text-gradient-brand">IQ</span>
        </span>
        {tagline && (
          <span className="mt-0.5 text-[9px] font-mono uppercase tracking-widest text-ink-faint">
            Smart Finance. Better Future.
          </span>
        )}
      </div>
    </div>
  )
}
