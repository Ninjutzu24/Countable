'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { courseUnits, type Course, type OutcomeMatch } from '@/lib/engine'
import styles from './Bridge.module.css'

const LEVEL_LABEL = { covered: 'Covered', partial: 'Partly covered', missing: 'Not covered' } as const

interface Line {
  i: number
  y1: number
  y2: number | null
  level: OutcomeMatch['level']
  score: number
}

/**
 * The outcome bridge: home learning outcomes on the left, the host course outcomes on the
 * right, and a line for every match, coloured by how well it covers the outcome.
 */
export function Bridge({
  home,
  hosts,
  outcomes,
  animate = true,
  compact = false,
}: {
  home: Course
  hosts: Course[]
  outcomes: OutcomeMatch[]
  animate?: boolean
  compact?: boolean
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const gutter = useRef<HTMLDivElement>(null)
  const left = useRef<(HTMLLIElement | null)[]>([])
  const right = useRef<Map<string, HTMLLIElement | null>>(new Map())
  const [lines, setLines] = useState<Line[]>([])
  const [height, setHeight] = useState(0)
  const [focus, setFocus] = useState<number | null>(null)

  const hostGroups = hosts.map((h) => ({ course: h, units: courseUnits(h) }))
  const used = new Set(outcomes.filter((o) => o.hostOutcome).map((o) => `${o.hostCourseId}::${o.hostOutcome}`))

  useLayoutEffect(() => {
    const el = wrap.current
    const g = gutter.current
    if (!el || !g) return
    const measure = () => {
      const top = g.getBoundingClientRect().top
      setHeight(g.getBoundingClientRect().height)
      setLines(
        outcomes.map((o, i) => {
          const a = left.current[i]?.getBoundingClientRect()
          const b = o.hostOutcome ? right.current.get(`${o.hostCourseId}::${o.hostOutcome}`)?.getBoundingClientRect() : undefined
          return {
            i,
            y1: a ? a.top + Math.min(a.height / 2, 14) - top : 0,
            y2: b ? b.top + Math.min(b.height / 2, 14) - top : null,
            level: o.level,
            score: o.score,
          }
        }),
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [outcomes, hosts])

  const color = (l: OutcomeMatch['level']) => (l === 'covered' ? 'var(--ok)' : l === 'partial' ? 'var(--warn)' : 'var(--bad)')

  return (
    <div ref={wrap} className={`${styles.bridge} ${compact ? styles.compact : ''}`}>
      <div className={styles.side}>
        <p className={styles.head}>
          <span className={styles.who}>At home</span>
          <span className={styles.title}>{home.title}</span>
          <span className="faint num"> {home.ects} ECTS</span>
        </p>
        <ol className={styles.list}>
          {outcomes.map((o, i) => (
            <li
              key={i}
              ref={(n) => {
                left.current[i] = n
              }}
              className={`${styles.item} ${styles[o.level]} ${focus === i ? styles.on : ''}`}
              tabIndex={0}
              onMouseEnter={() => setFocus(i)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(i)}
              onBlur={() => setFocus(null)}
              aria-label={`${LEVEL_LABEL[o.level]}: ${o.homeOutcome}`}
            >
              <span className={styles.text}>{o.homeOutcome}</span>
              <span className={styles.mobileMatch}>
                <b>{LEVEL_LABEL[o.level]}</b>
                {o.hostOutcome ? <> by “{o.hostOutcome}”</> : null}
              </span>
              {o.shared.length > 0 && <span className={styles.shared}>{o.shared.join(', ')}</span>}
            </li>
          ))}
        </ol>
      </div>

      <div ref={gutter} className={styles.gutter} aria-hidden="true">
        <svg width="100%" height={height} preserveAspectRatio="none" viewBox={`0 0 100 ${Math.max(height, 1)}`}>
          {lines.map((l) => {
            const on = focus === null || focus === l.i
            if (l.y2 === null) {
              return (
                <g key={l.i} opacity={on ? 1 : 0.18}>
                  <path d={`M0 ${l.y1} H30`} stroke={color(l.level)} strokeWidth={1.6} strokeDasharray="3 3" fill="none" vectorEffect="non-scaling-stroke" />
                  <circle cx={33} cy={l.y1} r={2.6} fill="none" stroke={color(l.level)} strokeWidth={1.4} vectorEffect="non-scaling-stroke" />
                </g>
              )
            }
            const w = 1.2 + Math.min(1, l.score) * 3.2
            return (
              <path
                key={l.i}
                d={`M0 ${l.y1} C50 ${l.y1}, 50 ${l.y2}, 100 ${l.y2}`}
                stroke={color(l.level)}
                strokeWidth={w}
                strokeDasharray={l.level === 'partial' ? '6 4' : undefined}
                fill="none"
                opacity={on ? 0.95 : 0.14}
                vectorEffect="non-scaling-stroke"
                className={animate ? (l.level === 'partial' ? styles.fade : styles.draw) : undefined}
                style={animate ? { animationDelay: `${l.i * 45}ms` } : undefined}
              />
            )
          })}
        </svg>
      </div>

      <div className={styles.side}>
        {hostGroups.map(({ course, units }) => (
          <div key={course.id} className={styles.group}>
            <p className={styles.head}>
              <span className={styles.who}>Abroad</span>
              <span className={styles.title}>{course.title}</span>
              <span className="faint num"> {course.ects} ECTS</span>
            </p>
            <ul className={styles.list}>
              {units.map((u, k) => {
                const key = `${course.id}::${u}`
                const hit = used.has(key)
                const lit = focus !== null && outcomes[focus]?.hostOutcome === u && outcomes[focus]?.hostCourseId === course.id
                return (
                  <li
                    key={k}
                    ref={(n) => {
                      right.current.set(key, n)
                    }}
                    className={`${styles.item} ${styles.host} ${hit ? styles.hit : styles.idle} ${lit ? styles.on : ''}`}
                  >
                    <span className={styles.text}>{u}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
