import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
import { siteMetadata, type SiteLocale } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale
  const record = await fetchPublicEditorial(slug, locale, 'project')
  const title = record?.title || slug
  const fallback = { en: 'A B2S Marketing project connecting strategy, execution and business growth.', 'pt-br': 'Um projeto B2S Marketing conectando estratégia, execução e crescimento empresarial.', es: 'Un proyecto de B2S Marketing que conecta estrategia, ejecución y crecimiento empresarial.' } as const
  const description = record?.excerpt || fallback[locale]
  return siteMetadata(locale, '/our-work/projects/' + slug, { en: title, 'pt-br': title, es: title }, { en: description, 'pt-br': description, es: description }, '/photos/engineering.webp')
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale
  const record = await fetchPublicEditorial(slug, locale, 'project')
  return record ? <PublicEditorialPage record={record} lang={locale} /> : <ComplementaryPage kind="projects" slug={slug} lang={locale} />
}
