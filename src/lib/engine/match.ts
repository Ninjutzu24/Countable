import { lexicon } from './lexicon'
import { courseUnits, features, normalize } from './text'
import type { Course, Mapping, Pin, Unmatched, OutcomeLevel, OutcomeMatch, PairScore, PlanResult, Risk, Settings } from './types'
import { DEFAULT_SETTINGS } from './types'

/** Similarity at or above which a home outcome counts as covered by a host outcome. */
export const COVERED = 0.45
/** Similarity at or above which it counts as partly covered. */
export const PARTIAL = 0.22
/** A host group must reach this coverage to be offered at all. */
const MIN_COVERAGE = 0.25
const CONCEPT_WEIGHT = 2.2

interface Unit {
  courseId: string
  text: string
  concepts: Set<string>
  vec: Map<string, number>
  norm: number
}

function buildUnits(courses: Course[]): Map<string, Unit[]> {
  const raw: { courseId: string; text: string; feats: string[]; concepts: Set<string> }[] = []
  for (const c of courses) {
    // The title carries signal too ("Basi di Dati"), so it joins every unit's features softly.
    const titleFeats = features(c.title)
    for (const text of courseUnits(c)) {
      const f = features(text)
      const feats = [
        ...f.concepts.map((x) => 'c:' + x),
        ...f.terms.map((x) => 't:' + x),
        ...titleFeats.concepts.map((x) => 'k:' + x),
      ]
      raw.push({ courseId: c.id, text, feats, concepts: new Set(f.concepts) })
    }
  }
  // Inverse document frequency over every unit in the plan.
  const df = new Map<string, number>()
  for (const u of raw) for (const f of new Set(u.feats)) df.set(f, (df.get(f) ?? 0) + 1)
  const n = raw.length || 1
  const byCourse = new Map<string, Unit[]>()
  for (const u of raw) {
    const vec = new Map<string, number>()
    for (const f of u.feats) {
      const w = f.startsWith('c:') ? CONCEPT_WEIGHT : f.startsWith('k:') ? 0.6 : 1
      vec.set(f, (vec.get(f) ?? 0) + w)
    }
    let norm = 0
    for (const [f, tf] of vec) {
      const idf = Math.log(1 + n / (df.get(f) ?? 1))
      const w = tf * idf
      vec.set(f, w)
      norm += w * w
    }
    const unit: Unit = { courseId: u.courseId, text: u.text, concepts: u.concepts, vec, norm: Math.sqrt(norm) || 1 }
    const list = byCourse.get(u.courseId) ?? []
    list.push(unit)
    byCourse.set(u.courseId, list)
  }
  return byCourse
}

function cosine(a: Unit, b: Unit): number {
  let dot = 0
  const [small, big] = a.vec.size < b.vec.size ? [a.vec, b.vec] : [b.vec, a.vec]
  for (const [f, w] of small) {
    // Title concepts ('k:') only meet unit concepts of the same id, never each other alone.
    const v = big.get(f) ?? (f.startsWith('k:') ? big.get('c:' + f.slice(2)) : f.startsWith('c:') ? big.get('k:' + f.slice(2)) : undefined)
    if (v) dot += w * v * (f.startsWith('k:') || !big.has(f) ? 0.5 : 1)
  }
  return dot / (a.norm * b.norm)
}

function level(score: number): OutcomeLevel {
  return score >= COVERED ? 'covered' : score >= PARTIAL ? 'partial' : 'missing'
}

function sharedLabels(a: Unit, b: Unit): string[] {
  const label = lexicon().label
  const out: string[] = []
  for (const c of a.concepts) if (b.concepts.has(c)) out.push(label.get(c) ?? c)
  if (out.length) return out
  // Fall back to shared stemmed words, which is what made the match.
  for (const f of a.vec.keys()) if (f.startsWith('t:') && b.vec.has(f)) out.push(f.slice(2))
  return out.slice(0, 3)
}

interface GroupEval {
  outcomes: OutcomeMatch[]
  coverage: number
  /** Continuous score used for ranking: mean of min(1, sim / COVERED). */
  strength: number
  covered: number
  partial: number
  missing: number
  /** Host course ids that supply the best match for at least one outcome. */
  contributors: Set<string>
}

