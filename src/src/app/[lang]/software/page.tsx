import { ExpertisePage } from '@/components/expertise-page'
export default async function Page({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; return <ExpertisePage lang={lang === 'pt-br' || lang === 'es' ? lang : 'en'} capability="Software" /> }
