import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Our People', 'pt-br': 'Nossa equipe', es: 'Nuestro equipo' } as const
const pageDescriptions = { en: "The people and capabilities behind B2S Marketing's integrated growth work.", 'pt-br': 'As pessoas e capacidades por trás do trabalho integrado de crescimento da B2S Marketing.', es: 'Las personas y capacidades detrás del trabajo integrado de crecimiento de B2S Marketing.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/about/our-people', pageTitles, pageDescriptions, '/photos/design.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="people" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
