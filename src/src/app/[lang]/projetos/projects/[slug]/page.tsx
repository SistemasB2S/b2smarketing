import { ComplementaryPage } from '@/components/complementary'
import PublicEditorialPage from '@/components/public-editorial-page'
import { fetchPublicEditorial } from '@/lib/public-editorial'
export default async function Page({params}:{params:Promise<{lang:string;slug:string}>}){const {slug}=await params;const record=await fetchPublicEditorial(slug,'pt-br','project');return record?<PublicEditorialPage record={record} lang="pt-br"/>:<ComplementaryPage kind="projects" slug={slug} lang="pt-br" />}
