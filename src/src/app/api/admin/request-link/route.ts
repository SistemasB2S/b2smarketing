import { NextRequest, NextResponse } from 'next/server'
import { consumeRateLimit } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  if (!(await consumeRateLimit(request, 'admin-link', 3, 600, true))) return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 })

  let email = ''
  try {
    const payload = await request.json() as { email?: unknown }
    email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : ''
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }

  const allowedEmails = (process.env.B2S_ADMIN_EMAILS || 'valente@b2smarketing.com')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean)
  if (!allowedEmails.includes(email)) return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 })

  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return NextResponse.json({ ok: false, error: 'Authentication service is not configured.' }, { status: 503 })

  const result = await fetch(`${url.replace(/\/$/, '')}/auth/v1/otp`, {
    method: 'POST',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, create_user: false, options: { email_redirect_to: `${new URL(request.url).origin}/admin` } }),
  })
  if (!result.ok) {
    console.error('admin magic-link request failed', result.status)
    return NextResponse.json({ ok: false, error: 'Unable to send the access link.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true }, { status: 200 })
}
