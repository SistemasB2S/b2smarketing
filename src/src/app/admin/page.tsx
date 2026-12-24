import CmsAdmin from '../../components/cms-admin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'B2S Marketing CMS',
  robots: { index: false, follow: false, nocache: true },
}

export default function AdminPage() {
  return <CmsAdmin supabaseUrl={process.env.SUPABASE_URL || ''} supabaseKey={process.env.SUPABASE_PUBLISHABLE_KEY || ''} />
}
