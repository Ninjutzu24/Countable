import type { NextConfig } from 'next'

const backendUrl = process.env.AMPLIFY_BACKEND_URL ?? ''
const backendOrigin = (() => {
  try {
    return backendUrl ? new URL(backendUrl).origin : ''
  } catch {
    return ''
  }
})()

// The page talks to the Amplify backend (another origin) and to its own /api routes.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  `connect-src 'self'${backendOrigin ? ' ' + backendOrigin : ''}${process.env.NODE_ENV === 'development' ? ' http://localhost:* ws://localhost:*' : ''}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const config: NextConfig = {
  // Inlined into the browser bundle at build time. Both are safe to ship: the publishable key
  // only grants `anon`, and every table is protected by row level security.
  env: {
    AMPLIFY_BACKEND_URL: process.env.AMPLIFY_BACKEND_URL ?? '',
    AMPLIFY_BACKEND_PUBLISHABLE_KEY: process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? '',
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default config
