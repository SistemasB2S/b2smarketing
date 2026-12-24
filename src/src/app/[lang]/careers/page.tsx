import { CareersPage } from '@/components/form-pages'
import { siteMetadata, SiteLocale } from '@/lib/page-metadata'

const title = { en: 'Careers', 'pt-br': 'Carreiras', es: 'Carreras' } as const
const description = { en: 'Explore careers at B2S Marketing and apply for an open opportunity.', 'pt-br': 'Conheça as oportunidades de carreira da B2S Marketing e candidate-se.', es: 'Conozca las oportunidades de carrera de B2S Marketing y postúlese.' } as const

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return siteMetadata((lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale, '/careers', title, description)
}
export default async function Page({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; return <CareersPage lang={lang === 'pt-br' || lang === 'es' ? lang : 'en'} /> }
