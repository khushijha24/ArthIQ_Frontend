import { cn } from '@/lib/utils'

/**
 * ArthIQ's icon mark: a mountain-peak "A" merging into an ascending
 * growth arrow, with candlestick bars and circuit-node accents —
 * matching the brand's circular badge artwork.
 */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={cn('shrink-0', className)}
      role="img"
      aria-label="ArthIQ"
    >
      <defs>
        <linearGradient id="logoArrow" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-signal)" />
          <stop offset="100%" stopColor="var(--color-intel)" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="64" height="64" rx="16" fill="var(--color-canvas)" />

      {/* Mountain-peak A */}
      <path
        d="M20 46 L31 16 L42 46"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M24.5 34 L37.5 34" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />

      {/* Candlestick bars */}
      <rect x="33" y="30" width="2.6" height="10" rx="1" fill="var(--color-intel)" />
      <rect x="37.5" y="24" width="2.6" height="16" rx="1" fill="var(--color-signal)" />
      <rect x="42" y="27" width="2.6" height="13" rx="1" fill="var(--color-intel)" />

      {/* Ascending arrow */}
      <path
        d="M30 30 L44 17"
        stroke="url(#logoArrow)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M35 16 L45 16 L45 26" fill="none" stroke="url(#logoArrow)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Circuit nodes */}
      <path d="M45 30 L52 30 L52 36 L58 36" fill="none" stroke="var(--color-intel)" strokeWidth="1.3" opacity="0.85" />
      <circle cx="52" cy="30" r="1.6" fill="var(--color-intel)" />
      <circle cx="58" cy="36" r="1.6" fill="var(--color-intel)" />
    </svg>
  )
}
