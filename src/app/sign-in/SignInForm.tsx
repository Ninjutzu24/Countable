'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { backend, backendConfigured, explain } from '@/lib/backend'
import { Spinner } from '@/components/ui'

export function SignInForm() {
  const router = useRouter()
  const params = useSearchParams()
  const raw = params.get('next') ?? '/plans'
  const next = raw.startsWith('/') && !raw.startsWith('//') ? raw : '/plans'
  const [mode, setMode] = useState<'in' | 'up'>('in')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!backendConfigured) {
    return (
      <div className="frame" style={{ paddingBlock: '3rem', maxWidth: 560 }}>
        <h1 style={{ marginBottom: '1rem' }}>Accounts are off on this deployment</h1>
        <p className="muted">
          This copy of CreditBridge runs without a backend. Your plan still works and stays in this browser.{' '}
          <Link href="/plan">Go to your plan</Link>.
        </p>
      </div>
    )
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const auth = backend().auth
    const { error } =
      mode === 'in'
        ? await auth.signIn.email({ email: email.trim(), password })
        : await auth.signUp.email({ email: email.trim(), password, name: name.trim() || email.split('@')[0] })
    setBusy(false)
    if (error) return setError(explain(error))
    router.push(next)
  }

  return (
    <div className="frame" style={{ paddingBlock: 'clamp(2rem, 6vw, 4rem)', display: 'grid', placeItems: 'start center' }}>
      <form onSubmit={submit} className="sheet" style={{ width: 'min(440px, 100%)', padding: '1.75rem', display: 'grid', gap: '1rem' }}>
        <div className="tabs" role="tablist" style={{ marginBottom: '0.25rem' }}>
          <button type="button" role="tab" className="tab" aria-selected={mode === 'in'} onClick={() => setMode('in')}>
            Sign in
          </button>
          <button type="button" role="tab" className="tab" aria-selected={mode === 'up'} onClick={() => setMode('up')}>
            Create an account
          </button>
        </div>
        <p className="small muted">
          {mode === 'in'
            ? 'Your plans, review links and AI help are tied to your account.'
            : 'Free. An account keeps your plans on every device, lets you share them with your coordinator, and turns on AI help.'}
        </p>
        {mode === 'up' && (
          <label className="field">
            Name
            <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
          </label>
        )}
        <label className="field">
          Email
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="field">
          Password {mode === 'up' && <span className="hint">at least 8 characters</span>}
          <input
            type="password"
            autoComplete={mode === 'in' ? 'current-password' : 'new-password'}
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && (
          <p className="notice notice-bad" role="alert">
            {error}
          </p>
        )}
        <button className="btn btn-primary" disabled={busy}>
          {busy ? <Spinner /> : mode === 'in' ? 'Sign in' : 'Create account'}
        </button>
        <p className="xs faint">Your plan in this browser stays here. After signing in, use “Save to my account” on the plan.</p>
      </form>
    </div>
  )
}
