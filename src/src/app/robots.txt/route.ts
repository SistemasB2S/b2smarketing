import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
export async function GET() {
  const host = (await headers()).get('x-forwarded-host') || (await headers()).get('host') || ''
  const publicProduction = host === 'www.b2smarketing.com' || host === 'b2smarketing.com'
  const body = publicProduction ? 'User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://www.b2smarketing.com/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n'
  return new NextResponse(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