function evalGroup(homeUnits: Unit[], hostIds: string[], units: Map<string, Unit[]>): GroupEval {
  const hostUnits = hostIds.flatMap((id) => units.get(id) ?? [])
  const outcomes: OutcomeMatch[] = []
  const contributors = new Set<string>()
  let strength = 0
  for (const hu of homeUnits) {
    let best: Unit | undefined
    let bestScore = 0
    for (const xu of hostUnits) {
      const s = cosine(hu, xu)
      if (s > bestScore) {
        bestScore = s
        best = xu
      }
    }
    const lv = level(bestScore)
    if (best && lv !== 'missing') contributors.add(best.courseId)
    strength += Math.min(1, bestScore / COVERED)
    outcomes.push({
      homeOutcome: hu.text,
      hostOutcome: lv === 'missing' ? undefined : best?.text,
      hostCourseId: lv === 'missing' ? undefined : best?.courseId,
      score: Math.round(bestScore * 1000) / 1000,
      level: lv,
      shared: best && lv !== 'missing' ? sharedLabels(hu, best) : [],
    })
  }
  const covered = outcomes.filter((o) => o.level === 'covered').length
  const partial = outcomes.filter((o) => o.level === 'partial').length
  const total = outcomes.length || 1
  return {
    outcomes,
    coverage: (covered + partial * 0.5) / total,
    strength: strength / total,
    covered,
    partial,
    missing: total - covered - partial,
    contributors,
  }
}

const INTRO = /\b(intro|introduction|introductory|introduzione|fondamenti|elementi di|introducere|bazele|basics|fundamentals of|principles of|i)\b/
const ADVANCED = /\b(advanced|avanzat[oaie]|avansat[ae]?|ii|2|graduate|magistrale|master)\b/

function riskFor(home: Course, hosts: Course[], g: GroupEval, s: Settings): { risk: Risk; reasons: string[] } {
  const reasons: string[] = []
  const hostEcts = hosts.reduce((n, c) => n + c.ects, 0)
  const ectsOk = hostEcts >= home.ects * s.ectsTolerance - 1e-9
  const total = g.outcomes.length
  reasons.push(
    g.partial
      ? `${g.covered} of ${total} learning outcomes covered, ${g.partial} partly.`
      : `${g.covered} of ${total} learning outcomes covered.`,
  )
  for (const m of g.outcomes.filter((o) => o.level === 'missing').slice(0, 2)) {
    reasons.push(`Not covered: “${m.homeOutcome.length > 90 ? m.homeOutcome.slice(0, 87) + '…' : m.homeOutcome}”`)
  }
  if (g.missing > 2) reasons.push(`${g.missing - 2} more outcome${g.missing - 2 === 1 ? '' : 's'} not covered.`)
  reasons.push(
    ectsOk
      ? `Credits: ${fmt(hostEcts)} ECTS abroad for ${fmt(home.ects)} ECTS at home.`
      : `Credit gap: ${fmt(hostEcts)} ECTS abroad is below ${Math.round(s.ectsTolerance * 100)}% of the ${fmt(home.ects)} ECTS at home.`,
  )
  if (hosts.length > 1) reasons.push(`Combines ${hosts.length} host courses: list all of them in Table A.`)
  let levelGap = false
  const homeTitle = normalize(home.title)
  if (ADVANCED.test(homeTitle) && hosts.every((h) => INTRO.test(normalize(h.title)) && !ADVANCED.test(normalize(h.title)))) {
    levelGap = true
    reasons.push('Level gap: the home course looks advanced, the host course introductory.')
  }
  let risk: Risk
  if (!ectsOk || g.coverage < 0.5) risk = 'high'
  else if (g.coverage >= 0.75 && g.missing === 0 && !levelGap) risk = 'low'
  else risk = 'medium'
  return { risk, reasons }
}

export function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
}

export function mappingKey(homeId: string, hostIds: string[]): string {
  return `${homeId}=>${[...hostIds].sort().join('+')}`
}

interface Option {
  hostIds: string[]
  ects: number
  value: number
  g: GroupEval
}

/**
 * Score every home/host pair, build candidate host groups (single courses and pairs that
 * add real coverage), then pick the combination that recognises the most home credits
 * without reusing a host course or exceeding the host ECTS budget.
 */
