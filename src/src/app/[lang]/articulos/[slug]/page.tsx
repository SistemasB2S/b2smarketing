import { redirect } from 'next/navigation'
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) { const { lang } = await params; redirect(`/${lang}/contenidos/industrial-brands-create-demand`) }
