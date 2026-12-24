import type { Metadata } from 'next'

export type SiteLocale = 'en' | 'pt-br' | 'es'
type Copy = Record<SiteLocale, string>

const roots: Record<SiteLocale, Record<string, string>> = {
  en: { '/about': '/about', '/our-work': '/our-work', '/insights': '/insights', '/careers': '/careers', '/contact': '/contact' },
  'pt-br': { '/about': '/sobre', '/our-work': '/projetos', '/insights': '/conteudos', '/careers': '/carreiras', '/contact': '/contato' },
  es: { '/about': '/nosotros', '/our-work': '/proyectos', '/insights': '/contenidos', '/careers': '/carreras', '/contact': '/contacto' },
}

export function localizedRoute(locale: SiteLocale, englishPath: string) {
  const root = Object.keys(roots.en).find((key) => englishPath === key || englishPath.startsWith(`${key}/`))
  return root ? `${roots[locale][root]}${englishPath.slice(root.length)}` : englishPath
}

export function siteMetadata(locale: SiteLocale, englishPath: string, title: Copy, description: Copy, image = '/photos/engineering.webp'): Metadata {
  const canonicalPath = `/${locale}${localizedRoute(locale, englishPath)}`
  const languages = Object.fromEntries((['en', 'pt-br', 'es'] as SiteLocale[]).map((language) => [language === 'en' ? 'en-US' : language === 'pt-br' ? 'pt-BR' : 'es', `https://www.b2smarketing.com/${language}${localizedRoute(language, englishPath)}`]))
  const value = title[locale]
  const summary = description[locale]
  return {
    title: `${value} | B2S Marketing`,
    description: summary,
    alternates: { canonical: `https://www.b2smarketing.com${canonicalPath}`, languages },
    openGraph: { type: 'website', siteName: 'B2S Marketing', title: `${value} | B2S Marketing`, description: summary, url: `https://www.b2smarketing.com${canonicalPath}`, images: [{ url: `https://www.b2smarketing.com${image}`, alt: value }] },
    twitter: { card: 'summary_large_image', title: `${value} | B2S Marketing`, description: summary, images: [`https://www.b2smarketing.com${image}`] },
  }
}
