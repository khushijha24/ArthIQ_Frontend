import type { LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface ComingSoonProps {
  icon: LucideIcon
  title: string
  description: string
  plannedItems: string[]
}

/**
 * Styled placeholder for sections whose UI shell exists but whose data
 * still needs a backend/ML endpoint wired in. Keeps the app fully
 * navigable during the build-out instead of showing blank routes.
 */
export function ComingSoon({ icon: Icon, title, description, plannedItems }: ComingSoonProps) {
  return (
    <div className="flex items-center justify-center py-16">
      <Card className="max-w-lg w-full text-center">
        <CardContent className="pt-10 pb-8 flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-lg)] bg-intel-soft text-intel mb-5">
            <Icon size={24} />
          </div>
          <Badge variant="intel" className="mb-4">In development</Badge>
          <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
          <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-sm">{description}</p>

          <div className="mt-7 w-full text-left rounded-[var(--radius-md)] border border-border-soft bg-surface-raised p-4">
            <p className="text-[10px] font-mono uppercase tracking-wider text-ink-faint mb-2">
              Planned for this screen
            </p>
            <ul className="space-y-1.5">
              {plannedItems.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-ink-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-intel" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
