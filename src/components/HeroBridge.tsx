'use client'

import { useMemo } from 'react'
import { scoreMapping } from '@/lib/engine'
import { SAMPLE_COURSES } from '@/lib/sample'
import { Bridge } from './Bridge'
import { Stamp, Ticks } from './ui'

/** The landing page's live example: the engine runs in the browser on the sample syllabi. */
export function HeroBridge() {
  const m = useMemo(() => scoreMapping(SAMPLE_COURSES, 'h-fla', ['x-lpc'])!, [])
  const home = SAMPLE_COURSES.find((c) => c.id === 'h-fla')!
  const host = SAMPLE_COURSES.find((c) => c.id === 'x-lpc')!
  return (
    <figure style={{ margin: 0 }}>
      <div className="sheet" style={{ padding: 'clamp(0.9rem, 2vw, 1.4rem)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <Ticks covered={m.covered} partial={m.partial} missing={m.missing} />
          <Stamp risk={m.risk} />
        </div>
        <Bridge home={home} hosts={[host]} outcomes={m.outcomes} compact />
      </div>
      <figcaption className="xs faint" style={{ marginTop: '0.6rem' }}>
        Computed live in your browser from two sample syllabi, one English and one Italian. Hover an outcome to follow its line.
      </figcaption>
    </figure>
  )
}
