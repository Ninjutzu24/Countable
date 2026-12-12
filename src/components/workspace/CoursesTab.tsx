'use client'

import Link from 'next/link'
import { useState } from 'react'
import { courseUnits, guessLanguage, type Course, type Side } from '@/lib/engine'
import { newId, type PlanDoc } from '@/lib/store'
import { callAi } from '@/lib/aiClient'
import { backendConfigured } from '@/lib/backend'
import { Spinner } from '../ui'
import styles from './workspace.module.css'

const LANG: Record<string, string> = { en: 'English', it: 'Italian', ro: 'Romanian', es: 'Spanish', fr: 'French', de: 'German', pt: 'Portuguese', pl: 'Polish', nl: 'Dutch' }

interface Props {
  plan: PlanDoc
  setPlan: (u: (p: PlanDoc) => PlanDoc) => void
  signedIn: boolean
  onDone: () => void
}

export function CoursesTab({ plan, setPlan, signedIn, onDone }: Props) {
  const [editing, setEditing] = useState<{ side: Side; id?: string } | null>(null)

  function upsert(c: Course) {
    setPlan((p) => {
      const exists = p.courses.some((x) => x.id === c.id)
      return { ...p, courses: exists ? p.courses.map((x) => (x.id === c.id ? c : x)) : [...p.courses, c] }
    })
    setEditing(null)
  }

  function remove(id: string) {
    setPlan((p) => ({
      ...p,
      courses: p.courses.filter((c) => c.id !== id),
      pins: p.pins.filter((pin) => pin.homeCourseId !== id && !pin.hostCourseIds.includes(id)),
    }))
  }

  function toggleUnavailable(id: string) {
    setPlan((p) => ({ ...p, courses: p.courses.map((c) => (c.id === id ? { ...c, unavailable: !c.unavailable } : c)) }))
  }

  const ready = plan.courses.some((c) => c.side === 'home') && plan.courses.some((c) => c.side === 'host')

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className={styles.columns}>
        {(['home', 'host'] as const).map((side) => {
          const list = plan.courses.filter((c) => c.side === side)
          const ects = list.filter((c) => !c.unavailable).reduce((n, c) => n + c.ects, 0)
          return (
            <section key={side} aria-labelledby={`col-${side}`}>
              <div className={styles.colHead}>
                <h2 id={`col-${side}`}>{side === 'home' ? 'At home: courses to recognise' : 'Abroad: courses you could take'}</h2>
                <span className="small muted num">{ects} ECTS</span>
              </div>
              {editing?.side === side && !editing.id && (
                <CourseEditor side={side} signedIn={signedIn} onSave={upsert} onCancel={() => setEditing(null)} />
              )}
              {list.length === 0 && editing?.side !== side && (
                <p className={styles.empty}>
                  {side === 'home'
                    ? 'Add the courses from your home study plan that you want the exchange to replace. Their syllabi are in your faculty’s course sheets.'
                    : 'Add the courses offered at the host university for your term. The host’s course catalogue or the exchange office lists them.'}
                </p>
              )}
              <ul className={styles.courseList}>
                {list.map((c) =>
                  editing?.id === c.id ? (
                    <li key={c.id}>
                      <CourseEditor side={side} initial={c} signedIn={signedIn} onSave={upsert} onCancel={() => setEditing(null)} />
                    </li>
                  ) : (
                    <li key={c.id} className={`${styles.course} ${c.unavailable ? styles.off : ''}`}>
                      <span className={styles.courseTitle}>{c.title}</span>
                      <span className="small num">{c.ects} ECTS</span>
                      <span className={styles.courseMeta}>
                        {c.code && <span className="num">{c.code}</span>}
                        {(c.language || guessLanguage(c.syllabus)) && <span>{LANG[c.language ?? guessLanguage(c.syllabus)!] ?? c.language}</span>}
                        <span>
                          {courseUnits(c).length} outcomes{' '}
                          {c.outcomesSource === 'ai' ? 'extracted by AI' : c.outcomesSource === 'manual' ? 'edited by you' : 'read from the syllabus'}
                        </span>
                        {c.unavailable && <span>Not available this term</span>}
                      </span>
                      <span className={styles.courseActions}>
                        <button className="btn btn-quiet btn-sm" onClick={() => setEditing({ side, id: c.id })}>
                          Edit
                        </button>
                        {side === 'host' && (
                          <button className="btn btn-quiet btn-sm" onClick={() => toggleUnavailable(c.id)}>
                            {c.unavailable ? 'Mark as available' : 'Mark as not available'}
                          </button>
                        )}
                        <button className="btn btn-danger btn-sm" onClick={() => remove(c.id)} aria-label={`Remove ${c.title}`}>
                          Remove
                        </button>
                      </span>
                    </li>
                  ),
                )}
              </ul>
              {!editing && (
                <button className="btn" style={{ marginTop: '0.75rem' }} onClick={() => setEditing({ side })}>
                  Add a {side === 'home' ? 'home' : 'host'} course
                </button>
              )}
            </section>
          )
        })}
      </div>
      {ready && !editing && (
        <div>
          <button className="btn btn-primary" onClick={onDone}>
            See the matches
          </button>
        </div>
      )}
      {!signedIn && backendConfigured && (
        <p className="small muted">
          <Link href="/sign-in?next=/plan">Sign in</Link> to let AI read syllabi in any language and rewrite them as clear learning outcomes.
        </p>
      )}
    </div>
  )
}

