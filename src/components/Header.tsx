'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { backend, backendConfigured, currentUser, type SessionUser } from '@/lib/backend'

export function Mark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--pen)" />
      <path d="M5 22c4-9 18-9 22 0" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8 17.4V24M16 14.6V24M24 17.4V24" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function Header() {
  const path = usePathname()
  const router = useRouter()
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined)

  useEffect(() => {
    let live = true
    currentUser()
      .then((u) => live && setUser(u))
      .catch(() => live && setUser(null))
    return () => {
      live = false
    }
  }, [path])

  if (path?.startsWith('/review/')) {
    return (
      <header className="topbar no-print">
        <div className="frame topbar-inner">
          <span className="wordmark">
            <Mark /> CreditBridge
          </span>
          <span className="small muted">Coordinator review</span>
        </div>
      </header>
    )
  }

  async function signOut() {
    await backend().auth.signOut()
    setUser(null)
    router.push('/')
  }

  return (
    <header className="topbar no-print">
      <div className="frame topbar-inner">
        <Link href="/" className="wordmark">
          <Mark /> CreditBridge
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/plans" aria-current={path === '/plans' ? 'page' : undefined}>
            Your plans
          </Link>
          {backendConfigured &&
            (user === undefined ? null : user ? (
              <>
                <span className="faint" title={user.email}>
                  {user.name || user.email}
                </span>
                <button className="btn btn-sm" onClick={signOut}>
                  Sign out
                </button>
              </>
            ) : (
              <Link className="btn btn-sm" href={`/sign-in?next=${encodeURIComponent(path ?? '/plans')}`}>
                Sign in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  )
}
