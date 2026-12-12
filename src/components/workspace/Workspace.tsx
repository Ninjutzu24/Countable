'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { analyse } from '@/lib/engine'
import { backendConfigured, currentUser, explain, type SessionUser } from '@/lib/backend'
import {
  clearGuest,
  createPlan,
  emptyPlan,
  listReviews,
  loadGuest,
  loadPlan,
  samplePlan,
  saveGuest,
  updatePlan,
  type PlanDoc,
  type Review,
} from '@/lib/store'
import { Spinner } from '../ui'
import { CoursesTab } from './CoursesTab'
import { MatchesTab } from './MatchesTab'
import { AgreementTab } from './AgreementTab'
import { ShareTab } from './ShareTab'
import styles from './workspace.module.css'

type Tab = 'courses' | 'matches' | 'agreement' | 'share'
const TABS: { id: Tab; label: string }[] = [
  { id: 'courses', label: 'Courses' },
  { id: 'matches', label: 'Matches' },
  { id: 'agreement', label: 'Learning Agreement' },
  { id: 'share', label: 'Coordinator review' },
]

type SaveState = 'idle' | 'saving' | 'saved' | 'error'

export function Workspace() {
  const params = useSearchParams()
  const router = useRouter()
  const [plan, setPlanState] = useState<PlanDoc | null>(null)
  const [loadError, setLoadError] = useState('')
  const [pendingReplace, setPendingReplace] = useState<PlanDoc | null>(null)
  const [tab, setTab] = useState<Tab>('matches')
  const [user, setUser] = useState<SessionUser | null>(null)
  const [save, setSave] = useState<{ state: SaveState; message?: string }>({ state: 'idle' })
  const [reviews, setReviews] = useState<Review[]>([])
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const dirty = useRef(false)

  // ── Load ─────────────────────────────────────────────────────
  useEffect(() => {
    let live = true
    const id = params.get('id')
    ;(async () => {
      const u = await currentUser().catch(() => null)
      if (!live) return
      setUser(u)
      if (id) {
        if (!backendConfigured || !u) {
          router.replace(`/sign-in?next=${encodeURIComponent(`/plan?id=${id}`)}`)
          return
        }
        const { data, error } = await loadPlan(id)
        if (!live) return
        if (error || !data) {
          setLoadError(error ? explain(error) : 'This plan does not exist, or it belongs to another account.')
          return
        }
        setPlanState(data)
        setTab(data.courses.length ? 'matches' : 'courses')
        listReviews(data.id).then((r) => live && setReviews(r))
        return
      }
      const existing = loadGuest()
      const wantSample = params.get('sample') === '1'
      const wantNew = params.get('new') === '1'
      const fresh = wantSample ? samplePlan() : wantNew ? emptyPlan() : null
      if (fresh && existing && existing.courses.length > 0) {
        setPlanState(existing)
        setPendingReplace(fresh)
      } else {
        const p = fresh ?? existing ?? samplePlan()
        setPlanState(p)
        saveGuest(p)
      }
      const shown = fresh && !(existing && existing.courses.length) ? fresh : existing ?? fresh ?? samplePlan()
      setTab(shown.courses.length ? 'matches' : 'courses')
      if (wantSample || wantNew) router.replace('/plan')
    })()
    return () => {
      live = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.get('id')])

  // ── Save: this browser at once, the account after a short pause ───────
  const persist = useCallback(async (p: PlanDoc) => {
    if (p.where === 'guest') {
      saveGuest(p)
      setSave({ state: 'saved' })
      return
    }
    setSave({ state: 'saving' })
    const { error } = await updatePlan(p)
    setSave(error ? { state: 'error', message: explain(error) } : { state: 'saved' })
    if (!error) dirty.current = false
  }, [])

  const setPlan = useCallback((update: (p: PlanDoc) => PlanDoc) => {
    dirty.current = true
    setPlanState((prev) => (prev ? { ...update(prev), updatedAt: new Date().toISOString() } : prev))
  }, [])

  useEffect(() => {
    if (!plan || !dirty.current) return
    clearTimeout(saveTimer.current)
    if (plan.where === 'guest') {
      persist(plan)
      return
    }
    setSave({ state: 'saving' })
    saveTimer.current = setTimeout(() => persist(plan), 900)
    return () => clearTimeout(saveTimer.current)
  }, [plan, persist])

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current && plan?.where === 'cloud') e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [plan?.where])

  const result = useMemo(() => (plan ? analyse(plan.courses, plan.settings, plan.pins) : null), [plan?.courses, plan?.settings, plan?.pins])

  async function moveToAccount() {
    if (!plan) return
    setSave({ state: 'saving' })
    const { data, error } = await createPlan({ ...plan, where: 'cloud' })
    if (error || !data) {
      setSave({ state: 'error', message: explain(error) })
      return
    }
    clearGuest()
    router.replace(`/plan?id=${data.id}`)
  }

  if (loadError) {
    return (
      <div className="frame" style={{ paddingBlock: '3rem', display: 'grid', gap: '1rem', maxWidth: 620 }}>
        <h1>We could not open this plan</h1>
        <p className="notice notice-bad">{loadError}</p>
        <p>
          <Link href="/plans">Go to your plans</Link>
        </p>
      </div>
    )
  }

  if (!plan || !result) {
    return (
      <div className="frame" style={{ paddingBlock: '3rem' }}>
        <Spinner label="Opening your plan…" />
      </div>
    )
  }

  const homeCount = plan.courses.filter((c) => c.side === 'home').length
  const hostCount = plan.courses.filter((c) => c.side === 'host').length

  return (
    <div className={`frame ${styles.page}`}>
      {pendingReplace && (
        <div className="notice notice-warn no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>
            This browser already holds a plan with {plan.courses.length} courses. Replace it with {pendingReplace.courses.length ? 'the sample plan' : 'an empty plan'}?
          </span>
          <span style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              className="btn btn-sm btn-primary"
              onClick={() => {
                saveGuest(pendingReplace)
                setPlanState(pendingReplace)
                setTab(pendingReplace.courses.length ? 'matches' : 'courses')
                setPendingReplace(null)
              }}
            >
              Replace it
            </button>
            <button className="btn btn-sm" onClick={() => setPendingReplace(null)}>
              Keep my plan
            </button>
          </span>
        </div>
      )}

      <header className={styles.planHead}>
        <div className={styles.planTitle}>
          <label className="visually-hidden" htmlFor="plan-title">
            Plan name
          </label>
          <textarea
            id="plan-title"
            className={styles.titleInput}
            value={plan.title}
            maxLength={120}
            rows={1}
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            onChange={(e) => setPlan((p) => ({ ...p, title: e.target.value.replace(/\n/g, ' ') }))}
          />
          <div className={styles.meta}>
            <InlineField label="Home university" value={plan.homeInstitution} onChange={(v) => setPlan((p) => ({ ...p, homeInstitution: v }))} />
            <InlineField label="Host university" value={plan.hostInstitution} onChange={(v) => setPlan((p) => ({ ...p, hostInstitution: v }))} />
            <InlineField label="Term" value={plan.term} onChange={(v) => setPlan((p) => ({ ...p, term: v }))} narrow />
          </div>
        </div>
        <div className={`${styles.saveBox} no-print`}>
          <SaveLine where={plan.where} state={save} />
          {plan.where === 'guest' && backendConfigured && (
            user ? (
              <button className="btn btn-sm" onClick={moveToAccount} disabled={save.state === 'saving'}>
                Save to my account
              </button>
            ) : (
              <Link className="btn btn-sm" href="/sign-in?next=/plan">
                Sign in to save and share
              </Link>
            )
          )}
        </div>
      </header>

      <div className={`tabs no-print`} role="tablist" aria-label="Plan sections">
        {TABS.map((t, i) => (
          <button key={t.id} role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={tab === t.id} className="tab" onClick={() => setTab(t.id)}>
            <span className="step">{i + 1}</span>
            {t.label}
            {t.id === 'courses' && <span className="faint num">{homeCount + hostCount}</span>}
            {t.id === 'share' && reviews.length > 0 && <span className="faint num">{reviews.length}</span>}
          </button>
        ))}
      </div>

      <section role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className={styles.panel}>
        {tab === 'courses' && <CoursesTab plan={plan} setPlan={setPlan} signedIn={!!user} onDone={() => setTab('matches')} />}
        {tab === 'matches' && <MatchesTab plan={plan} setPlan={setPlan} result={result} reviews={reviews} signedIn={!!user} goToCourses={() => setTab('courses')} />}
        {tab === 'agreement' && <AgreementTab plan={plan} result={result} reviews={reviews} />}
        {tab === 'share' && (
          <ShareTab plan={plan} user={user} reviews={reviews} onMove={moveToAccount} refreshReviews={() => listReviews(plan.id).then(setReviews)} result={result} />
        )}
      </section>
    </div>
  )
}

function InlineField({ label, value, onChange, narrow }: { label: string; value: string; onChange: (v: string) => void; narrow?: boolean }) {
  return (
    <label className={styles.inline} style={narrow ? { maxWidth: 160 } : undefined}>
      <span>{label}</span>
      <input type="text" value={value} placeholder="Add" maxLength={200} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function SaveLine({ where, state }: { where: PlanDoc['where']; state: { state: SaveState; message?: string } }) {
  if (state.state === 'error') return <span className="small" style={{ color: 'var(--bad)' }}>Not saved: {state.message}</span>
  if (state.state === 'saving') return <Spinner label="Saving…" />
  return <span className="small muted">{where === 'guest' ? 'Saved in this browser only' : 'Saved to your account'}</span>
}
