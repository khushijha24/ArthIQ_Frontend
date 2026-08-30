import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Sparkles, TrendingUp } from 'lucide-react'
import { Logo } from '@/components/shared/logo'

const POINTS = [
  { icon: TrendingUp, text: 'Track every savings, FD, MF, stock, bond, ETF and gold holding in one place' },
  { icon: Sparkles, text: 'Get explainable AI recommendations, not generic advice' },
  { icon: ShieldCheck, text: 'Bank-grade encryption on everything you connect' },
]

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode
  title: string
  subtitle: string
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-canvas">
      {/* Left: brand panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 border-r border-border relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, rgba(51,224,161,0.12), transparent 45%), radial-gradient(circle at 80% 80%, rgba(123,127,255,0.12), transparent 45%)',
          }}
        />
        <Link to="/" className="relative z-10">
          <Logo tagline />
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-3xl font-semibold text-ink tracking-tight leading-tight">
            Financial clarity, without the jargon.
          </h2>
          <div className="mt-8 space-y-5">
            {POINTS.map((p) => (
              <div key={p.text} className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-signal-soft text-signal">
                  <p.icon size={15} />
                </div>
                <p className="text-sm text-ink-muted leading-relaxed pt-1.5">{p.text}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-ink-faint">© 2026 ArthIQ</p>
      </div>

      {/* Right: form panel */}
      <div className="flex flex-col justify-center px-6 sm:px-16 py-16">
        <div className="w-full max-w-sm mx-auto">
          <div className="lg:hidden mb-10">
            <Logo />
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
