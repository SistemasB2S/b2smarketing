export type PublicEditorial = {
  id: string
  content_type: string
  slug: string
  title: string | null
  excerpt: string | null
  body: Record<string, unknown> | null
  seo_title: string | null
  seo_description: string | null
  image_alt: string | null
}

const api = () => ({
  url: process.env.SUPABASE_URL || '',
  key: process.env.SUPABASE_PUBLISHABLE_KEY || '',
})

export async function fetchPublicEditorial(slug: string, locale: string, contentType?: string): Promise<PublicEditorial | null> {
  const { url, key } = api()
  if (!url || !key) return null
  const itemQuery = new URLSearchParams({ select: 'id,content_type,slug', slug: `eq.${slug}`, status: 'eq.published', limit: '1' })
  if (contentType) itemQuery.set('content_type', `eq.${contentType}`)
  const itemResponse = await fetch(`${url}/rest/v1/content_items?${itemQuery.toString()}`, { headers: { apikey: key, 'Accept-Profile': 'b2s_cms' }, next: { revalidate: 60 } })
  if (!itemResponse.ok) return null
  const [item] = await itemResponse.json() as Array<{ id: string; content_type: string; slug: string }>
  if (!item) return null
  const translationQuery = new URLSearchParams({ select: 'title,excerpt,body,seo_title,seo_description,image_alt', content_id: `eq.${item.id}`, locale: `eq.${locale}`, limit: '1' })
  const translationResponse = await fetch(`${url}/rest/v1/content_translations?${translationQuery.toString()}`, { headers: { apikey: key, 'Accept-Profile': 'b2s_cms' }, next: { revalidate: 60 } })
  if (!translationResponse.ok) return null
  const [translation] = await translationResponse.json() as Array<Omit<PublicEditorial, 'id' | 'content_type' | 'slug'>>
  if (!translation) return null
  return { ...item, ...translation }
}
