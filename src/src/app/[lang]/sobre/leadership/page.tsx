import { ComplementaryPage } from '@/components/complementary'
export default async function Page({params}:{params:Promise<{lang:string}>}){await params;return <ComplementaryPage kind="leadership" lang="pt-br" />}
