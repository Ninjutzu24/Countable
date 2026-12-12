import { lexicon } from './lexicon'

/** Lower-case, strip diacritics, keep letters, digits, '+' and '#'. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[șş]/g, 's')
    .replace(/[țţ]/g, 't')
    .toLowerCase()
    .replace(/[^a-z0-9+#]+/g, ' ')
    .trim()
}

// Function words and syllabus boilerplate in the languages the lexicon covers.
const STOP = new Set(
  `a about above after again all also an and any are as at be been being both but by can could do does
  during each for from had has have how i if in into is it its may more most must no not of on once only or other
  our out over own same should so some such than that the their them then there these they this those through to
  under until up very was we were what when where which while who will with would you your able basic basics
  student students course module lecture lectures lab labs laboratory seminar seminars hours week weeks semester
  knowledge understanding understand understands skills skill ability abilities learn learning learned outcome
  outcomes objective objectives competence competences competencies acquire acquired main fundamental fundamentals
  principles principle concepts concept introduction intro topics topic various different including include
  includes use using used apply applying applied describe explain know known able good well new related
  il lo la i gli le un uno una di da in con su per tra fra e ed o che del dello della dei degli delle al allo
  alla ai agli alle dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle
  come anche piu sono essere ha hanno lo studente studenti corso conoscenze conoscenza capacita competenze
  obiettivi obiettivo modulo lezioni lezione ore saper sapere fornire fornisce acquisire principali elementi
  si de la si cu pe din prin pentru ca care sa se un o al ai ale lui unei unui unor este sunt fi student studentii
  studentul curs cursul cursului cunostinte cunoasterea competente obiective obiectivul disciplina disciplinei
  ore laborator seminar capacitatea insusirea notiuni notiunilor principale elemente fundamentale
  el los las y o en con por para del al es son una unos unas estudiante curso conocimientos
  le les des du et ou en avec pour par sur une est sont etudiant cours connaissances
  der die das und oder in mit fur von zu ist sind ein eine studierende kurs kenntnisse`.split(/\s+/),
)

/** Light, language-agnostic suffix stripping. Good enough for TF-IDF on short outcome lines. */
export function stem(word: string): string {
  if (word.length <= 4) return word
  for (const suf of ['izations', 'ization', 'ational', 'iveness', 'fulness', 'ments', 'ities', 'ment', 'ness', 'ions', 'ing', 'ity', 'ies', 'ion', 'ed', 'es', 's']) {
    if (word.endsWith(suf) && word.length - suf.length >= 4) return word.slice(0, -suf.length)
  }
  return word
}

export interface Features {
  /** Concept ids found in the text. */
  concepts: string[]
  /** Stemmed content words that did not belong to a concept phrase. */
  terms: string[]
}

/** Map text onto lexicon concepts (longest phrase first) and leftover stemmed terms. */
export function features(text: string): Features {
  const tokens = normalize(text).split(' ').filter(Boolean)
  const lex = lexicon()
  const concepts: string[] = []
  const terms: string[] = []
  let i = 0
  outer: while (i < tokens.length) {
    for (const p of lex.byFirst.get(tokens[i]) ?? []) {
      if (p.tokens.length <= tokens.length - i && p.tokens.every((t, k) => t === tokens[i + k])) {
        concepts.push(p.concept)
        i += p.tokens.length
        continue outer
      }
    }
    const t = tokens[i]
    if (!STOP.has(t) && t.length > 2 && !/^\d+$/.test(t)) terms.push(stem(t))
    i++
  }
  return { concepts, terms }
}

const SKIP_SECTION = /^(bibliograf\w*|references?|riferimenti|textbooks?|testi di riferimento|testi|libri|readings?|exams?|examination|esame|esami|modalita d esame|assessment|evaluare|evaluation|valutazione|grading|prerequisites?|prerequisiti|propedeuticita|teaching methods?|metodi didattici|metode de predare|office hours|ricevimento|contact|orar|schedule)\b/

/**
 * Split a pasted syllabus into short units (sentences or bullet lines) that read like
 * learning outcomes or topics. Sections about exams, books and logistics are skipped,
 * because they would make unrelated courses look alike.
 */
export function syllabusUnits(syllabus: string, max = 16): string[] {
  const lines = syllabus.replace(/\r/g, '').split('\n')
  const units: string[] = []
  let skipping = false
  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    const bare = normalize(line.replace(/^[-*•·\d.)\s]+/, ''))
    const looksLikeHeader = line.length < 60 && (/:$/.test(line) || /^#+\s/.test(line) || line === line.toUpperCase())
    if (looksLikeHeader || SKIP_SECTION.test(bare)) {
      skipping = SKIP_SECTION.test(bare)
      if (looksLikeHeader) continue
    }
    if (skipping) continue
    const content = line.replace(/^[-*•·\d.)\s]+/, '').trim()
    for (const s of content.split(/(?<=[.;])\s+(?=[A-ZĂÂÎȘȚÀÈÉÌÒÙ])/)) {
      const t = s.trim().replace(/[.;]$/, '')
      if (t.length < 12) continue
      if (features(t).concepts.length === 0 && features(t).terms.length < 2) continue
      units.push(t.length > 240 ? t.slice(0, 237) + '…' : t)
    }
  }
  return units.slice(0, max)
}

/** The units the engine compares: curated outcomes when present, else syllabus units. */
export function courseUnits(c: { outcomes?: string[]; syllabus: string; title: string }): string[] {
  const curated = (c.outcomes ?? []).map((o) => o.trim()).filter(Boolean)
  if (curated.length) return curated
  const units = syllabusUnits(c.syllabus)
  return units.length ? units : [c.title]
}

/** Very small language guess, only to label syllabi and warn about translation. */
export function guessLanguage(text: string): string | undefined {
  const t = ` ${normalize(text)} `
  const score = (words: string[]) => words.reduce((n, w) => n + (t.split(` ${w} `).length - 1), 0)
  const scores: [string, number][] = [
    ['en', score(['the', 'and', 'of', 'to', 'with', 'students'])],
    ['it', score(['il', 'della', 'delle', 'degli', 'per', 'con', 'studente', 'di'])],
    ['ro', score(['si', 'pentru', 'cu', 'ale', 'studentii', 'de', 'din'])],
    ['es', score(['los', 'las', 'del', 'para', 'con', 'el'])],
    ['fr', score(['les', 'des', 'du', 'pour', 'avec', 'le'])],
    ['de', score(['der', 'die', 'und', 'mit', 'fur', 'das'])],
  ]
  scores.sort((a, b) => b[1] - a[1])
  return scores[0][1] >= 2 ? scores[0][0] : undefined
}
