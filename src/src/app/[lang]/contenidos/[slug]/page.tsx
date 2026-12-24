import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
import { siteMetadata, type SiteLocale } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const locale: SiteLocale = 'es'
  const record = await fetchPublicEditorial(slug, locale, 'insight')
  const title = record?.title || slug
  const description = record?.excerpt || 'Perspectiva estratégica de B2S Marketing sobre crecimiento de negocios industriales.'
  return siteMetadata(locale, '/insights/' + slug, { en: title, 'pt-br': title, es: title }, { en: description, 'pt-br': description, es: description }, '/photos/engineering.webp')
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const record = await fetchPublicEditorial(slug, 'es', 'insight')
  return record ? <PublicEditorialPage record={record} lang="es" /> : <ComplementaryPage kind="insight" slug={slug} lang="es" />
}
