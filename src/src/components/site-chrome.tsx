import Link from 'next/link'

export type SiteLang = 'en' | 'pt-br' | 'es'

const copy = {
  en: { about: 'About Us', expertise: 'Expertise', work: 'Our Work', insights: 'Insights', careers: 'Careers', talk: "Let's Talk", menu: 'Primary navigation' },
  'pt-br': { about: 'Sobre nós', expertise: 'Expertise', work: 'Nosso trabalho', insights: 'Insights', careers: 'Carreiras', talk: 'Vamos conversar', menu: 'Navegação principal' },
  es: { about: 'Sobre nosotros', expertise: 'Expertise', work: 'Nuestro trabajo', insights: 'Insights', careers: 'Carreras', talk: 'Hablemos', menu: 'Navegación principal' },
} as const

const routes = {
  en: { about: '/about/ecosystem', expertise: '/brand', work: '/our-work', insights: '/insights', careers: '/careers', contact: '/contact' },
  'pt-br': { about: '/sobre/ecosystem', expertise: '/marca', work: '/projetos', insights: '/conteudos', careers: '/carreiras', contact: '/contato' },
  es: { about: '/nosotros/ecosystem', expertise: '/marca', work: '/proyectos', insights: '/contenidos', careers: '/carreras', contact: '/contacto' },
} as const

export function localHref(lang: SiteLang, path: keyof typeof routes.en | string) {
  const value = path in routes[lang] ? routes[lang][path as keyof typeof routes.en] : path
  return `/${lang}${value}`
}

export function SiteHeader({ lang }: { lang: SiteLang }) {
  const t = copy[lang]
  return <header className="b2s-site-header">
    <Link className="b2s-site-logo" href={`/${lang}`} aria-label="B2S Marketing">B2S</Link>
    <nav aria-label={t.menu} className="b2s-site-nav">
      <Link href={localHref(lang, 'about')}>{t.about}</Link>
      <Link href={localHref(lang, 'expertise')}>{t.expertise}</Link>
      <Link href={localHref(lang, 'work')}>{t.work}</Link>
      <Link href={localHref(lang, 'insights')}>{t.insights}</Link>
      <Link href={localHref(lang, 'careers')}>{t.careers}</Link>
    </nav>
    <div className="b2s-site-tools"><span aria-hidden="true">◎</span><span className="b2s-language-links">
      <Link href={localHref('en', 'about')}>EN</Link><Link href={localHref('pt-br', 'about')}>PT</Link><Link href={localHref('es', 'about')}>ES</Link>
    </span><Link className="b2s-talk-link" href={localHref(lang, 'contact')}>{t.talk} <span aria-hidden="true">→</span></Link></div>
  </header>
}

export function SiteFooter({ lang }: { lang: SiteLang }) {
  const t = copy[lang]
  return <footer className="b2s-site-footer"><Link className="b2s-site-logo" href={`/${lang}`}>B2S</Link><div><Link href={localHref(lang, 'about')}>{t.about}</Link><Link href={localHref(lang, 'work')}>{t.work}</Link><Link href={localHref(lang, 'insights')}>{t.insights}</Link><Link href={localHref(lang, 'careers')}>{t.careers}</Link></div><small>© {new Date().getFullYear()} B2S Marketing</small></footer>
}
