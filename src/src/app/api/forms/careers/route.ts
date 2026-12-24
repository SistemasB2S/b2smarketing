import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const windows = new Map<string, { startedAt: number; count: number }>()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const validLocales = new Set(['en', 'pt-br', 'es'])

function text(value: unknown, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function hashFor(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const agent = request.headers.get('user-agent') || 'unknown'
  return createHash('sha256').update(`${forwarded}|${agent}`).digest('hex')
}

function allowed(hash: string) {
  const now = Date.now()
  const current = windows.get(hash)
  if (!current || now - current.startedAt > 10 * 60 * 1000) {
    windows.set(hash, { startedAt: now, count: 1 })
    return true
  }
  current.count += 1
  return current.count <= 8
}

async function readPayload(request: NextRequest) {
  const type = request.headers.get('content-type') || ''
  const declaredLength = Number(request.headers.get('content-length') || 0)
  if (declaredLength > 3 * 1024 * 1024) throw new Error('payload-too-large')
  if (type.includes('application/json')) return { values: (await request.json()) as Record<string, unknown>, resumeHex: null as string | null }
  const form = await request.formData()
  const values: Record<string, unknown> = {}
  for (const [key, value] of form.entries()) if (typeof value === 'string') values[key] = value
  const file = form.get('resume')
  let resumeHex: string | null = null
  if (file && typeof file === 'object' && 'arrayBuffer' in file && 'size' in file) {
    const uploaded = file as File
    const size = Number(uploaded.size || 0)
    if (size > 2 * 1024 * 1024) throw new Error('resume-too-large')
    if (size > 0) {
      if (typeof uploaded.type === 'string' && uploaded.type !== 'application/pdf') throw new Error('resume-not-pdf')
      const bytes = Buffer.from(await uploaded.arrayBuffer())
      if (bytes.subarray(0, 5).toString('ascii') !== '%PDF-') throw new Error('resume-not-pdf')
      resumeHex = `\\x${bytes.toString('hex')}`
    }
  }
  return { values, resumeHex }
}

export async function POST(request: NextRequest) {
  const networkHash = hashFor(request)
  if (!allowed(networkHash)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 })

  let values: Record<string, unknown>
  let resumeHex: string | null
  try {
    const parsed = await readPayload(request)
    values = parsed.values
    resumeHex = parsed.resumeHex
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    if (message === 'resume-too-large' || message === 'payload-too-large') return NextResponse.json({ ok: false, error: 'The PDF must be 2 MB or smaller.' }, { status: 413 })
    if (message === 'resume-not-pdf') return NextResponse.json({ ok: false, error: 'Only valid PDF resumes are accepted.' }, { status: 400 })
    return NextResponse.json({ ok: false, error: 'Invalid application payload.' }, { status: 400 })
  }
  if (text(values.website, 200)) return NextResponse.json({ ok: true })

  const locale = validLocales.has(text(values.locale, 10)) ? text(values.locale, 10) : 'en'
  const position = text(values.position, 180)
  const fullName = text(values.full_name, 160)
  const email = text(values.email, 240).toLowerCase()
  const area = text(values.area, 120)
  if (position.length < 2 || fullName.length < 2 || !emailPattern.test(email) || area.length < 2) {
    return NextResponse.json({ ok: false, error: 'Please complete the required fields with valid information.' }, { status: 400 })
  }

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return NextResponse.json({ ok: false, error: 'The application service is not configured.' }, { status: 503 })

  const result = await fetch(`${url.replace(/\/$/, '')}/rest/v1/applications`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Content-Profile': 'b2s_homolog',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      full_name: fullName,
      email,
      area,
      kind: text(values.kind, 30) === 'internship' ? 'internship' : 'team',
      locale,
      profile: text(values.profile_url, 1000) || null,
      note: text(values.message, 4000) || null,
      resume_pdf: resumeHex,
      network_hash: networkHash,
      job_slug: text(values.position_slug, 180) || position.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      job_title: position,
      phone: text(values.phone, 60) || null,
      city: text(values.city, 160) || null,
    }),
  })
  if (!result.ok) {
    console.error('career application persistence failed', result.status, await result.text())
    return NextResponse.json({ ok: false, error: 'We could not save your application. Please try again.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true }, { status: 201 })
}
