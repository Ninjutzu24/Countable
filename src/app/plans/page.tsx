'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { backendConfigured, currentUser, explain, type SessionUser } from '@/lib/backend'
import { createPlan, deletePlan, emptyPlan, listPlans, loadGuest, type PlanDoc, type PlanSummary } from '@/lib/store'
import { Spinner } from '@/components/ui'
import styles from '@/components/workspace/workspace.module.css'

export default function PlansPage() {
  const router = useRouter()
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined)
  const [plans, setPlans] = useState<PlanSummary[] | null>(null)
  const [guest, setGuest] = useState<PlanDoc | null>(null)
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState<string | null>(null)

  useEffect(() => {
    setGuest(loadGuest())
    currentUser()
      .then(async (u) => {
        setUser(u)
        if (u) {
          const { data, error } = await listPlans()
          if (error) setError(explain(error))
          setPlans(data)
        }
      })
      .catch(() => setUser(null))
  }, [])

  async function newCloudPlan() {
    const { data, error } = await createPlan(emptyPlan('cloud'))
    if (error || !data) return setError(explain(error))
    router.push(`/plan?id=${data.id}`)
  }

  async function remove(id: string) {
    const { error } = await deletePlan(id)
    if (error) return setError(explain(error))
    setConfirm(null)
    setPlans((p) => p?.filter((x) => x.id !== id) ?? null)
  }

  return (
    <div className="frame" style={{ paddingBlock: '2rem', display: 'grid', gap: '1.5rem', maxWidth: 860 }}>
      <h1 className="serif" style={{ fontSize: 'var(--t-2xl)' }}>
        Your plans
      </h1>
      {error && <p className="notice notice-bad">{error}</p>}

      <section style={{ display: 'grid', gap: '0.6rem' }}>
        <div className={styles.colHead}>
          <h2>In this browser</h2>
        </div>
        {guest ? (
          <Link href="/plan" className={styles.course} style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className={styles.courseTitle}>{guest.title}</span>
            <span className="small num muted">{guest.courses.length} courses</span>
            <span className={styles.courseMeta}>Not saved to an account. Clearing your browser data deletes it.</span>
          </Link>
        ) : (
          <p className={styles.empty}>
            No plan in this browser yet. <Link href="/plan?sample=1">Open the sample plan</Link> or{' '}
            <Link href="/plan?new=1">start an empty one</Link>.
          </p>
        )}
      </section>

      {backendConfigured && (
        <section style={{ display: 'grid', gap: '0.6rem' }}>
          <div className={styles.colHead}>
            <h2>In your account</h2>
            {user && (
              <button className="btn btn-sm" onClick={newCloudPlan}>
                New plan
              </button>
            )}
          </div>
          {user === undefined ? (
            <Spinner />
          ) : !user ? (
            <p className={styles.empty}>
              <Link href="/sign-in?next=/plans">Sign in</Link> to keep plans on every device and share them with your coordinator.
            </p>
          ) : plans === null ? (
            <Spinner />
          ) : plans.length === 0 ? (
            <p className={styles.empty}>No plans in your account yet. Open your browser plan and choose “Save to my account”, or start a new one.</p>
          ) : (
            <ul className={styles.courseList}>
              {plans.map((p) => (
                <li key={p.id} className={styles.course}>
                  <Link className={styles.courseTitle} href={`/plan?id=${p.id}`}>
                    {p.title}
                  </Link>
                  <span className="xs faint">Updated {new Date(p.updated_at).toLocaleDateString()}</span>
                  <span className={styles.courseMeta}>{[p.host_institution, p.term].filter(Boolean).join(', ')}</span>
                  <span className={styles.courseActions}>
                    {confirm === p.id ? (
                      <>
                        <span className="small">Delete this plan and its review links?</span>
                        <button className="btn btn-danger btn-sm" onClick={() => remove(p.id)}>
                          Delete
                        </button>
                        <button className="btn btn-quiet btn-sm" onClick={() => setConfirm(null)}>
                          Keep it
                        </button>
                      </>
                    ) : (
                      <button className="btn btn-danger btn-sm" onClick={() => setConfirm(p.id)}>
                        Delete
                      </button>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