function CourseEditor({
  side,
  initial,
  signedIn,
  onSave,
  onCancel,
}: {
  side: Side
  initial?: Course
  signedIn: boolean
  onSave: (c: Course) => void
  onCancel: () => void
}) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [code, setCode] = useState(initial?.code ?? '')
  const [ects, setEcts] = useState(String(initial?.ects ?? ''))
  const [syllabus, setSyllabus] = useState(initial?.syllabus ?? '')
  const [outcomes, setOutcomes] = useState<string[] | undefined>(initial?.outcomes?.length ? initial.outcomes : undefined)
  const [source, setSource] = useState<Course['outcomesSource']>(initial?.outcomesSource)
  const [language, setLanguage] = useState(initial?.language)
  const [editOutcomes, setEditOutcomes] = useState(false)
  const [ai, setAi] = useState<{ busy: boolean; error?: string }>({ busy: false })
  const [err, setErr] = useState('')

  const preview = courseUnits({ title: title || 'Untitled', syllabus, outcomes })

  async function extract() {
    setAi({ busy: true })
    const { data, error } = await callAi<{ outcomes: string[]; language: string }>('/api/ai/extract', { title: title || 'Course', syllabus })
    if (error || !data) {
      setAi({ busy: false, error: error?.message })
      return
    }
    setOutcomes(data.outcomes)
    setSource('ai')
    setLanguage(data.language)
    setAi({ busy: false })
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const n = Number(ects.replace(',', '.'))
    if (!title.trim()) return setErr('Give the course a title.')
    if (!Number.isFinite(n) || n <= 0 || n > 60) return setErr('Enter the ECTS credits, a number between 0.5 and 60.')
    const clean = outcomes?.map((o) => o.trim()).filter(Boolean)
    if (!syllabus.trim() && !clean?.length) return setErr('Paste the syllabus or learning outcomes. Matching needs them.')
    onSave({
      id: initial?.id ?? newId(side === 'home' ? 'h' : 'x'),
      side,
      title: title.trim(),
      code: code.trim() || undefined,
      ects: n,
      syllabus,
      language: language ?? guessLanguage(syllabus),
      outcomes: clean?.length ? clean : undefined,
      outcomesSource: clean?.length ? source : undefined,
      unavailable: initial?.unavailable,
    })
  }

  return (
    <form className={styles.editor} onSubmit={submit} aria-label={initial ? `Edit ${initial.title}` : 'New course'}>
      <div className={styles.editorRow}>
        <label className="field">
          Title
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus maxLength={200} />
        </label>
        <label className="field">
          Code
          <input type="text" placeholder="Optional" value={code} onChange={(e) => setCode(e.target.value)} maxLength={40} />
        </label>
        <label className="field">
          ECTS
          <input type="number" inputMode="decimal" min={0.5} max={60} step={0.5} value={ects} onChange={(e) => setEcts(e.target.value)} />
        </label>
      </div>
      <label className="field">
        Syllabus
        <span className="hint">Paste the learning outcomes or contents section, in any language. Book lists and exam rules are skipped.</span>
        <textarea
          value={syllabus}
          onChange={(e) => {
            setSyllabus(e.target.value)
            if (source !== 'manual') {
              setOutcomes(undefined)
              setSource(undefined)
            }
          }}
          maxLength={15000}
        />
      </label>

      <div style={{ display: 'grid', gap: '0.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span className="small" style={{ fontWeight: 600 }}>
            Outcomes the matching will use{' '}
            <span className="faint" style={{ fontWeight: 400 }}>
              {source === 'ai' ? 'from AI' : source === 'manual' ? 'edited by you' : 'read from the syllabus'}
            </span>
          </span>
          <span style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
            {signedIn && (
              <button type="button" className="btn btn-quiet btn-sm" onClick={extract} disabled={ai.busy || syllabus.trim().length < 20}>
                {ai.busy ? <Spinner label="Reading the syllabus…" /> : 'Extract outcomes with AI'}
              </button>
            )}
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setEditOutcomes((v) => !v)}>
              {editOutcomes ? 'Done editing' : 'Edit outcomes'}
            </button>
          </span>
        </div>
        {ai.error && <p className="notice notice-warn">{ai.error}</p>}
        {editOutcomes ? (
          <label className="field">
            <span className="hint">One outcome per line.</span>
            <textarea
              value={(outcomes ?? preview).join('\n')}
              onChange={(e) => {
                setOutcomes(e.target.value.split('\n'))
                setSource('manual')
              }}
            />
          </label>
        ) : preview.length && (syllabus.trim() || outcomes?.length) ? (
          <ol className={styles.outcomes}>
            {preview.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ol>
        ) : (
          <p className="small faint">They appear here as you paste the syllabus.</p>
        )}
      </div>

      {err && (
        <p className="notice notice-bad" role="alert">
          {err}
        </p>
      )}
      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary">
          {initial ? 'Save course' : 'Add course'}
        </button>
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