export function analyse(courses: Course[], settings: Partial<Settings> = {}, pins: Pin[] = []): PlanResult {
  const s = { ...DEFAULT_SETTINGS, ...settings }
  const home = courses.filter((c) => c.side === 'home' && c.ects > 0)
  const host = courses.filter((c) => c.side === 'host' && c.ects > 0 && !c.unavailable)
  const byId = new Map(courses.map((c) => [c.id, c]))
  const hostIds = new Set(host.map((c) => c.id))
  const homeIds = new Set(home.map((c) => c.id))
  // Keep only pins that still point at existing courses, and never two pins on one host course.
  const pinTaken = new Set<string>()
  const validPins = pins.filter((p) => {
    if (!homeIds.has(p.homeCourseId) || !p.hostCourseIds.length) return false
    if (p.hostCourseIds.some((id) => !hostIds.has(id) || pinTaken.has(id))) return false
    p.hostCourseIds.forEach((id) => pinTaken.add(id))
    return true
  })
  const pinnedHome = new Set(validPins.map((p) => p.homeCourseId))
  const warnings: string[] = []
  if (!home.length) warnings.push('Add the home courses you need recognised.')
  if (!host.length) warnings.push('Add the courses you could take abroad.')

  const units = buildUnits([...home, ...host])
  const pairs: PairScore[] = []
  const options = new Map<string, Option[]>()

  for (const h of home) {
    const hu = units.get(h.id) ?? []
    const singles: Option[] = []
    for (const x of host) {
      const g = evalGroup(hu, [x.id], units)
      pairs.push({ homeCourseId: h.id, hostCourseId: x.id, coverage: Math.round(g.coverage * 1000) / 1000 })
      singles.push({ hostIds: [x.id], ects: x.ects, value: value(h, [x], g, s), g })
    }
    singles.sort((a, b) => b.g.strength - a.g.strength)
    const opts = singles.filter((o) => o.g.coverage >= MIN_COVERAGE)
    // Two host courses together can cover one home course that neither covers alone.
    const top = singles.slice(0, 6)
    for (let i = 0; i < top.length; i++) {
      for (let j = i + 1; j < top.length; j++) {
        const ids = [top[i].hostIds[0], top[j].hostIds[0]]
        const g = evalGroup(hu, ids, units)
        const bestSingle = Math.max(top[i].g.coverage, top[j].g.coverage)
        if (g.coverage >= MIN_COVERAGE && g.coverage >= bestSingle + 0.15 && g.contributors.size === 2) {
          const hs = ids.map((id) => byId.get(id)!)
          opts.push({ hostIds: ids, ects: hs.reduce((n, c) => n + c.ects, 0), value: value(h, hs, g, s), g })
        }
      }
    }
    opts.sort((a, b) => b.value - a.value)
    options.set(h.id, opts.slice(0, 6))
  }

  const pinnedEcts = [...pinTaken].reduce((n, id) => n + (byId.get(id)?.ects ?? 0), 0)
  const freeOptions = new Map(
    [...options].map(([k, v]) => [k, v.filter((o) => !o.hostIds.some((id) => pinTaken.has(id)))]),
  )
  const chosen = optimise(home.filter((h) => !pinnedHome.has(h.id)), freeOptions, Math.max(0, s.maxHostEcts - pinnedEcts))
  for (const p of validPins) {
    const g = evalGroup(units.get(p.homeCourseId) ?? [], p.hostCourseIds, units)
    const hs = p.hostCourseIds.map((id) => byId.get(id)!)
    chosen.set(p.homeCourseId, { hostIds: p.hostCourseIds, ects: hs.reduce((n, c) => n + c.ects, 0), value: 0, g })
  }

  const mappings: Mapping[] = []
  for (const h of home) {
    const o = chosen.get(h.id)
    if (!o) continue
    const hs = o.hostIds.map((id) => byId.get(id)!)
    const { risk, reasons } = riskFor(h, hs, o.g, s)
    mappings.push({
      key: mappingKey(h.id, o.hostIds),
      homeCourseId: h.id,
      hostCourseIds: o.hostIds,
      coverage: Math.round(o.g.coverage * 100) / 100,
      covered: o.g.covered,
      partial: o.g.partial,
      missing: o.g.missing,
      ectsHome: h.ects,
      ectsHost: o.ects,
      outcomes: o.g.outcomes,
      risk,
      reasons,
      pinned: pinnedHome.has(h.id) || undefined,
    })
  }
  const used = new Set(mappings.flatMap((m) => m.hostCourseIds))
  const hostEctsSelected = host.filter((c) => used.has(c.id)).reduce((n, c) => n + c.ects, 0)
  const homeEctsTotal = home.reduce((n, c) => n + c.ects, 0)
  const homeEctsLikely = mappings.filter((m) => m.risk !== 'high').reduce((n, m) => n + m.ectsHome, 0)
  const unusedHost = host.filter((c) => !used.has(c.id)).map((c) => c.id)
  if (pinnedEcts > s.maxHostEcts) warnings.push(`The courses you chose by hand already add up to ${fmt(pinnedEcts)} ECTS, above your limit of ${fmt(s.maxHostEcts)}.`)
  if (home.length && host.length && hostEctsSelected < s.targetEcts) {
    warnings.push(
      `The matched host courses add up to ${fmt(hostEctsSelected)} ECTS; your host programme expects about ${fmt(s.targetEcts)}. Fill the gap with electives from the unused host courses, and ask your coordinator how they will be recognised.`,
    )
  }
  const unmatched: Unmatched[] = home
    .filter((c) => !chosen.has(c.id))
    .map((c) => {
      const best = options.get(c.id)?.[0]
      if (!best) return { homeCourseId: c.id, reason: 'no-candidate' as const }
      const owner = mappings.find((m) => m.hostCourseIds.some((id) => best.hostIds.includes(id)))
      return {
        homeCourseId: c.id,
        reason: owner ? ('conflict' as const) : ('budget' as const),
        best: {
          hostCourseIds: best.hostIds,
          coverage: Math.round(best.g.coverage * 100) / 100,
          ectsHost: best.ects,
          conflictsWith: owner?.homeCourseId,
        },
      }
    })
  return {
    mappings,
    unmatched,
    unusedHost,
    hostEctsSelected,
    homeEctsTotal,
    homeEctsLikely,
    pairs,
    warnings,
  }
}

