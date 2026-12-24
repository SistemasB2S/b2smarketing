import { LegalPage } from '@/components/legal-page'
export default async function Page({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; return <LegalPage lang={lang === 'pt-br' || lang === 'es' ? lang : 'en'} kind="privacy" /> }
