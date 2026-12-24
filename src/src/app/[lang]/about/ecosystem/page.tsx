import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Our Ecosystem', 'pt-br': 'Nosso ecossistema', es: 'Nuestro ecosistema' } as const
const pageDescriptions = { en: 'Distinct expertise and one integrated vision for industrial business growth.', 'pt-br': 'Expertises distintas e uma visão integrada para o crescimento de negócios industriais.', es: 'Experiencias distintas y una visión integrada para el crecimiento de negocios industriales.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/about/ecosystem', pageTitles, pageDescriptions, '/photos/design.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="ecosystem" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
