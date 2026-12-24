import { ComplementaryPage } from '@/components/complementary'
export default async function Page({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; const locale = lang === 'pt-br' || lang === 'es' ? lang : 'en'; return <ComplementaryPage kind="projects" lang={locale} /> }
