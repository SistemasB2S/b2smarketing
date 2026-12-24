import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
import { siteMetadata, type SiteLocale } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale
  const record = await fetchPublicEditorial(slug, locale, 'insight')
  const title = record?.title || slug
  const fallback = { en: 'Strategic perspective from B2S Marketing on industrial business growth.', 'pt-br': 'Perspectiva estratégica da B2S Marketing sobre crescimento de negócios industriais.', es: 'Perspectiva estratégica de B2S Marketing sobre crecimiento de negocios industriales.' } as const
  const description = record?.excerpt || fallback[locale]
  return siteMetadata(locale, '/insights/' + slug, { en: title, 'pt-br': title, es: title }, { en: description, 'pt-br': description, es: description }, '/photos/engineering.webp')
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale
  const record = await fetchPublicEditorial(slug, locale, 'insight')
  return record ? <PublicEditorialPage record={record} lang={locale} /> : <ComplementaryPage kind="insight" slug={slug} lang={locale} />
}
