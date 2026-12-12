export type Side = 'home' | 'host'

export interface Course {
  id: string
  side: Side
  code?: string
  title: string
  ects: number
  /** ISO 639-1 code of the syllabus language, if known (en, it, ro, ...). */
  language?: string
  /** Raw syllabus text as pasted by the student. */
  syllabus: string
  /**
   * Learning outcomes, one per entry. Filled by the AI extractor (normalised to English)
   * or edited by hand. When empty, the engine derives units from `syllabus`.
   */
  outcomes?: string[]
  /** Where `outcomes` came from, shown to the student and the coordinator. */
  outcomesSource?: 'ai' | 'manual'
  /** Host courses only: not offered this term, full, or a timetable clash. */
  unavailable?: boolean
}

/** A mapping the student fixed by hand. The optimiser plans around it. */
export interface Pin {
  homeCourseId: string
  hostCourseIds: string[]
}

export interface Settings {
  /** ECTS the host programme expects per semester (Erasmus norm: 30). */
  targetEcts: number
  /** Most host ECTS the student is willing to take. */
  maxHostEcts: number
  /** A host group must carry at least this share of the home course's ECTS. */
  ectsTolerance: number
}

export const DEFAULT_SETTINGS: Settings = { targetEcts: 30, maxHostEcts: 36, ectsTolerance: 0.8 }

export type OutcomeLevel = 'covered' | 'partial' | 'missing'

export interface OutcomeMatch {
  homeOutcome: string
  hostOutcome?: string
  hostCourseId?: string
  score: number
  level: OutcomeLevel
  /** Human-readable concepts shared by the two outcomes. */
  shared: string[]
}

export type Risk = 'low' | 'medium' | 'high'

export interface Mapping {
  /** Stable key: home id + sorted host ids. Used for coordinator decisions. */
  key: string
  homeCourseId: string
  hostCourseIds: string[]
  /** 0..1, share of home outcomes covered (partial counts half). */
  coverage: number
  covered: number
  partial: number
  missing: number
  ectsHome: number
  ectsHost: number
  outcomes: OutcomeMatch[]
  risk: Risk
  reasons: string[]
  /** True when the student chose this mapping instead of the suggestion. */
  pinned?: boolean
}

export interface PairScore {
  homeCourseId: string
  hostCourseId: string
  coverage: number
}

export interface Unmatched {
  homeCourseId: string
  /** Why no mapping was chosen for this home course. */
  reason: 'no-candidate' | 'budget' | 'conflict'
  /** The strongest host group the engine found, if any. */
  best?: { hostCourseIds: string[]; coverage: number; ectsHost: number; conflictsWith?: string }
}

export interface PlanResult {
  mappings: Mapping[]
  /** Home courses with no mapping, and why. */
  unmatched: Unmatched[]
  /** Host courses not used in any mapping (candidates for free electives). */
  unusedHost: string[]
  hostEctsSelected: number
  homeEctsTotal: number
  /** Home ECTS in mappings whose risk is not high. */
  homeEctsLikely: number
  pairs: PairScore[]
  warnings: string[]
}
