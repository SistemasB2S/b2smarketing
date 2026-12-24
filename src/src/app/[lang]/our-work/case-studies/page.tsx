import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Case Studies', 'pt-br': 'Estudos de caso', es: 'Casos de estudio' } as const
const pageDescriptions = { en: 'Selected challenges, strategic approaches and verified business context.', 'pt-br': 'Desafios selecionados, abordagens estratégicas e contexto empresarial verificado.', es: 'Desafíos seleccionados, enfoques estratégicos y contexto empresarial verificado.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/our-work/case-studies', pageTitles, pageDescriptions, '/photos/engineering.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="cases" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
