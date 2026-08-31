import { Link } from 'react-router-dom'
import {
  ArrowRight,
  GitCompareArrows,
  Target,
  PieChart,
  Waypoints,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Logo } from '@/components/shared/logo'
import { PulseDivider } from '@/components/shared/pulse-divider'
import { Marquee } from '@/components/shared/marquee'
import { ProductConstellation } from '@/components/shared/product-constellation'

const CAPABILITIES = [
  {
    icon: GitCompareArrows,
    title: 'Compare, side by side',
    body: 'Savings, FDs, RDs, mutual funds, stocks, bonds, ETFs and gold — laid out on the same axes so you can actually compare them.',
  },
  {
    icon: Target,
    title: 'Plan named goals',
    body: 'Retirement, a home, your child\u2019s education. Set a target and ArthIQ tells you the monthly contribution and mix required to reach it.',
  },
  {
    icon: PieChart,
    title: 'Analyze your portfolio',
    body: 'A live health score, allocation breakdown and concentration checks — not just a static list of holdings.',
  },
  {
    icon: Waypoints,
    title: 'Simulate the future',
    body: 'Run "what-if" scenarios — a market drawdown, a rate change, a delayed SIP — before they happen to your real money.',
  },
]

const TICKER = [
  { label: 'NIFTY 50', value: '24,812', delta: '+0.64%', up: true },
  { label: 'SENSEX', value: '81,224', delta: '+0.58%', up: true },
  { label: 'GOLD / 10G', value: '\u20b972,140', delta: '+0.21%', up: true },
  { label: '10Y G-SEC', value: '7.02%', delta: '-0.03%', up: false },
  { label: 'USD/INR', value: '83.41', delta: '+0.09%', up: true },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-border bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-ink-muted">
            <a href="#capabilities" className="hover:text-ink transition-colors">Capabilities</a>
            <a href="#engine" className="hover:text-ink transition-colors">AI Engine</a>
            <a href="#get-started" className="hover:text-ink transition-colors">Get Started</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary" size="sm">
                Get started <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Ticker strip */}
      <div className="border-b border-border-soft bg-surface/40">
        <Marquee durationSeconds={26} className="max-w-full py-2">
          {TICKER.map((t) => (
            <div key={t.label} className="flex items-center gap-2 shrink-0 px-4 text-xs font-mono">
              <span className="text-ink-faint">{t.label}</span>
              <span className="text-ink">{t.value}</span>
              <span className={t.up ? 'text-signal' : 'text-alert'}>{t.delta}</span>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Badge variant="intel" className="mb-6">
            <Sparkles size={12} /> Explainable AI, not a black box
          </Badge>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-ink leading-[1.05]">
            Every rupee.
            <br />
            One <span className="text-gradient-signal">intelligent</span> view.
          </h1>
          <p className="mt-6 text-lg text-ink-muted max-w-lg leading-relaxed">
            ArthIQ brings your savings, deposits, mutual funds, stocks, bonds, ETFs
            and gold into a single ecosystem — then explains, in plain language, what
            to do next.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/signup">
              <Button size="lg">
                Start for free <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/app">
              <Button variant="secondary" size="lg">
                View live dashboard
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-6 text-xs text-ink-faint">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-signal" /> Bank-grade encryption
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-signal" /> No hidden commissions
            </div>
          </div>
        </div>

        <div className="relative aspect-square w-full max-w-xl mx-auto">
          <ProductConstellation />
        </div>
      </section>

      <PulseDivider />

      {/* Capabilities */}
      <section id="capabilities" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-xl mb-14">
          <span className="font-mono text-xs uppercase tracking-widest text-signal">What you can do</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Four tools. One financial picture.
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {CAPABILITIES.map((c) => (
            <Card key={c.title} className="hover:border-signal-dim transition-colors">
              <CardContent className="pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-signal-soft text-signal mb-4">
                  <c.icon size={18} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">{c.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{c.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <PulseDivider />

      {/* AI Engine */}
      <section id="engine" className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <Card className="p-1">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-intel">
                <Sparkles size={13} /> AI INSIGHT — 87% CONFIDENCE
              </div>
              <p className="text-ink leading-relaxed">
                "Your equity allocation is 8% below the target band for a moderate
                risk profile with a 12-year horizon. Increasing SIP contributions to
                diversified equity funds by \u20b93,000/month closes this gap in ~6 months."
              </p>
              <div className="flex gap-2 pt-2">
                <Badge variant="signal">Allocation</Badge>
                <Badge variant="neutral">Moderate risk</Badge>
                <Badge variant="neutral">12yr horizon</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="order-1 lg:order-2">
          <span className="font-mono text-xs uppercase tracking-widest text-intel">Explainable by design</span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Insights that show their work.
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed max-w-md">
            Every recommendation is generated from your actual risk profile, goals
            and investment horizon — and comes with a plain-language reason and a
            confidence score, never a black-box verdict.
          </p>
        </div>
      </section>

      <PulseDivider />

      {/* CTA */}
      <section id="get-started" className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
          Bring your financial life into one view.
        </h2>
        <p className="mt-4 text-ink-muted">It takes about three minutes to set up your profile.</p>
        <Link to="/signup" className="inline-block mt-8">
          <Button size="lg">
            Create your free account <ArrowRight size={16} />
          </Button>
        </Link>
      </section>

      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo tagline />
          <p className="text-xs text-ink-faint">© 2026 ArthIQ. Built for informed financial decisions.</p>
        </div>
      </footer>
    </div>
  )
}
