import { createClient } from '@aws-amplifygen3/backend-client-js'
import { aiConfigured } from '@/lib/ai.server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * Liveness check. It also runs one tiny database query, which counts as use of the backend,
 * so the scheduled keep-alive workflow stops the free plan from pausing an idle backend.
 */
export async function GET() {
  const started = Date.now()
  const url = process.env.AMPLIFY_BACKEND_URL
  const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY
  let database: 'ok' | 'unavailable' | 'not-configured' = 'not-configured'
  if (url && key) {
    const { error } = await createClient(url, key).rpc('get_shared_plan', { p_token: 'health-check-'.padEnd(40, '0') })
    database = error ? 'unavailable' : 'ok'
  }
  return new Response(JSON.stringify({ status: 'ok', database, ai: aiConfigured() ? 'on' : 'off', ms: Date.now() - started }), {
    status: database === 'unavailable' ? 503 : 200,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  })
}