function value(home: Course, hosts: Course[], g: GroupEval, s: Settings): number {
  const hostEcts = hosts.reduce((n, c) => n + c.ects, 0)
  const ectsFactor = hostEcts >= home.ects * s.ectsTolerance ? 1 : 0.45
  // Prefer fewer host credits for the same recognition, so the budget stretches further.
  const thrift = 1 - Math.max(0, hostEcts - home.ects) * 0.01
  return home.ects * (0.7 * g.coverage + 0.3 * g.strength) * ectsFactor * thrift
}

/** Branch and bound over home courses: each takes one option or none. */
function optimise(home: Course[], options: Map<string, Option[]>, budget: number): Map<string, Option> {
  const order = [...home].sort((a, b) => (options.get(b.id)?.[0]?.value ?? 0) - (options.get(a.id)?.[0]?.value ?? 0))
  const bestRest: number[] = new Array(order.length + 1).fill(0)
  for (let i = order.length - 1; i >= 0; i--) bestRest[i] = bestRest[i + 1] + (options.get(order[i].id)?.[0]?.value ?? 0)

  let best = { value: -1, pick: new Map<string, Option>() }
  const pick = new Map<string, Option>()
  const usedHost = new Set<string>()
  let nodes = 0
  const NODE_LIMIT = 400_000

  function dfs(i: number, val: number, spent: number) {
    if (++nodes > NODE_LIMIT) return
    if (val + bestRest[i] <= best.value + 1e-9) return
    if (i === order.length) {
      best = { value: val, pick: new Map(pick) }
      return
    }
    const h = order[i]
    for (const o of options.get(h.id) ?? []) {
      if (spent + o.ects > budget) continue
      if (o.hostIds.some((id) => usedHost.has(id))) continue
      o.hostIds.forEach((id) => usedHost.add(id))
      pick.set(h.id, o)
      dfs(i + 1, val + o.value, spent + o.ects)
      pick.delete(h.id)
      o.hostIds.forEach((id) => usedHost.delete(id))
    }
    dfs(i + 1, val, spent)
  }
  dfs(0, 0, 0)
  return best.pick
}

/** Score one explicit mapping, for when the student overrides the suggestion. */
export function scoreMapping(courses: Course[], homeId: string, hostIds: string[], settings: Partial<Settings> = {}): Mapping | undefined {
  const s = { ...DEFAULT_SETTINGS, ...settings }
  const byId = new Map(courses.map((c) => [c.id, c]))
  const h = byId.get(homeId)
  const hs = hostIds.map((id) => byId.get(id)).filter((c): c is Course => !!c)
  if (!h || !hs.length) return undefined
  const units = buildUnits(courses.filter((c) => c.ects > 0))
  const g = evalGroup(units.get(h.id) ?? [], hs.map((c) => c.id), units)
  const { risk, reasons } = riskFor(h, hs, g, s)
  return {
    key: mappingKey(h.id, hs.map((c) => c.id)),
    homeCourseId: h.id,
    hostCourseIds: hs.map((c) => c.id),
    coverage: Math.round(g.coverage * 100) / 100,
    covered: g.covered,
    partial: g.partial,
    missing: g.missing,
    ectsHome: h.ects,
    ectsHost: hs.reduce((n, c) => n + c.ects, 0),
    outcomes: g.outcomes,
    risk,
    reasons,
  }
}
