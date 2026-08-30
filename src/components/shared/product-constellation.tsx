const NODES = [
  { label: 'Savings', angle: -100, r: 170 },
  { label: 'FD / RD', angle: -50, r: 170 },
  { label: 'Mutual Funds', angle: -8, r: 185 },
  { label: 'Stocks', angle: 35, r: 170 },
  { label: 'Bonds', angle: 85, r: 175 },
  { label: 'ETFs', angle: 135, r: 170 },
  { label: 'Gold', angle: 185, r: 175 },
  { label: 'Goals', angle: 230, r: 175 },
]

const CENTER = { x: 300, y: 300 }

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: CENTER.x + radius * Math.cos(rad), y: CENTER.y + radius * Math.sin(rad) }
}

/**
 * ArthIQ's hero signature: every product category is a node with a live
 * line running into the central AI core — visualizing "one ecosystem,
 * one intelligence layer" instead of a generic stat-card hero.
 */
export function ProductConstellation() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="w-full h-full"
      role="img"
      aria-label="Diagram of financial products connecting into the ArthIQ AI engine"
    >
      <defs>
        <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-signal)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-intel)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--color-signal)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* orbit ring */}
      <circle cx={CENTER.x} cy={CENTER.y} r="175" fill="none" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="2 6" />

      {/* core glow */}
      <circle cx={CENTER.x} cy={CENTER.y} r="120" fill="url(#core-glow)" />

      {/* connecting lines */}
      {NODES.map((n, i) => {
        const p = polar(n.angle, n.r)
        return (
          <line
            key={n.label}
            x1={CENTER.x}
            y1={CENTER.y}
            x2={p.x}
            y2={p.y}
            stroke="url(#line-grad)"
            strokeWidth="1.25"
            strokeDasharray="4 5"
            opacity="0.55"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-18"
              dur={`${2.4 + (i % 3) * 0.4}s`}
              repeatCount="indefinite"
            />
          </line>
        )
      })}

      {/* nodes */}
      {NODES.map((n) => {
        const p = polar(n.angle, n.r)
        return (
          <g key={n.label}>
            <circle cx={p.x} cy={p.y} r="5" fill="var(--color-canvas)" stroke="var(--color-signal)" strokeWidth="1.5" />
            <text
              x={p.x}
              y={p.y + (n.angle > -90 && n.angle < 90 ? -14 : 22)}
              textAnchor="middle"
              className="font-mono"
              fontSize="11"
              fill="var(--color-ink-muted)"
            >
              {n.label}
            </text>
          </g>
        )
      })}

      {/* core node */}
      <circle cx={CENTER.x} cy={CENTER.y} r="46" fill="var(--color-surface)" stroke="var(--color-signal)" strokeWidth="1.5" />
      <circle cx={CENTER.x} cy={CENTER.y} r="46" fill="none" stroke="var(--color-signal)" strokeWidth="1.5" opacity="0.5">
        <animate attributeName="r" values="46;56;46" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x={CENTER.x} y={CENTER.y - 4} textAnchor="middle" className="font-display" fontSize="14" fontWeight="600" fill="var(--color-ink)">
        ArthIQ
      </text>
      <text x={CENTER.x} y={CENTER.y + 14} textAnchor="middle" className="font-mono" fontSize="9" letterSpacing="0.5" fill="var(--color-signal)">
        AI ENGINE
      </text>
    </svg>
  )
}
