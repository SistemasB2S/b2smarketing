import { ComplementaryPage } from '@/components/complementary'
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){const {slug}=await params;return <ComplementaryPage kind="projects" slug={slug} lang="pt-br" />}
