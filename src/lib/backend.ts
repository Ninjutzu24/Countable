'use client'

import { createClient } from '@aws-amplifygen3/backend-client-js'

type Backend = ReturnType<typeof createClient<any>>

let client: Backend | undefined

/** True when this build was made with an Amplify backend (AMPLIFY_BACKEND_URL set at build). */
export const backendConfigured = Boolean(process.env.AMPLIFY_BACKEND_URL && process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY)

/** One client per page, created on first use in browser code only. */
export function backend(): Backend {
  if (!backendConfigured) throw new Error('BACKEND_NOT_CONFIGURED')
  if (!client) client = createClient(process.env.AMPLIFY_BACKEND_URL!, process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY!)
  return client
}

export interface SessionUser {
  id: string
  email?: string
  name?: string
}

export async function currentUser(): Promise<SessionUser | null> {
  if (!backendConfigured) return null
  const { data } = await backend().auth.getSession()
  const u = data?.session?.user
  return u ? { id: u.id, email: u.email ?? undefined, name: u.name ?? undefined } : null
}

/** The signed-in user's JWT, sent to our own /api routes so they can act as that user. */
export async function accessToken(): Promise<string | null> {
  if (!backendConfigured) return null
  const { data } = await backend().auth.getSession()
  return (data?.session as { access_token?: string } | null)?.access_token ?? null
}

const AUTH_MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: 'That email and password do not match an account.',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'An account with this email already exists. Sign in instead.',
  PASSWORD_TOO_SHORT: 'Use a password of at least 8 characters.',
  EMAIL_NOT_VERIFIED: 'Confirm your email address first. We sent you a new link.',
  INVALID_EMAIL: 'Enter a valid email address.',
}

/** Turn an SDK error into one plain sentence for the page. */
export function explain(error: { code?: string; status?: number; message?: string } | null | undefined): string {
  if (!error) return ''
  if (error.status === 0) return 'Cannot reach the server. Check your connection and try again.'
  if (error.code && AUTH_MESSAGES[error.code]) return AUTH_MESSAGES[error.code]
  if (error.code === 'DB_UNAVAILABLE' || error.code === 'DATABASE_UNAVAILABLE') return 'The database is waking up. Try again in a few seconds.'
  if (error.code === '42501') return 'You do not have access to this. Sign in again.'
  return error.message || 'Something went wrong. Try again.'
}
