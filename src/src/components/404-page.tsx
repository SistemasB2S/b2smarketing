'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SiteFooter, SiteHeader, type SiteLang } from './site-chrome'
import { ContactWidget } from './contact-widget'

export function NotFoundPage({ lang = 'en' }: { lang?: SiteLang }) {
  const pathname = usePathname()
  const segment = pathname?.split('/').filter(Boolean)[0]
  const locale = segment === 'pt-br' || segment === 'es' ? segment : lang
  const copy = locale === 'en' ? ['The page could not be found.', 'Return to the home page'] : locale === 'pt-br' ? ['A página não foi encontrada.', 'Voltar para a página inicial'] : ['No encontramos esta página.', 'Volver al inicio']
  return <div className="b2s-not-found"><SiteHeader lang={locale}/><main><p className="b2s-home-kicker">404 / B2S MARKETING</p><h1>{copy[0]}</h1><Link className="b2s-home-button" href={`/${locale}`}>{copy[1]} <span>→</span></Link></main><SiteFooter lang={locale}/><ContactWidget lang={locale}/></div>
}
