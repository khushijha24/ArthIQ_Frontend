import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-lg)] bg-surface-raised text-ink-faint mb-6">
        <Compass size={26} />
      </div>
      <p className="font-mono text-signal text-sm mb-2">404</p>
      <h1 className="font-display text-2xl font-semibold text-ink">This page doesn't exist</h1>
      <p className="mt-2 text-sm text-ink-muted max-w-sm">
        The page you're looking for may have moved. Check the URL or head back to your dashboard.
      </p>
      <Link to="/" className="mt-8">
        <Button>Back to home</Button>
      </Link>
    </div>
  )
}
