import { ComplementaryPage } from '@/components/complementary'
export default async function Page({params}:{params:Promise<{lang:string}>}){const {lang}=await params;return <ComplementaryPage kind="global" lang={(lang==='pt-br'||lang==='es'?lang:'en')} />}
