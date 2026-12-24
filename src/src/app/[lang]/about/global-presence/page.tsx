import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Global Presence', 'pt-br': 'Presença global', es: 'Presencia global' } as const
const pageDescriptions = { en: 'Global perspective and local understanding for industrial and B2B growth.', 'pt-br': 'Perspectiva global e compreensão local para o crescimento industrial e B2B.', es: 'Perspectiva global y comprensión local para el crecimiento industrial y B2B.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/about/global-presence', pageTitles, pageDescriptions, '/photos/engineering.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="global" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
