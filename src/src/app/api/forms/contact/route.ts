import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

type ContactPayload = {
  locale?: string
  full_name?: string
  company?: string
  work_email?: string
  phone?: string
  business?: string
  interest?: string
  challenge?: string
  website?: string
  page_path?: string
  entry_path?: string
  utm?: Record<string, string>
}

const windows = new Map<string, { startedAt: number; count: number }>()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function text(value: unknown, max = 2000) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function clientHash(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const agent = request.headers.get('user-agent') || 'unknown'
  return createHash('sha256').update(`${forwarded}|${agent}`).digest('hex')
}

function rateLimit(hash: string) {
  const now = Date.now()
  const current = windows.get(hash)
  if (!current || now - current.startedAt > 10 * 60 * 1000) {
    windows.set(hash, { startedAt: now, count: 1 })
    return true
  }
  current.count += 1
  return current.count <= 8
}

async function readPayload(request: NextRequest): Promise<ContactPayload> {
  const type = request.headers.get('content-type') || ''
  if (type.includes('application/json')) return (await request.json()) as ContactPayload
  const form = await request.formData()
  return Object.fromEntries(Array.from(form.entries()).map(([key, value]) => [key, typeof value === 'string' ? value : ''])) as ContactPayload
}

export async function POST(request: NextRequest) {
  const hash = clientHash(request)
  if (!rateLimit(hash)) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 })

  let payload: ContactPayload
  try {
    payload = await readPayload(request)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid form payload.' }, { status: 400 })
  }
  if (text(payload.website, 200)) return NextResponse.json({ ok: true })

  const locale = ['en', 'pt-br', 'es'].includes(text(payload.locale, 10)) ? text(payload.locale, 10) : 'en'
  const fullName = text(payload.full_name, 160)
  const company = text(payload.company, 160)
  const workEmail = text(payload.work_email, 240).toLowerCase()
  const business = text(payload.business, 600)
  const interest = text(payload.interest, 120)
  const challenge = text(payload.challenge, 4000)
  if (fullName.length < 2 || company.length < 2 || !emailPattern.test(workEmail) || business.length < 2 || interest.length < 2 || challenge.length < 10) {
    return NextResponse.json({ ok: false, error: 'Please complete the required fields with valid information.' }, { status: 400 })
  }

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return NextResponse.json({ ok: false, error: 'The form service is not configured.' }, { status: 503 })

  const result = await fetch(`${url.replace(/\/$/, '')}/rest/v1/leads`, {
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
      company,
      work_email: workEmail,
      phone: text(payload.phone, 60) || null,
      business,
      interest,
      challenge,
      page_path: text(payload.page_path, 300) || `/${locale}/contact`,
      entry_path: text(payload.entry_path, 300) || `/${locale}/contact`,
      utm: payload.utm && typeof payload.utm === 'object' ? payload.utm : {},
      network_hash: hash,
    }),
  })
  if (!result.ok) {
    console.error('contact form persistence failed', result.status, await result.text())
    return NextResponse.json({ ok: false, error: 'We could not save your message. Please try again.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true }, { status: 201 })
}
