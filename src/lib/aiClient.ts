'use client'

import { accessToken } from './backend'

export interface AiError {
  code: string
  message: string
}

/** Call one of our /api/ai routes as the signed-in user. Never throws. */
export async function callAi<T>(path: '/api/ai/extract' | '/api/ai/justify', body: unknown): Promise<{ data?: T & { remaining?: number }; error?: AiError }> {
  const token = await accessToken().catch(() => null)
  if (!token) return { error: { code: 'SIGN_IN_REQUIRED', message: 'Sign in to use AI help.' } }
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) return { error: json.error ?? { code: String(res.status), message: 'The AI request failed. Try again.' } }
    return { data: json as T & { remaining?: number } }
  } catch {
    return { error: { code: 'NETWORK', message: 'Cannot reach the server. Check your connection and try again.' } }
  }
}
