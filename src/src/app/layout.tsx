import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { headers } from 'next/headers'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.b2smarketing.com'),
  title: 'B2S Marketing | Industrial Marketing, Sales & Custom Software',
  description: 'B2S Marketing is a Business Growth Partner for industrial and B2B companies: create demand, drive sales and enable scale.',
  alternates: {
    canonical: 'https://www.b2smarketing.com',
    languages: { 'en-US': '/en', 'pt-BR': '/pt-br', es: '/es' },
  },
  openGraph: {
    type: 'website',
    siteName: 'B2S Marketing',
    title: 'B2S Marketing | Business Growth Partner',
    description: 'Industrial marketing, sales strategy and custom software.',
    url: 'https://www.b2smarketing.com',
  },
  robots: { index: true, follow: true },
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = (await headers()).get('x-b2s-locale') || 'en'
  return <html lang={locale}><body>{children}</body></html>
}
