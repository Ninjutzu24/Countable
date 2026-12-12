/**
 * Applies migrations/ to a real Postgres (PGlite) with a stand-in for the platform's `auth`
 * schema, then checks the row level security and the token-checked review functions as the
 * `anon` and `authenticated` roles. The Amplify local stack is the source of truth; this
 * test catches policy mistakes without Docker or an AWS account.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createHash, randomBytes } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'
import { beforeAll, describe, expect, it } from 'vitest'

const db = new PGlite()

const PLATFORM_STUB = `
  create role anon nologin;
  create role authenticated nologin;
  create schema auth;
  create table auth."user" (id text primary key, email text);
  create function auth.uid() returns text language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '') $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  grant usage on schema public to anon, authenticated;
  insert into auth."user" (id, email) values ('alice', 'alice@example.com'), ('bob', 'bob@example.com');
`

async function as(role: 'anon' | 'authenticated' | 'postgres', sub: string | null, sql: string, params: unknown[] = []) {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub', '${sub ?? ''}', false);`)
  if (role !== 'postgres') await db.exec(`set role ${role};`)
  try {
    return await db.query<Record<string, unknown>>(sql, params)
  } finally {
    await db.exec('reset role;')
  }
}

const token = randomBytes(32).toString('base64url')
const tokenHash = createHash('sha256').update(token).digest('hex')
let alicePlan = ''

beforeAll(async () => {
  await db.exec(PLATFORM_STUB)
  const dir = join(__dirname, '..', 'migrations')
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) {
    expect(f).toMatch(/^\d{14}_[a-z0-9_]+\.sql$/)
    await db.exec(readFileSync(join(dir, f), 'utf8'))
  }
  const r = await as('authenticated', 'alice', `insert into public.plans (title, data) values ('Spring in Salerno', '{"courses":[]}') returning id`)
  alicePlan = String(r.rows[0].id)
})

describe('plans', () => {
  it('lets the owner read their plan and nobody else', async () => {
    expect((await as('authenticated', 'alice', 'select id from public.plans')).rows).toHaveLength(1)
    expect((await as('authenticated', 'bob', 'select id from public.plans')).rows).toHaveLength(0)
  })

  it('refuses anonymous reads', async () => {
    await expect(as('anon', null, 'select id from public.plans')).rejects.toThrow(/permission denied/)
  })

  it('stops another user from editing or deleting the plan', async () => {
    await as('authenticated', 'bob', `update public.plans set title = 'hacked' where id = $1`, [alicePlan])
    await as('authenticated', 'bob', `delete from public.plans where id = $1`, [alicePlan])
    const r = await as('postgres', null, 'select title from public.plans where id = $1', [alicePlan])
    expect(r.rows[0].title).toBe('Spring in Salerno')
  })

  it('refuses a row created for someone else', async () => {
    await expect(as('authenticated', 'bob', `insert into public.plans (title, owner_id) values ('x', 'alice')`)).rejects.toThrow(/row-level security/)
  })

  it('touches updated_at on update', async () => {
    await db.exec(`alter table public.plans disable trigger plans_touch_updated_at; update public.plans set updated_at = now() - interval '1 hour'; alter table public.plans enable trigger plans_touch_updated_at;`)
    await as('authenticated', 'alice', `update public.plans set term = 'Spring 2027' where id = $1`, [alicePlan])
    const r = await as('postgres', null, `select updated_at > now() - interval '1 minute' as fresh from public.plans where id = $1`, [alicePlan])
    expect(r.rows[0].fresh).toBe(true)
  })
})

describe('share links and coordinator reviews', () => {
  beforeAll(async () => {
    await as('authenticated', 'alice', `insert into public.share_links (plan_id, token_hash, label) values ($1, $2, 'Prof. coordinator')`, [alicePlan, tokenHash])
  })

  it('stops a user from sharing a plan they do not own', async () => {
    const other = createHash('sha256').update('x'.repeat(40)).digest('hex')
    await expect(as('authenticated', 'bob', `insert into public.share_links (plan_id, token_hash) values ($1, $2)`, [alicePlan, other])).rejects.toThrow(/row-level security/)
  })

  it('serves the shared plan to an anonymous coordinator with the right token only', async () => {
    const ok = await as('anon', null, 'select public.get_shared_plan($1) as p', [token])
    expect((ok.rows[0].p as { title: string }).title).toBe('Spring in Salerno')
    const bad = await as('anon', null, 'select public.get_shared_plan($1) as p', [randomBytes(32).toString('base64url')])
    expect(bad.rows[0].p).toBeNull()
  })

  it('records a decision through the token and shows it to the owner only', async () => {
    await as('anon', null, `select public.submit_review($1, 'h-db=>x-bd', 'approved', 'Matches our syllabus.', 'Dr. Rossi')`, [token])
    const owner = await as('authenticated', 'alice', 'select decision, reviewer_name from public.reviews')
    expect(owner.rows).toEqual([{ decision: 'approved', reviewer_name: 'Dr. Rossi' }])
    expect((await as('authenticated', 'bob', 'select id from public.reviews')).rows).toHaveLength(0)
    const shared = await as('anon', null, 'select public.get_shared_plan($1) as p', [token])
    expect((shared.rows[0].p as { reviews: unknown[] }).reviews).toHaveLength(1)
  })

  it('refuses decisions with a wrong token or an unknown decision', async () => {
    await expect(as('anon', null, `select public.submit_review($1, 'k', 'approved')`, ['y'.repeat(43)])).rejects.toThrow(/not valid/)
    await expect(as('anon', null, `select public.submit_review($1, 'k', 'yes')`, [token])).rejects.toThrow(/check constraint/)
  })

  it('refuses direct writes to reviews and direct calls to the private functions', async () => {
    await expect(as('authenticated', 'alice', `insert into public.reviews (plan_id, share_link_id, mapping_key, decision) select plan_id, id, 'k', 'approved' from public.share_links`)).rejects.toThrow(/permission denied/)
    await expect(as('anon', null, 'select * from public.share_links')).rejects.toThrow(/permission denied/)
  })

  it('stops serving a revoked link', async () => {
    await as('authenticated', 'alice', `update public.share_links set revoked_at = now() where plan_id = $1`, [alicePlan])
    const r = await as('anon', null, 'select public.get_shared_plan($1) as p', [token])
    expect(r.rows[0].p).toBeNull()
  })
})

describe('AI allowance', () => {
  it('refuses anonymous callers', async () => {
    await expect(as('anon', null, `select public.consume_ai_credit('extract')`)).rejects.toThrow(/permission denied/)
  })

  it('counts down and stops at the daily limit', async () => {
    const first = await as('authenticated', 'bob', `select public.consume_ai_credit('extract') as left`)
    expect(first.rows[0].left).toBe(59)
    await as('postgres', null, `insert into public.ai_usage (owner_id, kind) select 'bob', 'extract' from generate_series(1, 59)`)
    await expect(as('authenticated', 'bob', `select public.consume_ai_credit('justify')`)).rejects.toThrow(/allowance/)
    const alice = await as('authenticated', 'alice', `select public.consume_ai_credit('justify') as left`)
    expect(alice.rows[0].left).toBe(59)
  })
})
