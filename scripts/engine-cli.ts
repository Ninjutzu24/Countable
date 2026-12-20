// Runs the real Countable matching engine from the command line, for the notebook.
// Input on stdin: {"courses"?: Course[], "settings"?: Partial<Settings>, "pins"?: Pin[]}
// With no courses, the bundled sample plan is used. Output: {"courses", "result"} as JSON.
import { analyse } from '../src/lib/engine'
import { SAMPLE_COURSES } from '../src/lib/sample'

let input = ''
process.stdin.on('data', (d) => (input += d))
process.stdin.on('end', () => {
  const req = input.trim() ? JSON.parse(input) : {}
  const courses = req.courses ?? SAMPLE_COURSES
  const result = analyse(courses, req.settings ?? {}, req.pins ?? [])
  process.stdout.write(JSON.stringify({ courses, result }))
})
