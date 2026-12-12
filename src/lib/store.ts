'use client'

import type { Course, Pin, Settings } from './engine/types'
import { DEFAULT_SETTINGS } from './engine/types'
import { backend } from './backend'
import { SAMPLE_COURSES, SAMPLE_META } from './sample'

export interface PlanDoc {
  id: string
  /** 'guest' plans live in this browser only; 'cloud' plans are rows in public.plans. */
  where: 'guest' | 'cloud'
  title: string
  homeInstitution: string
  hostInstitution: string
  term: string
  courses: Course[]
  settings: Settings
  pins: Pin[]
  /** AI-written justifications, keyed by mapping key. */
  notes: Record<string, Justification>
  updatedAt: string
}

export interface Justification {
  summary: string
  concerns: string[]
  suggestion: string
  createdAt: string
}

export interface Review {
  mapping_key: string
  decision: 'approved' | 'changes_requested' | 'comment'
  note: string
  reviewer_name: string
  created_at: string
}

const GUEST_KEY = 'creditbridge.guest.v1'

export function newId(prefix = 'c'): string {
  const a = new Uint8Array(6)
  crypto.getRandomValues(a)
  return prefix + '-' + Array.from(a, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 10)
}

export function samplePlan(): PlanDoc {
  return {
    id: 'guest',
    where: 'guest',
    title: SAMPLE_META.title,
    homeInstitution: SAMPLE_META.homeInstitution,
    hostInstitution: SAMPLE_META.hostInstitution,
    term: SAMPLE_META.term,
    courses: structuredClone(SAMPLE_COURSES),
    settings: { ...DEFAULT_SETTINGS },
    pins: [],
    notes: {},
    updatedAt: new Date().toISOString(),
  }
}

export function emptyPlan(where: PlanDoc['where'] = 'guest'): PlanDoc {
  return {
    id: where === 'guest' ? 'guest' : '',
    where,
    title: 'My exchange semester',
    homeInstitution: '',
    hostInstitution: '',
    term: '',
    courses: [],
    settings: { ...DEFAULT_SETTINGS },
    pins: [],
    notes: {},
    updatedAt: new Date().toISOString(),
  }
}

// ── Guest plan: this browser only ──────────────────────────────────

export function loadGuest(): PlanDoc | null {
  try {
    const raw = localStorage.getItem(GUEST_KEY)
    if (!raw) return null
    return normalisePlan({ ...JSON.parse(raw), where: 'guest', id: 'guest' })
  } catch {
    return null
  }
}

export function saveGuest(p: PlanDoc): void {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify({ ...p, updatedAt: new Date().toISOString() }))
  } catch {
    // Storage full or blocked (private mode): the plan stays in memory for this visit.
  }
}

export function clearGuest(): void {
  try {
    localStorage.removeItem(GUEST_KEY)
  } catch {}
}

/** Fill in anything an older or hand-edited document lacks. */
export function normalisePlan(p: Partial<PlanDoc>): PlanDoc {
  const base = emptyPlan(p.where ?? 'guest')
  return {
    ...base,
    ...p,
    courses: Array.isArray(p.courses) ? p.courses.filter((c) => c && typeof c.id === 'string') : [],
    settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) },
    pins: Array.isArray(p.pins) ? p.pins : [],
    notes: p.notes && typeof p.notes === 'object' ? p.notes : {},
  } as PlanDoc
}

// ── Cloud plans: rows in public.plans, protected by RLS ───────────────

interface PlanRow {
  id: string
  title: string
  home_institution: string
  host_institution: string
  term: string
  data: { courses?: Course[]; settings?: Settings; pins?: Pin[]; notes?: PlanDoc['notes'] }
  updated_at: string
}

function fromRow(r: PlanRow): PlanDoc {
  return normalisePlan({
    id: r.id,
    where: 'cloud',
    title: r.title,
    homeInstitution: r.home_institution,
    hostInstitution: r.host_institution,
    term: r.term,
    courses: r.data?.courses,
    settings: r.data?.settings,
    pins: r.data?.pins,
    notes: r.data?.notes,
    updatedAt: r.updated_at,
  })
}

function toRow(p: PlanDoc) {
  return {
    title: p.title.trim().slice(0, 120) || 'Untitled plan',
    home_institution: p.homeInstitution.slice(0, 200),
    host_institution: p.hostInstitution.slice(0, 200),
    term: p.term.slice(0, 60),
    data: { courses: p.courses, settings: p.settings, pins: p.pins, notes: p.notes, version: 1 },
  }
}

export interface PlanSummary {
  id: string
  title: string
  host_institution: string
  term: string
  updated_at: string
}

export async function listPlans(): Promise<{ data: PlanSummary[]; error?: { code?: string; message?: string } }> {
  const { data, error } = await backend()
    .from('plans')
    .select('id, title, host_institution, term, updated_at')
    .order('updated_at', { ascending: false })
  return { data: (data as PlanSummary[] | null) ?? [], error: error ?? undefined }
}

export async function loadPlan(id: string) {
  const { data, error } = await backend()
    .from('plans')
    .select('id, title, home_institution, host_institution, term, data, updated_at')
    .eq('id', id)
    .maybeSingle()
  return { data: data ? fromRow(data as PlanRow) : null, error: error ?? undefined }
}

export async function createPlan(p: PlanDoc) {
  const { data, error } = await backend().from('plans').insert(toRow(p)).select('id, title, home_institution, host_institution, term, data, updated_at').single()
  return { data: data ? fromRow(data as PlanRow) : null, error: error ?? undefined }
}

export async function updatePlan(p: PlanDoc) {
  const { data, error } = await backend().from('plans').update(toRow(p)).eq('id', p.id).select('updated_at')
  if (!error && Array.isArray(data) && data.length === 0) {
    return { error: { code: 'NOT_FOUND', message: 'This plan no longer exists or belongs to another account.' } }
  }
  return { error: error ?? undefined }
}

export async function deletePlan(id: string) {
  const { error } = await backend().from('plans').delete().eq('id', id)
  return { error: error ?? undefined }
}

export async function listReviews(planId: string): Promise<Review[]> {
  const { data } = await backend()
    .from('reviews')
    .select('mapping_key, decision, note, reviewer_name, created_at')
    .eq('plan_id', planId)
    .order('created_at', { ascending: true })
  return (data as Review[] | null) ?? []
}

// ── Review links ─────────────────────────────────────────────────

export interface ShareLink {
  id: string
  label: string
  created_at: string
  revoked_at: string | null
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

function randomToken(): string {
  const a = new Uint8Array(32)
  crypto.getRandomValues(a)
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/**
 * Create a review link. The token is made in this browser and only its hash is stored,
 * so the full link exists once: in the student's hands.
 */
export async function createShareLink(planId: string, label: string) {
  const token = randomToken()
  const { error } = await backend()
    .from('share_links')
    .insert({ plan_id: planId, token_hash: await sha256Hex(token), label: label.slice(0, 120) })
  return { token: error ? null : token, error: error ?? undefined }
}

export async function listShareLinks(planId: string): Promise<ShareLink[]> {
  const { data } = await backend()
    .from('share_links')
    .select('id, label, created_at, revoked_at')
    .eq('plan_id', planId)
    .order('created_at', { ascending: false })
  return (data as ShareLink[] | null) ?? []
}

export async function revokeShareLink(id: string) {
  const { error } = await backend().from('share_links').update({ revoked_at: new Date().toISOString() }).eq('id', id)
  return { error: error ?? undefined }
}
