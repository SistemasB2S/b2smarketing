import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Leadership', 'pt-br': 'Liderança', es: 'Liderazgo' } as const
const pageDescriptions = { en: 'Strategic thinking and responsible leadership behind B2S Marketing.', 'pt-br': 'Pensamento estratégico e liderança responsável na B2S Marketing.', es: 'Pensamiento estratégico y liderazgo responsable en B2S Marketing.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/about/leadership', pageTitles, pageDescriptions, '/photos/design.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="leadership" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
