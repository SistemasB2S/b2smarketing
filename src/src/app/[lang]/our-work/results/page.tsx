import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Results', 'pt-br': 'Resultados', es: 'Resultados' } as const
const pageDescriptions = { en: 'How B2S Marketing connects growth work to measurable business progress.', 'pt-br': 'Como a B2S Marketing conecta crescimento ao progresso mensurável do negócio.', es: 'Cómo B2S Marketing conecta el crecimiento con el progreso empresarial medible.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/our-work/results', pageTitles, pageDescriptions, '/photos/sales.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="results" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
