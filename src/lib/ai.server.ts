import 'server-only'
import { createAmazonBedrock } from '@ai-sdk/amazon-bedrock'
import { fromNodeProviderChain } from '@aws-sdk/credential-providers'
import { createClient } from '@aws-amplifygen3/backend-client-js'

/** The model id: pinned by the Bedrock integration (`--arn`), else set with `var set AI_MODEL_ID`. */
export function modelId(): string | undefined {
  return process.env.BEDROCK_MODEL_ID || process.env.AI_MODEL_ID || undefined
}

export function aiConfigured(): boolean {
  return Boolean(modelId() && process.env.BEDROCK_REGION)
}

let provider: ReturnType<typeof createAmazonBedrock> | undefined

export function model() {
  provider ??= createAmazonBedrock({ region: process.env.BEDROCK_REGION, credentialProvider: fromNodeProviderChain() })
  return provider(modelId()!)
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message)
  }
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })
}

export function errorResponse(e: unknown): Response {
  if (e instanceof ApiError) return json({ error: { code: e.code, message: e.message } }, e.status)
  console.error('[ai] unexpected error', e instanceof Error ? e.message : e)
  return json({ error: { code: 'AI_FAILED', message: 'The AI service did not answer. Your plan still works without it; try again in a minute.' } }, 502)
}

/**
 * Charge one AI request to the signed-in user. The database function runs as that user
 * (their JWT), so it fails for anonymous callers and enforces the daily allowance.
 */
export async function chargeUser(request: Request, kind: 'extract' | 'justify'): Promise<number> {
  if (!aiConfigured()) throw new ApiError(503, 'AI_NOT_CONFIGURED', 'AI help is not switched on for this deployment. The matching engine works without it.')
  const url = process.env.AMPLIFY_BACKEND_URL
  const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY
  if (!url || !key) throw new ApiError(503, 'BACKEND_NOT_CONFIGURED', 'Accounts are not set up on this deployment, so AI help is off.')
  const token = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1]
  if (!token) throw new ApiError(401, 'SIGN_IN_REQUIRED', 'Sign in to use AI help. It is free; the daily allowance keeps it that way.')
  const asUser = createClient(url, key, { webTokenProvider: () => token })
  const { data, error } = await asUser.rpc('consume_ai_credit', { p_kind: kind })
  if (error) {
    if (error.code === 'P0001') throw new ApiError(429, 'DAILY_LIMIT', error.message)
    if (error.code === '42501' || (error as { status?: number }).status === 401) {
      throw new ApiError(401, 'SIGN_IN_REQUIRED', 'Your session has ended. Sign in again to use AI help.')
    }
    console.error('[ai] consume_ai_credit failed', error.code, error.message)
    throw new ApiError(503, 'BACKEND_UNAVAILABLE', 'The server could not check your AI allowance. Try again in a minute.')
  }
  return Number(data)
}

export async function readJson<T>(request: Request, maxBytes = 60_000): Promise<T> {
  const text = await request.text()
  if (text.length > maxBytes) throw new ApiError(413, 'TOO_LARGE', 'That text is too long. Paste the learning outcomes section only.')
  try {
    return JSON.parse(text) as T
  } catch {
    throw new ApiError(400, 'BAD_INPUT', 'The request was not valid JSON.')
  }
}
