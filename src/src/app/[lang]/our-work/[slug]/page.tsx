import { redirect } from 'next/navigation'
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) { const { lang, slug } = await params; redirect(`/${lang}/our-work/projects/${slug}`) }
