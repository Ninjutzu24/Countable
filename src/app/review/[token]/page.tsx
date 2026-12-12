'use client'

import { useParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { analyse, fmt, type Course, type Mapping } from '@/lib/engine'
import { backend, backendConfigured, explain } from '@/lib/backend'
import { normalisePlan, type PlanDoc, type Review } from '@/lib/store'
import { Bridge } from '@/components/Bridge'
import { Spinner, Stamp, Ticks } from '@/components/ui'
import styles from '@/components/workspace/workspace.module.css'

interface Shared {
  title: string
  home_institution: string
  host_institution: string
  term: string
  data: Partial<PlanDoc>
  updated_at: string
  label: string
  reviews: Review[]
}

const NAME_KEY = 'creditbridge.reviewer'

export default function ReviewPage() {
  const { token } = useParams<{ token: string }>()
  const [shared, setShared] = useState<Shared | null | undefined>(undefined)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    if (!backendConfigured) return setShared(null)
    const { data, error } = await backend().rpc('get_shared_plan', { p_token: token })
    if (error) return setError(explain(error))
    setShared((data as Shared | null) ?? null)
  }, [token])

  useEffect(() => {
    load()
  }, [load])

  const plan = useMemo(() => (shared ? normalisePlan({ ...shared.data, title: shared.title }) : null), [shared])
  const result = useMemo(() => (plan ? analyse(plan.courses, plan.settings, plan.pins) : null), [plan])

  if (error) return <Frame><p className="notice notice-bad">{error}</p></Frame>
  if (shared === undefined) return <Frame><Spinner label="Opening the plan…" /></Frame>
  if (shared === null || !plan || !result) {
    return (
      <Frame>
        <h1 style={{ marginBottom: '0.75rem' }}>This review link does not work</h1>
        <p className="muted">It may have been revoked, or copied incompletely. Ask the student to send a new link.</p>
      </Frame>
    )
  }

  const byId = new Map(plan.courses.map((c) => [c.id, c]))

  return (
    <div className="frame" style={{ paddingBlock: '2rem', display: 'grid', gap: '1.5rem' }}>
      <header style={{ display: 'grid', gap: '0.5rem' }}>
        <p className="small muted">A student asks you to review their Erasmus course plan{shared.label ? ` (${shared.label})` : ''}.</p>
        <h1 className="serif" style={{ fontSize: 'var(--t-2xl)' }}>
          {shared.title}
        </h1>
        <p className="muted">
          {shared.home_institution || 'Home university'} to {shared.host_institution || 'host university'}
          {shared.term ? `, ${shared.term}` : ''}. Updated {new Date(shared.updated_at).toLocaleDateString()}.
        </p>
        <p className="small" style={{ maxWidth: '75ch' }}>
          For each home course, the plan shows the host course(s) proposed to replace it and how their learning outcomes line
          up. The comparison is automatic and only as good as the syllabi entered. Your decisions are sent to the student; no
          account is needed.
        </p>
      </header>

      <div>
        {result.mappings.map((m) => (
          <ReviewCard key={m.key} m={m} byId={byId} plan={plan} token={token} reviews={shared.reviews.filter((r) => r.mapping_key === m.key)} onDone={load} />
        ))}
      </div>

      {result.unmatched.length > 0 && (
        <section className="notice notice-warn">
          <b>No proposal yet for:</b> {result.unmatched.map((u) => byId.get(u.homeCourseId)?.title).join(', ')}.
        </section>
      )}
    </div>
  )
}

function Frame({ children }: { children: React.ReactNode }) {
  return <div className="frame" style={{ paddingBlock: '3rem', maxWidth: 640 }}>{children}</div>
}

function ReviewCard({
  m,
  byId,
  plan,
  token,
  reviews,
  onDone,
}: {
  m: Mapping
  byId: Map<string, Course>
  plan: PlanDoc
  token: string
  reviews: Review[]
  onDone: () => void
}) {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) ?? ''
    } catch {
      return ''
    }
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const home = byId.get(m.homeCourseId)!
  const hosts = m.hostCourseIds.map((id) => byId.get(id)!).filter(Boolean)
  const last = [...reviews].reverse().find((r) => r.decision !== 'comment')
  const justification = plan.notes[m.key]

  async function decide(decision: Review['decision']) {
    if (decision !== 'approved' && !note.trim()) return setError('Add a note so the student knows what to change.')
    setBusy(true)
    setError('')
    try {
      localStorage.setItem(NAME_KEY, name)
    } catch {}
    const { error } = await backend().rpc('submit_review', {
      p_token: token,
      p_mapping_key: m.key,
      p_decision: decision,
      p_note: note.trim().slice(0, 2000),
      p_reviewer_name: name.trim().slice(0, 120),
    })
    setBusy(false)
    if (error) return setError(explain(error))
    setNote('')
    onDone()
  }

  return (
    <article className={styles.mapping}>
      <button className={styles.mapRow} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className={styles.mapSide}>
          <span className="xs faint">Home course</span>
          <b>{home.title}</b>
          <span className="xs faint num">
            {home.code ? `${home.code}, ` : ''}
            {fmt(home.ects)} ECTS
          </span>
        </span>
        <span className={styles.arrow} aria-hidden="true">
          ⟵
        </span>
        <span className={styles.mapSide}>
          <span className="xs faint">Proposed abroad</span>
          <b>{hosts.map((h) => h.title).join(' + ')}</b>
          <span className="xs faint num">{fmt(m.ectsHost)} ECTS</span>
        </span>
        <span className={styles.verdict}>
          {last && <span className={styles.chip}>{last.decision === 'approved' ? 'You approved' : 'You asked for changes'}</span>}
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
          <Bridge home={home} hosts={hosts} outcomes={m.outcomes} animate={false} />
          {justification && (
            <div className={styles.note}>
              <span className="xs faint" style={{ fontFamily: 'var(--sans)' }}>
                The student’s justification (drafted with AI)
              </span>
              <p>{justification.summary}</p>
            </div>
          )}
          {reviews.length > 0 && (
            <ul className="small" style={{ margin: 0, paddingLeft: '1.1rem' }}>
              {reviews.map((r, i) => (
                <li key={i}>
                  {new Date(r.created_at).toLocaleString()}: {r.decision === 'approved' ? 'approved' : r.decision === 'comment' ? 'comment' : 'changes requested'}
                  {r.reviewer_name ? ` by ${r.reviewer_name}` : ''}
                  {r.note ? `: ${r.note}` : ''}
                </li>
              ))}
            </ul>
          )}
          <div style={{ display: 'grid', gap: '0.6rem', maxWidth: 640 }}>
            <label className="field">
              Your name <span className="hint">shown to the student</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
            </label>
            <label className="field">
              Note <span className="hint">required when you ask for changes</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={2000} style={{ minHeight: '5rem' }} />
            </label>
            {error && <p className="notice notice-bad">{error}</p>}
            <div className={styles.actions}>
              <button className="btn btn-primary" disabled={busy} onClick={() => decide('approved')}>
                Approve this match
              </button>
              <button className="btn" disabled={busy} onClick={() => decide('changes_requested')}>
                Ask for changes
              </button>
              <button className="btn btn-quiet" disabled={busy || !note.trim()} onClick={() => decide('comment')}>
                Send note only
              </button>
              {busy && <Spinner />}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
