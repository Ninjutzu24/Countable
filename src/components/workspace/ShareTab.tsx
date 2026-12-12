'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { PlanResult } from '@/lib/engine'
import { backendConfigured, explain, type SessionUser } from '@/lib/backend'
import { createShareLink, listShareLinks, revokeShareLink, type PlanDoc, type Review, type ShareLink } from '@/lib/store'
import { Spinner } from '../ui'
import styles from './workspace.module.css'

const DECISION = { approved: 'Approved', changes_requested: 'Asked for changes', comment: 'Commented' } as const

export function ShareTab({
  plan,
  user,
  reviews,
  onMove,
  refreshReviews,
  result,
}: {
  plan: PlanDoc
  user: SessionUser | null
  reviews: Review[]
  onMove: () => void
  refreshReviews: () => void
  result: PlanResult
}) {
  const [links, setLinks] = useState<ShareLink[] | null>(null)
  const [label, setLabel] = useState('')
  const [fresh, setFresh] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (plan.where === 'cloud') {
      listShareLinks(plan.id).then(setLinks)
      refreshReviews()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan.id, plan.where])

  if (!backendConfigured) {
    return <p className={styles.empty}>Review links need accounts, which are not set up on this deployment.</p>
  }

  if (plan.where === 'guest') {
    return (
      <div className={styles.empty} style={{ display: 'grid', gap: '0.75rem', maxWidth: 660 }}>
        <p>
          Your coordinator can read this plan and approve each course from a private link, without an account. To create the
          link, save the plan to your account first; it then stays available on any device.
        </p>
        <div>
          {user ? (
            <button className="btn btn-primary" onClick={onMove}>
              Save to my account
            </button>
          ) : (
            <Link className="btn btn-primary" href="/sign-in?next=/plan">
              Sign in to save and share
            </Link>
          )}
        </div>
      </div>
    )
  }

  async function create(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { token, error } = await createShareLink(plan.id, label.trim())
    setBusy(false)
    if (error || !token) return setError(explain(error))
    setFresh(`${window.location.origin}/review/${token}`)
    setLabel('')
    listShareLinks(plan.id).then(setLinks)
  }

  async function revoke(id: string) {
    const { error } = await revokeShareLink(id)
    if (error) return setError(explain(error))
    listShareLinks(plan.id).then(setLinks)
  }

  const keyTitle = new Map(
    result.mappings.map((m) => [m.key, plan.courses.find((c) => c.id === m.homeCourseId)?.title ?? 'A course']),
  )

  return (
    <div className={styles.columns}>
      <section style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
        <div className={styles.colHead}>
          <h2>Review links</h2>
        </div>
        <p className="small muted">
          Anyone with a link can read this plan and record decisions, so send it only to your coordinator. You can revoke a
          link at any time.
        </p>
        <form onSubmit={create} style={{ display: 'grid', gap: '0.6rem' }}>
          <label className="field">
            Who is this link for?
            <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Erasmus coordinator, Faculty of Automation" maxLength={120} />
          </label>
          <div>
            <button className="btn btn-primary" disabled={busy}>
              {busy ? <Spinner label="Creating…" /> : 'Create a review link'}
            </button>
          </div>
        </form>
        {error && <p className="notice notice-bad">{error}</p>}
        {fresh && (
          <div className="notice notice-ok" style={{ display: 'grid', gap: '0.5rem' }}>
            <p>
              <b>Copy this link now.</b> It is shown only once: we keep a fingerprint of it, not the link itself.
            </p>
            <code style={{ overflowWrap: 'anywhere', fontSize: 'var(--t-xs)' }}>{fresh}</code>
            <div>
              <button
                className="btn btn-sm"
                onClick={async () => {
                  await navigator.clipboard.writeText(fresh).catch(() => {})
                  setCopied(true)
                }}
              >
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </div>
        )}
        {links === null ? (
          <Spinner />
        ) : links.length === 0 ? null : (
          <ul className={styles.courseList}>
            {links.map((l) => (
              <li key={l.id} className={`${styles.course} ${l.revoked_at ? styles.off : ''}`}>
                <span className={styles.courseTitle}>{l.label || 'Review link'}</span>
                <span className="xs faint">{l.revoked_at ? 'Revoked' : 'Active'}</span>
                <span className={styles.courseMeta}>Created {new Date(l.created_at).toLocaleDateString()}</span>
                {!l.revoked_at && (
                  <span className={styles.courseActions}>
                    <button className="btn btn-danger btn-sm" onClick={() => revoke(l.id)}>
                      Revoke
                    </button>
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section style={{ display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
        <div className={styles.colHead}>
          <h2>Decisions</h2>
          <button className="btn btn-quiet btn-sm" onClick={refreshReviews}>
            Refresh
          </button>
        </div>
        {reviews.length === 0 ? (
          <p className={styles.empty}>Decisions and comments from your coordinator appear here, and next to each course in Matches.</p>
        ) : (
          <ol className={styles.courseList}>
            {[...reviews].reverse().map((r, i) => (
              <li key={i} className={styles.course}>
                <span className={styles.courseTitle}>{keyTitle.get(r.mapping_key) ?? 'A course you have since changed'}</span>
                <span className={styles.chip}>{DECISION[r.decision]}</span>
                <span className={styles.courseMeta}>
                  {r.reviewer_name || 'Coordinator'}, {new Date(r.created_at).toLocaleString()}
                </span>
                {r.note && <span style={{ gridColumn: '1 / -1' }} className="serif small">{r.note}</span>}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}
