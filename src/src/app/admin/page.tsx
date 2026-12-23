import CmsAdmin from '../../components/cms-admin'

export default function AdminPage() {
  return <CmsAdmin supabaseUrl={process.env.SUPABASE_URL || ''} supabaseKey={process.env.SUPABASE_PUBLISHABLE_KEY || ''} />
}
