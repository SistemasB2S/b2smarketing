import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  const locale = request.nextUrl.pathname.split('/').filter(Boolean)[0]
  const value = locale === 'pt-br' || locale === 'es' ? locale : 'en'
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-b2s-locale', value)
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = { matcher: ['/((?!_next|favicon.ico).*)'] }
