import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
import { siteMetadata, type SiteLocale } from '@/lib/page-metadata'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const locale: SiteLocale = 'es'
  const record = await fetchPublicEditorial(slug, locale, 'project')
  const title = record?.title || slug
  const description = record?.excerpt || 'Un proyecto de B2S Marketing que conecta estrategia, ejecución y crecimiento empresarial.'
  return siteMetadata(locale, '/our-work/projects/' + slug, { en: title, 'pt-br': title, es: title }, { en: description, 'pt-br': description, es: description }, '/photos/engineering.webp')
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const record = await fetchPublicEditorial(slug, 'es', 'project')
  return record ? <PublicEditorialPage record={record} lang="es" /> : <ComplementaryPage kind="projects" slug={slug} lang="es" />
}
