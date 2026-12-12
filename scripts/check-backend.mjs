// End-to-end check of the backend through the real SDK: sign-up, row level security,
// review links and the AI allowance. Run it against the LOCAL stack or PREVIEW only:
// it creates two test users, which you delete afterwards (it prints their emails).
//
//   AMPLIFY_BACKEND_URL=<url> AMPLIFY_BACKEND_PUBLISHABLE_KEY=<key> \
//   CHECK_PASSWORD="$(openssl rand -base64 18)" node scripts/check-backend.mjs
import { createHash, randomBytes } from 'node:crypto'
import { createClientFromEnv } from '@aws-amplifygen3/backend-client-js'

const password = process.env.CHECK_PASSWORD
if (!password) throw new Error('Set CHECK_PASSWORD to a throwaway password.')

let failures = 0
function check(name, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ` (${detail})` : ''}`)
  if (!ok) failures++
}

async function user(tag) {
  const backend = createClientFromEnv()
  const email = `check-${tag}-${Date.now()}@example.com`
  console.log('test user:', email)
  for (const r of [await backend.auth.signUp.email({ email, password, name: tag }), await backend.auth.signIn.email({ email, password })]) {
    if (r.error) throw new Error(`${tag}: ${r.error.code} ${r.error.message}`)
  }
  return backend
}

const a = await user('a')
const b = await user('b')
const anon = createClientFromEnv()

const ins = await a.from('plans').insert({ title: 'Check plan', data: { courses: [] } }).select('id').single()
check('owner can create a plan', !ins.error, ins.error?.message)
const planId = ins.data?.id

try {
  check('owner reads own plan', (await a.from('plans').select('id').eq('id', planId)).data?.length === 1)
  check('other user cannot read it', ((await b.from('plans').select('id').eq('id', planId)).data ?? []).length === 0)
  const anonRead = await anon.from('plans').select('id')
  check('anonymous visitor cannot read plans', !!anonRead.error || (anonRead.data ?? []).length === 0)
  const hijack = await b.from('plans').update({ title: 'hacked' }).eq('id', planId).select()
  check('other user cannot edit it', (hijack.data ?? []).length === 0)

  const token = randomBytes(32).toString('base64url')
  const hash = createHash('sha256').update(token).digest('hex')
  const link = await a.from('share_links').insert({ plan_id: planId, token_hash: hash, label: 'check' })
  check('owner can create a review link', !link.error, link.error?.message)
  const steal = await b.from('share_links').insert({ plan_id: planId, token_hash: createHash('sha256').update('x' + token).digest('hex') })
  check('other user cannot create a link to it', !!steal.error)

  const shared = await anon.rpc('get_shared_plan', { p_token: token })
  check('coordinator opens the plan with the token', shared.data?.title === 'Check plan', shared.error?.message)
  const wrong = await anon.rpc('get_shared_plan', { p_token: randomBytes(32).toString('base64url') })
  check('a wrong token returns nothing', wrong.data === null && !wrong.error)
  const review = await anon.rpc('submit_review', { p_token: token, p_mapping_key: 'h=>x', p_decision: 'approved', p_note: 'ok', p_reviewer_name: 'Check' })
  check('coordinator records a decision', !review.error, review.error?.message)
  check('owner sees the decision', (await a.from('reviews').select('id').eq('plan_id', planId)).data?.length === 1)
  check('other user does not', ((await b.from('reviews').select('id')).data ?? []).length === 0)

  const credit = await a.rpc('consume_ai_credit', { p_kind: 'extract' })
  check('signed-in user gets AI allowance', typeof credit.data === 'number', credit.error?.message)
  const anonCredit = await anon.rpc('consume_ai_credit', { p_kind: 'extract' })
  check('anonymous visitor gets none', !!anonCredit.error)
} finally {
  if (planId) await a.from('plans').delete().eq('id', planId)
}

console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed. Now delete the two test users printed above.')
process.exitCode = failures ? 1 : 0
