import { ContactPage } from '@/components/form-pages'
import { siteMetadata, SiteLocale } from '@/lib/page-metadata'

const title = { en: "Let's Talk", 'pt-br': 'Vamos conversar', es: 'Hablemos' } as const
const description = { en: 'Start a conversation about industrial growth with B2S Marketing.', 'pt-br': 'Comece uma conversa sobre crescimento industrial com a B2S Marketing.', es: 'Inicie una conversación sobre crecimiento industrial con B2S Marketing.' } as const

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = (lang === 'pt-br' || lang === 'es' ? lang : 'en') as SiteLocale
  return siteMetadata(locale, '/contact', title, description)
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  return <ContactPage lang={lang === 'pt-br' || lang === 'es' ? lang : 'en'} />
}
