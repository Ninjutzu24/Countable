'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { fmt, scoreMapping, type Course, type Mapping, type PlanResult, type Unmatched } from '@/lib/engine'
import type { PlanDoc, Review, Justification } from '@/lib/store'
import { callAi } from '@/lib/aiClient'
import { backendConfigured } from '@/lib/backend'
import { Bridge } from '../Bridge'
import { Spinner, Stamp, Ticks } from '../ui'
import styles from './workspace.module.css'

interface Props {
  plan: PlanDoc
  setPlan: (u: (p: PlanDoc) => PlanDoc) => void
  result: PlanResult
  reviews: Review[]
  signedIn: boolean
  goToCourses: () => void
}

export function latestDecision(reviews: Review[], key: string): Review | undefined {
  return [...reviews].reverse().find((r) => r.mapping_key === key && r.decision !== 'comment')
}

export function MatchesTab({ plan, setPlan, result, reviews, signedIn, goToCourses }: Props) {
  const byId = useMemo(() => new Map(plan.courses.map((c) => [c.id, c])), [plan.courses])
  const [open, setOpen] = useState<string | null>(result.mappings.find((m) => m.risk !== 'low')?.homeCourseId ?? result.mappings[0]?.homeCourseId ?? null)

  const home = plan.courses.filter((c) => c.side === 'home')
  const host = plan.courses.filter((c) => c.side === 'host')
  if (!home.length || !host.length) {
    return (
      <div className={styles.empty} style={{ display: 'grid', gap: '0.75rem', maxWidth: 640 }}>
        <p>Matches appear once the plan has at least one home course and one host course.</p>
        <div>
          <button className="btn btn-primary" onClick={goToCourses}>
            Add courses
          </button>
        </div>
      </div>
    )
  }

  const order = new Map(home.map((c, i) => [c.id, i]))
  const mappings = [...result.mappings].sort((a, b) => (order.get(a.homeCourseId) ?? 0) - (order.get(b.homeCourseId) ?? 0))
  const likely = result.homeEctsLikely
  const total = result.homeEctsTotal

  function setSetting(key: 'maxHostEcts' | 'ectsTolerance', value: number) {
    if (!Number.isFinite(value)) return
    setPlan((p) => ({ ...p, settings: { ...p.settings, [key]: value } }))
  }

  function pin(homeCourseId: string, hostCourseIds: string[]) {
    setPlan((p) => ({ ...p, pins: [...p.pins.filter((x) => x.homeCourseId !== homeCourseId && !x.hostCourseIds.some((id) => hostCourseIds.includes(id))), { homeCourseId, hostCourseIds }] }))
    setOpen(homeCourseId)
  }

  function unpin(homeCourseId: string) {
    setPlan((p) => ({ ...p, pins: p.pins.filter((x) => x.homeCourseId !== homeCourseId) }))
  }

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className={styles.summary}>
        <p className={styles.headline}>
          <strong className="num">
            {fmt(likely)} of {fmt(total)} home ECTS
          </strong>{' '}
          look recognisable with {fmt(result.hostEctsSelected)} ECTS abroad.
          {result.unmatched.length > 0 && (
            <>
              {' '}
              {result.unmatched.length} {result.unmatched.length === 1 ? 'course has' : 'courses have'} no match yet.
            </>
          )}
        </p>
        <div className={`${styles.settings} no-print`}>
          <label>
            ECTS limit abroad
            <input type="number" min={1} max={90} step={1} value={plan.settings.maxHostEcts} onChange={(e) => setSetting('maxHostEcts', Number(e.target.value))} />
          </label>
          <label>
            Minimum credit share
            <select value={plan.settings.ectsTolerance} onChange={(e) => setSetting('ectsTolerance', Number(e.target.value))}>
              {[1, 0.9, 0.8, 0.75, 0.66, 0.5].map((v) => (
                <option key={v} value={v}>
                  {Math.round(v * 100)}%
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {result.warnings.map((w) => (
        <p key={w} className="notice notice-warn">
          {w}
        </p>
      ))}

      <div>
        {mappings.map((m) => (
          <MappingCard
            key={m.key}
            m={m}
            byId={byId}
            open={open === m.homeCourseId}
            onToggle={() => setOpen(open === m.homeCourseId ? null : m.homeCourseId)}
            plan={plan}
            setPlan={setPlan}
            review={latestDecision(reviews, m.key)}
            comments={reviews.filter((r) => r.mapping_key === m.key && r.note)}
            signedIn={signedIn}
            onPin={(ids) => pin(m.homeCourseId, ids)}
            onUnpin={() => unpin(m.homeCourseId)}
          />
        ))}
      </div>

      {result.unmatched.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>No match yet</h2>
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            {result.unmatched.map((u) => (
              <UnmatchedCard key={u.homeCourseId} u={u} byId={byId} plan={plan} setSetting={setSetting} onPin={(ids) => pin(u.homeCourseId, ids)} result={result} />
            ))}
          </div>
        </section>
      )}

      {result.unusedHost.length > 0 && (
        <section>
          <h2 className={styles.sectionTitle}>Host courses left over</h2>
          <p className="small muted" style={{ marginBottom: '0.6rem', maxWidth: '70ch' }}>
            Not needed for any home course. Take some as electives if you need more ECTS abroad, and ask your coordinator how
            they would appear on your transcript.
          </p>
          <ul className="small" style={{ margin: 0, paddingLeft: '1.1rem', columns: '2 260px' }}>
            {result.unusedHost.map((id) => (
              <li key={id}>
                {byId.get(id)?.title} <span className="faint num">{byId.get(id)?.ects} ECTS</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function MappingCard({
  m,
  byId,
  open,
  onToggle,
  plan,
  setPlan,
  review,
  comments,
  signedIn,
  onPin,
  onUnpin,
}: {
  m: Mapping
  byId: Map<string, Course>
  open: boolean
  onToggle: () => void
  plan: PlanDoc
  setPlan: Props['setPlan']
  review?: Review
  comments: Review[]
  signedIn: boolean
  onPin: (ids: string[]) => void
  onUnpin: () => void
}) {
  const home = byId.get(m.homeCourseId)!
  const hosts = m.hostCourseIds.map((id) => byId.get(id)!).filter(Boolean)
  const [choosing, setChoosing] = useState(false)
  const note = plan.notes[m.key]

  return (
    <article className={styles.mapping}>
      <button className={styles.mapRow} onClick={onToggle} aria-expanded={open}>
        <span className={styles.mapSide}>
          <span className="xs faint">At home</span>
          <b>{home.title}</b>
          <span className="xs faint num">{home.ects} ECTS</span>
        </span>
        <span className={styles.arrow} aria-hidden="true">
          ⟵
        </span>
        <span className={styles.mapSide}>
          <span className="xs faint">Abroad{m.pinned ? ', chosen by you' : ''}</span>
          <b>{hosts.map((h) => h.title).join(' + ')}</b>
          <span className="xs faint num">{fmt(m.ectsHost)} ECTS</span>
        </span>
        <span className={styles.verdict}>
          {review && <span className={styles.chip}>{review.decision === 'approved' ? 'Coordinator approved' : 'Changes requested'}</span>}
          <Ticks covered={m.covered} partial={m.partial} missing={m.missing} />
          <Stamp risk={m.risk} />
        </span>
      </button>
      {open && (
        <div className={styles.detail}>
          <ul className={styles.reasons}>
            {m.reasons.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Bridge home={home} hosts={hosts} outcomes={m.outcomes} />
          {comments.length > 0 && (
            <div className="notice">
              {comments.map((c, i) => (
                <p key={i}>
                  <b>{c.reviewer_name || 'Coordinator'}:</b> {c.note}
                </p>
              ))}
            </div>
          )}
          {note && <JustificationNote note={note} />}
          <div className={`${styles.actions} no-print`}>
            <button className="btn btn-sm" onClick={() => setChoosing((v) => !v)} aria-expanded={choosing}>
              Choose other host courses
            </button>
            {m.pinned && (
              <button className="btn btn-quiet btn-sm" onClick={onUnpin}>
                Go back to the suggestion
              </button>
            )}
            <JustifyButton m={m} home={home} hosts={hosts} byId={byId} signedIn={signedIn} setPlan={setPlan} hasNote={!!note} />
          </div>
          {choosing && (
            <PinEditor
              plan={plan}
              homeId={m.homeCourseId}
              current={m.hostCourseIds}
              onUse={(ids) => {
                onPin(ids)
                setChoosing(false)
              }}
            />
          )}
        </div>
      )}
    </article>
  )
}

function JustificationNote({ note }: { note: Justification }) {
  return (
    <div className={styles.note}>
      <span className="xs faint" style={{ fontFamily: 'var(--sans)' }}>
        Justification for your coordinator, drafted by AI from the matched outcomes. Check it before you send it.
      </span>
      <p>{note.summary}</p>
      {note.concerns.length > 0 && (
        <ul style={{ margin: 0, paddingLeft: '1.1rem' }}>
          {note.concerns.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      )}
      {note.suggestion && (
        <p className="small" style={{ fontFamily: 'var(--sans)' }}>
          <b>Next step:</b> {note.suggestion}
        </p>
      )}
    </div>
  )
}

function JustifyButton({
  m,
  home,
  hosts,
  byId,
  signedIn,
  setPlan,
  hasNote,
}: {
  m: Mapping
  home: Course
  hosts: Course[]
  byId: Map<string, Course>
  signedIn: boolean
  setPlan: Props['setPlan']
  hasNote: boolean
}) {
  const [state, setState] = useState<{ busy: boolean; error?: string }>({ busy: false })
  if (!backendConfigured) return null
  if (!signedIn) {
    return (
      <Link className="btn btn-quiet btn-sm" href="/sign-in?next=/plan">
        Sign in to draft a justification with AI
      </Link>
    )
  }
  async function run() {
    setState({ busy: true })
    const { data, error } = await callAi<Justification>('/api/ai/justify', {
      home: { title: home.title, ects: home.ects, code: home.code },
      hosts: hosts.map((h) => ({ title: h.title, ects: h.ects, code: h.code })),
      outcomes: m.outcomes.map((o) => ({
        homeOutcome: o.homeOutcome,
        hostOutcome: o.hostOutcome,
        hostCourse: o.hostCourseId ? byId.get(o.hostCourseId)?.title : undefined,
        level: o.level,
      })),
    })
    if (error || !data) return setState({ busy: false, error: error?.message })
    setPlan((p) => ({
      ...p,
      notes: { ...p.notes, [m.key]: { summary: data.summary, concerns: data.concerns ?? [], suggestion: data.suggestion ?? '', createdAt: new Date().toISOString() } },
    }))
    setState({ busy: false })
  }
  return (
    <>
      <button className="btn btn-quiet btn-sm" onClick={run} disabled={state.busy}>
        {state.busy ? <Spinner label="Writing…" /> : hasNote ? 'Redraft the justification' : 'Draft a justification with AI'}
      </button>
      {state.error && <span className="small" style={{ color: 'var(--bad)' }}>{state.error}</span>}
    </>
  )
}

function PinEditor({ plan, homeId, current, onUse }: { plan: PlanDoc; homeId: string; current: string[]; onUse: (ids: string[]) => void }) {
  const hosts = plan.courses.filter((c) => c.side === 'host' && !c.unavailable)
  const [picked, setPicked] = useState<string[]>(current)
  const preview = useMemo(() => (picked.length ? scoreMapping(plan.courses, homeId, picked, plan.settings) : undefined), [picked, plan.courses, homeId, plan.settings])
  const scores = useMemo(
    () => new Map(hosts.map((h) => [h.id, scoreMapping(plan.courses, homeId, [h.id], plan.settings)?.coverage ?? 0])),
    [hosts, plan.courses, homeId, plan.settings],
  )
  const sorted = [...hosts].sort((a, b) => (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0))
  return (
    <fieldset className="sheet" style={{ padding: '1rem', display: 'grid', gap: '0.75rem', background: '#fff' }}>
      <legend className="small" style={{ fontWeight: 600, padding: '0 0.3rem' }}>
        Pick up to three host courses for this home course
      </legend>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '0.4rem 1rem' }}>
        {sorted.map((h) => (
          <label key={h.id} className="check">
            <input
              type="checkbox"
              checked={picked.includes(h.id)}
              disabled={!picked.includes(h.id) && picked.length >= 3}
              onChange={(e) => setPicked((p) => (e.target.checked ? [...p, h.id] : p.filter((x) => x !== h.id)))}
            />
            <span>
              {h.title} <span className="faint num">{h.ects} ECTS, {Math.round((scores.get(h.id) ?? 0) * 100)}% alone</span>
            </span>
          </label>
        ))}
      </div>
      {preview && (
        <p className="small" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <Ticks covered={preview.covered} partial={preview.partial} missing={preview.missing} />
          <Stamp risk={preview.risk} />
          <span className="muted">{preview.reasons[0]}</span>
        </p>
      )}
      <div className={styles.actions}>
        <button className="btn btn-primary btn-sm" disabled={!picked.length} onClick={() => onUse(picked)}>
          Use these courses
        </button>
        <span className="xs faint">Other matches are re-planned around your choice.</span>
      </div>
    </fieldset>
  )
}

function UnmatchedCard({
  u,
  byId,
  plan,
  setSetting,
  onPin,
  result,
}: {
  u: Unmatched
  byId: Map<string, Course>
  plan: PlanDoc
  setSetting: (k: 'maxHostEcts', v: number) => void
  onPin: (ids: string[]) => void
  result: PlanResult
}) {
  const home = byId.get(u.homeCourseId)!
  const best = u.best
  const bestTitles = best?.hostCourseIds.map((id) => byId.get(id)?.title).join(' + ')
  const neededLimit = best ? result.hostEctsSelected + best.ectsHost : 0
  return (
    <article className="sheet" style={{ padding: '0.9rem 1rem', display: 'grid', gap: '0.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
        <b>
          {home.title} <span className="faint num small">{home.ects} ECTS</span>
        </b>
        <Stamp risk="none" />
      </div>
      {u.reason === 'no-candidate' && (
        <p className="small muted">
          None of the host courses covers enough of this course. Add other host courses, or ask your coordinator whether it can
          be recognised partly, or taken at home later.
        </p>
      )}
      {u.reason === 'budget' && best && (
        <>
          <p className="small muted">
            Best fit: {bestTitles} ({fmt(best.ectsHost)} ECTS, {Math.round(best.coverage * 100)}% of outcomes). Left out because it
            would take you over your limit of {fmt(plan.settings.maxHostEcts)} ECTS abroad.
          </p>
          <div className={styles.actions}>
            <button className="btn btn-sm" onClick={() => setSetting('maxHostEcts', neededLimit)}>
              Raise the limit to {fmt(neededLimit)} ECTS
            </button>
            <button className="btn btn-quiet btn-sm" onClick={() => onPin(best.hostCourseIds)}>
              Use {bestTitles} anyway
            </button>
          </div>
        </>
      )}
      {u.reason === 'conflict' && best && (
        <>
          <p className="small muted">
            Best fit: {bestTitles} ({Math.round(best.coverage * 100)}% of outcomes), but it already covers{' '}
            {byId.get(best.conflictsWith ?? '')?.title}, where it recognises more credits.
          </p>
          <div className={styles.actions}>
            <button className="btn btn-quiet btn-sm" onClick={() => onPin(best.hostCourseIds)}>
              Use it here instead
            </button>
          </div>
        </>
      )}
    </article>
  )
}
