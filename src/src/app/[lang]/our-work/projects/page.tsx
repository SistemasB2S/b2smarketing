import { ComplementaryPage } from '@/components/complementary'
import { siteMetadata } from '@/lib/page-metadata'
const pageTitles = { en: 'Our Work', 'pt-br': 'Nosso trabalho', es: 'Nuestro trabajo' } as const
const pageDescriptions = { en: 'Projects connecting Brand, Sales and Software around business reality.', 'pt-br': 'Projetos conectando Brand, Vendas e Software à realidade dos negócios.', es: 'Proyectos que conectan Brand, Ventas y Software con la realidad empresarial.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as import('@/lib/page-metadata').SiteLocale
  return siteMetadata(locale, '/our-work/projects', pageTitles, pageDescriptions, '/photos/engineering.webp')
}
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="projects" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
