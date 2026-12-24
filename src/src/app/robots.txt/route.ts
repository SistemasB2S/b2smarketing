import { NextResponse } from 'next/server'
export function GET() { return new NextResponse('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://www.b2smarketing.com/sitemap.xml\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } }) }
