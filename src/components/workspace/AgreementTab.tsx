'use client'

import { useState } from 'react'
import { fmt, type Course, type PlanResult } from '@/lib/engine'
import type { PlanDoc, Review } from '@/lib/store'
import { riskText } from '../ui'
import { latestDecision } from './MatchesTab'
import styles from './workspace.module.css'

const LEVEL = { covered: 'Covered', partial: 'Partly', missing: 'Not covered' } as const

function tsv(rows: (string | number)[][]): string {
  return rows.map((r) => r.map((c) => String(c).replace(/[\t\n]+/g, ' ')).join('\t')).join('\n')
}

function csv(rows: (string | number)[][]): string {
  return rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n')
}

/**
 * Tables A and B in the shape the Online Learning Agreement asks for, plus the evidence:
 * every outcome and what covers it. Students paste the tables, and attach the evidence.
 */
export function AgreementTab({ plan, result, reviews }: { plan: PlanDoc; result: PlanResult; reviews: Review[] }) {
  const byId = new Map(plan.courses.map((c) => [c.id, c]))
  const [copied, setCopied] = useState('')
  const mappings = result.mappings
  const tableA = mappings.flatMap((m) => m.hostCourseIds.map((id) => byId.get(id)!)).filter(Boolean)
  const tableB = mappings.map((m) => byId.get(m.homeCourseId)!).filter(Boolean)
  const sum = (cs: Course[]) => cs.reduce((n, c) => n + c.ects, 0)

  const rowsA = [['Component code', 'Component title at the receiving institution', 'Semester', 'ECTS'], ...tableA.map((c) => [c.code ?? '', c.title, plan.term, c.ects])]
  const rowsB = [['Component code', 'Component title at the sending institution', 'Semester', 'ECTS'], ...tableB.map((c) => [c.code ?? '', c.title, plan.term, c.ects])]

  async function copy(name: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(name)
      setTimeout(() => setCopied(''), 2000)
    } catch {
      setCopied('')
    }
  }

  function download() {
    const rows = [
      ['Home course', 'Home ECTS', 'Host course(s)', 'Host ECTS', 'Outcomes covered', 'Partly', 'Not covered', 'Assessment', 'Coordinator'],
      ...mappings.map((m) => [
        byId.get(m.homeCourseId)?.title ?? '',
        m.ectsHome,
        m.hostCourseIds.map((id) => byId.get(id)?.title).join(' + '),
        m.ectsHost,
        m.covered,
        m.partial,
        m.missing,
        riskText(m.risk),
        latestDecision(reviews, m.key)?.decision ?? '',
      ]),
    ]
    const blob = new Blob(['﻿' + csv(rows)], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${plan.title.replace(/[^\p{L}\p{N} _-]+/gu, '').trim() || 'learning-agreement'}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  if (!mappings.length) {
    return <p className={styles.empty}>The agreement fills in once at least one home course has a match.</p>
  }

  return (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div className={`${styles.actions} no-print`} style={{ justifyContent: 'space-between' }}>
        <p className="small muted" style={{ maxWidth: '62ch' }}>
          A draft for the Online Learning Agreement. Copy each table into the matching section, and attach the evidence below
          (print it or save it as PDF). The signed agreement is what counts.
        </p>
        <span className={styles.actions}>
          <button className="btn btn-sm" onClick={() => copy('A', tsv(rowsA.slice(1)))}>
            {copied === 'A' ? 'Copied Table A' : 'Copy Table A'}
          </button>
          <button className="btn btn-sm" onClick={() => copy('B', tsv(rowsB.slice(1)))}>
            {copied === 'B' ? 'Copied Table B' : 'Copy Table B'}
          </button>
          <button className="btn btn-sm" onClick={download}>
            Download CSV
          </button>
          <button className="btn btn-sm btn-primary" onClick={() => window.print()}>
            Print or save as PDF
          </button>
        </span>
      </div>

      <article className="sheet" style={{ padding: 'clamp(1rem, 3vw, 2rem)', display: 'grid', gap: '1.75rem' }}>
        <header style={{ display: 'grid', gap: '0.3rem' }}>
          <h2 className="serif" style={{ fontSize: 'var(--t-2xl)' }}>
            Learning Agreement draft
          </h2>
          <p className="small muted">
            {`From ${plan.homeInstitution || 'the home university'} to ${plan.hostInstitution || 'the host university'}${plan.term ? `, ${plan.term}` : ''}`}
          </p>
        </header>

        <section>
          <h3 style={{ marginBottom: '0.5rem' }}>Table A: study programme at the receiving institution</h3>
          <Table rows={rowsA} total={sum(tableA)} />
        </section>

        <section>
          <h3 style={{ marginBottom: '0.5rem' }}>Table B: components to be recognised at the sending institution</h3>
          <Table rows={rowsB} total={sum(tableB)} />
        </section>

        <section style={{ display: 'grid', gap: '1.25rem' }}>
          <h3>Evidence: learning outcomes, course by course</h3>
          {mappings.map((m) => {
            const home = byId.get(m.homeCourseId)!
            const decision = latestDecision(reviews, m.key)
            const note = plan.notes[m.key]
            return (
              <div key={m.key} style={{ breakInside: 'avoid', display: 'grid', gap: '0.5rem' }}>
                <p>
                  <b>{home.title}</b> ({fmt(home.ects)} ECTS) replaced by{' '}
                  <b>{m.hostCourseIds.map((id) => byId.get(id)?.title).join(' + ')}</b> ({fmt(m.ectsHost)} ECTS).{' '}
                  <span className="muted">
                    {m.covered} of {m.outcomes.length} outcomes covered{m.partial ? `, ${m.partial} partly` : ''}. {riskText(m.risk)}.
                    {decision ? ` Coordinator: ${decision.decision === 'approved' ? 'approved' : 'changes requested'}${decision.reviewer_name ? ` (${decision.reviewer_name})` : ''}.` : ''}
                  </span>
                </p>
                {note && <p className="serif small">{note.summary}</p>}
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: '44%' }}>Home outcome</th>
                      <th style={{ width: '44%' }}>Covered by</th>
                      <th>Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {m.outcomes.map((o, i) => (
                      <tr key={i}>
                        <td className="serif">{o.homeOutcome}</td>
                        <td className="serif">
                          {o.hostOutcome ? (
                            <>
                              {o.hostOutcome}
                              {m.hostCourseIds.length > 1 && <span className="faint xs"> ({byId.get(o.hostCourseId ?? '')?.title})</span>}
                            </>
                          ) : (
                            <span className="faint">None</span>
                          )}
                        </td>
                        <td style={{ color: o.level === 'covered' ? 'var(--ok)' : o.level === 'partial' ? 'var(--warn)' : 'var(--bad)', fontWeight: 600 }}>{LEVEL[o.level]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          })}
        </section>
        <p className="xs faint">
          Prepared with CreditBridge. Outcome matching is automatic and based on the syllabi as entered; the sending
          institution decides recognition.
        </p>
      </article>
    </div>
  )
}

function Table({ rows, total }: { rows: (string | number)[][]; total: number }) {
  const [head, ...body] = rows
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className={styles.table}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className={i === 3 ? 'n' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i}>
              {r.map((c, k) => (
                <td key={k} className={k === 3 ? 'n' : k === 0 ? 'num' : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>Total</td>
            <td className="n">{fmt(total)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
