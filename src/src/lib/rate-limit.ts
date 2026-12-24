import { createHash } from 'node:crypto'
import { NextRequest } from 'next/server'

function clientFingerprint(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const agent = request.headers.get('user-agent') || 'unknown'
  return createHash('sha256').update(`${forwarded}|${agent}`).digest('hex')
}

function rateLimitKey(request: NextRequest, namespace: string) {
  return createHash('sha256').update(`${namespace}:${clientFingerprint(request)}`).digest('hex')
}

export function requestFingerprint(request: NextRequest) {
  return clientFingerprint(request)
}

export async function consumeRateLimit(
  request: NextRequest,
  namespace: string,
  limit: number,
  windowSeconds: number,
  failClosed = false,
) {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return !failClosed

  try {
    const response = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/consume_b2s_rate_limit`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_key: rateLimitKey(request, namespace), p_limit: limit, p_window_seconds: windowSeconds }),
      cache: 'no-store',
    })
    if (!response.ok) {
      console.error('persistent rate limit failed', response.status)
      return !failClosed
    }
    const result = await response.json() as boolean | boolean[]
    return Array.isArray(result) ? result[0] === true : result === true
  } catch (error) {
    console.error('persistent rate limit unavailable', error)
    return !failClosed
  }
}
