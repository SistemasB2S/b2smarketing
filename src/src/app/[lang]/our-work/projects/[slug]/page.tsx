import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){const {lang,slug}=await params;const locale=(lang==='pt-br'||lang==='es'?lang:'en') as 'en'|'pt-br'|'es';const record=await fetchPublicEditorial(slug,locale,'project');return record?<PublicEditorialPage record={record} lang={locale}/>:<ComplementaryPage kind="projects" slug={slug} lang={locale} />}
