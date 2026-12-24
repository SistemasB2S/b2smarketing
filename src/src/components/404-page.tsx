import Link from 'next/link'
import { SiteFooter, SiteHeader, type SiteLang } from './site-chrome'

export function NotFoundPage({ lang = 'en' }: { lang?: SiteLang }) {
  const copy = lang === 'en' ? ['The page could not be found.', 'Return to the home page'] : lang === 'pt-br' ? ['A página não foi encontrada.', 'Voltar para a página inicial'] : ['No encontramos esta página.', 'Volver al inicio']
  return <div className="b2s-not-found"><SiteHeader lang={lang}/><main><p className="b2s-home-kicker">404 / B2S MARKETING</p><h1>{copy[0]}</h1><Link className="b2s-home-button" href={`/${lang}`}>{copy[1]} <span>→</span></Link></main><SiteFooter lang={lang}/></div>
}
