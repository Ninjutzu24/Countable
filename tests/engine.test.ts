import { describe, expect, it } from 'vitest'
import { analyse, features, scoreMapping, syllabusUnits, guessLanguage, type Course } from '../src/lib/engine'
import { SAMPLE_COURSES } from '../src/lib/sample'

const course = (id: string, side: 'home' | 'host', title: string, ects: number, syllabus: string): Course => ({ id, side, title, ects, syllabus })

describe('features', () => {
  it('maps the same idea in three languages to one concept', () => {
    const en = features('Design relational databases').concepts
    const it_ = features('Progettazione di basi di dati relazionali').concepts
    const ro = features('Proiectarea bazelor de date relaționale').concepts
    for (const c of [en, it_, ro]) expect(c).toContain('database')
  })

  it('ignores diacritics and case', () => {
    expect(features('ȘABLOANE DE PROIECTARE').concepts).toContain('design_patterns')
  })

  it('does not read the Italian preposition "ai" as artificial intelligence', () => {
    expect(features('Introduzione ai sistemi operativi').concepts).not.toContain('ai')
  })
})

describe('syllabusUnits', () => {
  it('skips bibliography and exam sections', () => {
    const units = syllabusUnits(`Contenuti:
- Normalizzazione e forme normali.
Bibliografia:
- Atzeni, Basi di dati.
Modalità d'esame:
- Prova scritta sulle basi di dati.`)
    expect(units).toEqual(['Normalizzazione e forme normali'])
  })

  it('keeps a content line that starts with the word "Testing"', () => {
    expect(syllabusUnits('Contenuti:\n- Testing: test di unità e integrazione continua.')).toHaveLength(1)
  })
})

describe('guessLanguage', () => {
  it('labels Italian and Romanian syllabi', () => {
    expect(guessLanguage('Lo studente acquisirà la capacità di progettare basi di dati per il corso')).toBe('it')
    expect(guessLanguage('Studentii vor invata proiectarea bazelor de date si a interogarilor pentru aplicatii')).toBe('ro')
  })
})

describe('analyse: sample plan', () => {
  const r = analyse(SAMPLE_COURSES)
  const byHome = new Map(r.mappings.map((m) => [m.homeCourseId, m]))

  it('matches Romanian databases to the Italian databases course', () => {
    expect(byHome.get('h-db')?.hostCourseIds).toEqual(['x-bd'])
    expect(byHome.get('h-db')?.risk).toBe('low')
  })

  it('never uses a host course twice', () => {
    const ids = r.mappings.flatMap((m) => m.hostCourseIds)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('respects the host ECTS budget and explains what it left out', () => {
    expect(r.hostEctsSelected).toBeLessThanOrEqual(36)
    expect(r.unmatched.map((u) => u.homeCourseId)).toContain('h-fla')
    expect(r.unmatched.find((u) => u.homeCourseId === 'h-fla')?.reason).toBe('budget')
  })

  it('matches everything when the budget allows it', () => {
    const wide = analyse(SAMPLE_COURSES, { maxHostEcts: 45 })
    expect(wide.unmatched).toHaveLength(0)
    expect(wide.mappings.find((m) => m.homeCourseId === 'h-fla')?.hostCourseIds).toEqual(['x-lpc'])
  })

  it('flags the outcome the host course does not teach', () => {
    const m = scoreMapping(SAMPLE_COURSES, 'h-fla', ['x-lpc'])!
    const turing = m.outcomes.find((o) => o.homeOutcome.includes('Turing'))!
    expect(turing.level).toBe('missing')
    expect(m.risk).toBe('medium')
    expect(m.reasons.some((r) => r.startsWith('Not covered'))).toBe(true)
  })

  it('scores an unrelated pairing as high risk', () => {
    const m = scoreMapping(SAMPLE_COURSES, 'h-db', ['x-ml'])!
    expect(m.risk).toBe('high')
    expect(m.coverage).toBeLessThan(0.3)
  })
})

describe('analyse: rules', () => {
  it('reports a credit gap when the host course is much smaller', () => {
    const cs = [
      course('h', 'home', 'Computer Networks', 6, '- TCP/IP protocols and routing.\n- Socket programming.'),
      course('x', 'host', 'Reti di calcolatori', 3, '- Protocolli TCP/IP e instradamento.\n- Programmazione socket.'),
    ]
    const m = scoreMapping(cs, 'h', ['x'])!
    expect(m.risk).toBe('high')
    expect(m.reasons.some((r) => r.startsWith('Credit gap'))).toBe(true)
  })

  it('combines two host courses when each covers half of a home course', () => {
    const cs = [
      course('h', 'home', 'Systems', 8, '- Operating system processes and scheduling.\n- Virtual memory and paging.\n- TCP/IP protocols and routing.\n- Socket programming for client server.'),
      course('a', 'host', 'Sistemi operativi', 4, '- Processi e schedulazione.\n- Memoria virtuale e paginazione.'),
      course('b', 'host', 'Reti', 4, '- Protocolli TCP/IP e instradamento.\n- Programmazione socket.'),
      course('c', 'host', 'Marketing', 4, '- Marketing strategy and market research.'),
    ]
    const r = analyse(cs)
    expect(r.mappings[0].hostCourseIds.sort()).toEqual(['a', 'b'])
  })

  it('warns when nothing has been added yet', () => {
    expect(analyse([]).warnings.length).toBe(2)
  })
})

describe('analyse: student choices', () => {
  it('keeps a pinned mapping and plans the rest around it', () => {
    const r = analyse(SAMPLE_COURSES, {}, [{ homeCourseId: 'h-dp', hostCourseIds: ['x-is'] }])
    const dp = r.mappings.find((m) => m.homeCourseId === 'h-dp')!
    expect(dp.hostCourseIds).toEqual(['x-is'])
    expect(dp.pinned).toBe(true)
    expect(r.mappings.filter((m) => m.hostCourseIds.includes('x-is'))).toHaveLength(1)
    expect(r.hostEctsSelected).toBeLessThanOrEqual(36)
  })

  it('ignores host courses marked unavailable', () => {
    const cs = SAMPLE_COURSES.map((c) => (c.id === 'x-bd' ? { ...c, unavailable: true } : c))
    const r = analyse(cs)
    expect(r.mappings.flatMap((m) => m.hostCourseIds)).not.toContain('x-bd')
  })

  it('drops a pin that points at a deleted course', () => {
    const r = analyse(SAMPLE_COURSES, {}, [{ homeCourseId: 'h-db', hostCourseIds: ['gone'] }])
    expect(r.mappings.find((m) => m.homeCourseId === 'h-db')?.pinned).toBeUndefined()
  })
})
