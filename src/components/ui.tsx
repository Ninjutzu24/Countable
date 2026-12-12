'use client'

import type { Risk } from '@/lib/engine'

const RISK_TEXT: Record<Risk, string> = {
  low: 'Likely recognised',
  medium: 'Needs a closer look',
  high: 'At risk',
}

export function Stamp({ risk }: { risk: Risk | 'none' }) {
  return <span className={`stamp stamp-${risk === 'none' ? 'none' : risk}`}>{risk === 'none' ? 'No match' : RISK_TEXT[risk]}</span>
}

export function riskText(risk: Risk) {
  return RISK_TEXT[risk]
}

/** Coverage as a row of outcome ticks: one per learning outcome, coloured by level. */
export function Ticks({ covered, partial, missing }: { covered: number; partial: number; missing: number }) {
  const cells = [
    ...Array.from({ length: covered }, () => 'var(--ok)'),
    ...Array.from({ length: partial }, () => 'var(--warn)'),
    ...Array.from({ length: missing }, () => 'var(--bad)'),
  ]
  const total = cells.length
  return (
    <span
      role="img"
      aria-label={`${covered} of ${total} outcomes covered${partial ? `, ${partial} partly` : ''}`}
      style={{ display: 'inline-flex', gap: 3, verticalAlign: 'middle' }}
    >
      {cells.map((c, i) => (
        <span
          key={i}
          style={{
            width: 7,
            height: 16,
            borderRadius: 1.5,
            background: i < covered ? c : 'transparent',
            border: `1.5px solid ${c}`,
            backgroundImage: i >= covered && i < covered + partial ? `linear-gradient(to top, ${c} 50%, transparent 50%)` : undefined,
          }}
        />
      ))}
    </span>
  )
}

export function Spinner({ label }: { label?: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }} role="status">
      <span className="spinner" aria-hidden="true" />
      {label && <span className="small muted">{label}</span>}
    </span>
  )
}
