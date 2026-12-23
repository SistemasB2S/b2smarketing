import { ComplementaryPage } from '@/components/complementary'
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){const {lang,slug}=await params;return <ComplementaryPage kind="projects" slug={slug} lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
