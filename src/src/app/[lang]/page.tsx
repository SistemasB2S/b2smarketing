import { HomePage } from '@/components/home-page'
import { siteMetadata, type SiteLocale } from '@/lib/page-metadata'

const title = { en: 'Create Demand. Drive Sales. Enable Scale.', 'pt-br': 'Criamos demanda. Impulsionamos vendas. Escalamos negócios.', es: 'Creamos demanda. Impulsamos ventas. Habilitamos la escala.' } as const
const description = { en: 'B2S Marketing is a Business Growth Partner for industrial and B2B companies.', 'pt-br': 'A B2S Marketing é uma aceleradora de negócios para empresas industriais e B2B.', es: 'B2S Marketing es un socio de crecimiento empresarial para compañías industriales y B2B.' } as const
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale; return siteMetadata(locale, '', title, description) }
export default async function Page({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; return <HomePage lang={lang === 'pt-br' || lang === 'es' ? lang : 'en'} /> }
