import { NextRequest } from 'next/server'

export const dynamic = 'force-dynamic'
export const revalidate = 0

const legacy = 'https://b2smarketing-42uhlbp4d-sistemas-b2s.vercel.app'

export async function GET(request: NextRequest, context: { params: { proxy?: string[] } }) {
  const pathname = '/' + (context.params.proxy || []).join('/')
  if (pathname === '/robots.txt') {
    return new Response('User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://b2smarketing.com/sitemap.xml\n', {
      status: 200,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
    })
  }
  const target = legacy + pathname + request.nextUrl.search
  const upstream = await fetch(target, { cache: 'no-store' })
  const headers = new Headers()
  upstream.headers.forEach((value, key) => {
    if (!['content-encoding', 'content-length', 'transfer-encoding', 'set-cookie'].includes(key)) headers.set(key, value)
  })
  return new Response(upstream.body, { status: upstream.status, headers })
}
