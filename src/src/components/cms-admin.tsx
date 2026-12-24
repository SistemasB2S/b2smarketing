'use client'

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react'

type CmsItem = { id: string; content_type: string; slug: string; status: string; featured: boolean; updated_at: string }
type Translation = { id: string; locale: string; title: string | null; excerpt: string | null; seo_title: string | null; seo_description: string | null; image_alt: string | null; og_image_path: string | null; body: Record<string, unknown> | null }
type Locale = 'en' | 'pt-br' | 'es'
type Term = { id: string; taxonomy: string; slug: string; labels: Record<string, string> | null }
type Author = { id: string; slug: string; display_name: string; role: Record<string, string> | null; bio: Record<string, string> | null; linkedin_url: string | null; is_published: boolean; sort_order: number }
type MediaAsset = { id: string; storage_bucket: string; storage_path: string; mime_type: string; file_size: number | null; alt_text: Record<string, string> | null; caption: Record<string, string> | null; is_official: boolean; created_at: string }
type Lead = { id: string; submitted_at: string; full_name: string; company: string; work_email: string; interest: string; crm_state: string }
type Application = { id: string; submitted_at: string; full_name: string; email: string; job_title: string; kind: string; locale: string }
type Props = { supabaseUrl: string; supabaseKey: string }

const locales = ['en', 'pt-br', 'es'] as const
const localeNames: Record<Locale, string> = { en: 'English', 'pt-br': 'Português', es: 'Español' }
const emptyAuthor = { slug: '', display_name: '', roleEn: '', rolePt: '', roleEs: '', bioEn: '', bioPt: '', bioEs: '', linkedin_url: '', is_published: false }

export default function CmsAdmin({ supabaseUrl, supabaseKey }: Props) {
  const [email, setEmail] = useState('valente@b2smarketing.com')
  const [token, setToken] = useState('')
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [items, setItems] = useState<CmsItem[]>([])
  const [authors, setAuthors] = useState<Author[]>([])
  const [media, setMedia] = useState<MediaAsset[]>([])
  const [leads, setLeads] = useState<Lead[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [terms, setTerms] = useState<Term[]>([])
  const [assignedTerms, setAssignedTerms] = useState<string[]>([])
  const [assignedAuthors, setAssignedAuthors] = useState<string[]>([])
  const [selected, setSelected] = useState<CmsItem | null>(null)
  const [translations, setTranslations] = useState<Translation[]>([])
  const [editLocale, setEditLocale] = useState<Locale>('en')
  const [editTitle, setEditTitle] = useState('')
  const [editExcerpt, setEditExcerpt] = useState('')
  const [editSeoTitle, setEditSeoTitle] = useState('')
  const [editSeoDescription, setEditSeoDescription] = useState('')
  const [editImageAlt, setEditImageAlt] = useState('')
  const [editOgImage, setEditOgImage] = useState('')
  const [form, setForm] = useState({ content_type: 'page', slug: '', title: '', excerpt: '' })
  const [authorForm, setAuthorForm] = useState(emptyAuthor)
  const [editingAuthor, setEditingAuthor] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'content' | 'authors' | 'media' | 'forms'>('content')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const apiHeaders = useMemo(() => ({ apikey: supabaseKey, Authorization: `Bearer ${token}`, Accept: 'application/json', 'Accept-Profile': 'b2s_cms', 'Content-Profile': 'b2s_cms' }), [supabaseKey, token])
  const formHeaders = useMemo(() => ({ apikey: supabaseKey, Authorization: `Bearer ${token}`, Accept: 'application/json', 'Accept-Profile': 'b2s_homolog', 'Content-Profile': 'b2s_homolog' }), [supabaseKey, token])

  useEffect(() => {
    if (!supabaseUrl || !supabaseKey) return
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    const accessToken = hash.get('access_token')
    if (accessToken) { setToken(accessToken); window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`) }
  }, [supabaseUrl, supabaseKey])

  useEffect(() => {
    if (!token) return
    fetch(`${supabaseUrl}/auth/v1/user`, { headers: { apikey: supabaseKey, Authorization: `Bearer ${token}` } })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Session expired')))
      .then((data) => setUser(data))
      .catch(() => { setToken(''); setUser(null); setMessage('Sua sessão expirou. Solicite um novo link.') })
  }, [supabaseUrl, supabaseKey, token])

  const loadItems = async () => {
    const response = await fetch(`${supabaseUrl}/rest/v1/content_items?select=id,content_type,slug,status,featured,updated_at&order=updated_at.desc`, { headers: apiHeaders })
    if (!response.ok) throw new Error(await response.text())
    setItems(await response.json())
  }

  const loadAuthors = async () => {
    const response = await fetch(`${supabaseUrl}/rest/v1/authors?select=id,slug,display_name,role,bio,linkedin_url,is_published,sort_order&order=sort_order,display_name`, { headers: apiHeaders })
    if (!response.ok) throw new Error(await response.text())
    setAuthors(await response.json())
  }

  const loadMedia = async () => {
    const response = await fetch(`${supabaseUrl}/rest/v1/media_assets?select=id,storage_bucket,storage_path,mime_type,file_size,alt_text,caption,is_official,created_at&order=created_at.desc&limit=40`, { headers: apiHeaders })
    if (!response.ok) throw new Error(await response.text())
    setMedia(await response.json())
  }

  const loadTerms = async () => {
    const response = await fetch(`${supabaseUrl}/rest/v1/taxonomy_terms?select=id,taxonomy,slug,labels&order=taxonomy,sort_order`, { headers: apiHeaders })
    if (!response.ok) throw new Error(await response.text())
    setTerms(await response.json())
  }

  const loadForms = async () => {
    const [leadsResponse, applicationsResponse] = await Promise.all([
      fetch(`${supabaseUrl}/rest/v1/leads?select=id,submitted_at,full_name,company,work_email,interest,crm_state&order=submitted_at.desc&limit=100`, { headers: formHeaders }),
      fetch(`${supabaseUrl}/rest/v1/applications?select=id,submitted_at,full_name,email,job_title,kind,locale&order=submitted_at.desc&limit=100`, { headers: formHeaders }),
    ])
    if (!leadsResponse.ok) throw new Error(await leadsResponse.text())
    if (!applicationsResponse.ok) throw new Error(await applicationsResponse.text())
    setLeads(await leadsResponse.json())
    setApplications(await applicationsResponse.json())
  }

  const setEditTranslation = (translation?: Translation) => {
    setEditTitle(translation?.title || ''); setEditExcerpt(translation?.excerpt || ''); setEditSeoTitle(translation?.seo_title || '')
    setEditSeoDescription(translation?.seo_description || ''); setEditImageAlt(translation?.image_alt || ''); setEditOgImage(translation?.og_image_path || '')
  }

  const loadTranslations = async (item: CmsItem) => {
    const response = await fetch(`${supabaseUrl}/rest/v1/content_translations?content_id=eq.${item.id}&select=id,locale,title,excerpt,seo_title,seo_description,image_alt,og_image_path,body&order=locale`, { headers: apiHeaders })
    if (!response.ok) throw new Error(await response.text())
    const data = await response.json() as Translation[]
    setTranslations(data)
    const current = data.find((translation) => translation.locale === editLocale) || data[0]
    if (current) { setEditLocale(current.locale as Locale); setEditTranslation(current) }
    const relationResponse = await fetch(`${supabaseUrl}/rest/v1/content_terms?content_id=eq.${item.id}&select=term_id`, { headers: apiHeaders })
    if (relationResponse.ok) setAssignedTerms((await relationResponse.json()).map((row: { term_id: string }) => row.term_id))
    const authorResponse = await fetch(`${supabaseUrl}/rest/v1/content_authors?content_id=eq.${item.id}&select=author_id`, { headers: apiHeaders })
    if (authorResponse.ok) setAssignedAuthors((await authorResponse.json()).map((row: { author_id: string }) => row.author_id))
  }

  const selectItem = async (item: CmsItem) => { setSelected(item); try { await loadTranslations(item) } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao carregar conteúdo.') } }

  const saveTranslation = async (event: FormEvent) => {
    event.preventDefault(); if (!selected) return; setBusy(true); setMessage('')
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/content_translations?content_id=eq.${selected.id}&locale=eq.${editLocale}`, { method: 'PATCH', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ title: editTitle || null, excerpt: editExcerpt || null, seo_title: editSeoTitle || null, seo_description: editSeoDescription || null, image_alt: editImageAlt || null, og_image_path: editOgImage || null }) })
      if (!response.ok) throw new Error(await response.text())
      await fetch(`${supabaseUrl}/rest/v1/content_terms?content_id=eq.${selected.id}`, { method: 'DELETE', headers: { ...apiHeaders, Prefer: 'return=minimal' } })
      if (assignedTerms.length) await fetch(`${supabaseUrl}/rest/v1/content_terms`, { method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(assignedTerms.map((term_id) => ({ content_id: selected.id, term_id }))) })
      await fetch(`${supabaseUrl}/rest/v1/content_authors?content_id=eq.${selected.id}`, { method: 'DELETE', headers: { ...apiHeaders, Prefer: 'return=minimal' } })
      if (assignedAuthors.length) await fetch(`${supabaseUrl}/rest/v1/content_authors`, { method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(assignedAuthors.map((author_id) => ({ content_id: selected.id, author_id }))) })
      setMessage(`Conteúdo ${localeNames[editLocale]} atualizado.`); await loadTranslations(selected)
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao salvar tradução.') } finally { setBusy(false) }
  }

  const setStatus = async (status: 'draft' | 'published' | 'archived') => {
    if (!selected) return; setBusy(true); setMessage('')
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/content_items?id=eq.${selected.id}`, { method: 'PATCH', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ status, published_at: status === 'published' ? new Date().toISOString() : null, updated_by: user?.id }) })
      if (!response.ok) throw new Error(await response.text())
      setSelected({ ...selected, status }); setMessage(`Conteúdo ${status === 'published' ? 'publicado' : status === 'archived' ? 'arquivado' : 'movido para rascunho'}.`); await loadItems()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao alterar status.') } finally { setBusy(false) }
  }

  useEffect(() => { if (!user) return; Promise.all([loadItems(), loadAuthors(), loadMedia(), loadTerms(), loadForms()]).catch((error) => setMessage(error.message)) }, [user])

  const requestLink = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage('')
    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/otp`, { method: 'POST', headers: { apikey: supabaseKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email.trim().toLowerCase(), create_user: true, options: { email_redirect_to: `${window.location.origin}/admin` } }) })
      if (!response.ok) throw new Error('Não foi possível enviar o link de acesso.')
      setMessage('Link de acesso enviado. Verifique o e-mail autorizado.')
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao solicitar acesso.') } finally { setBusy(false) }
  }

  const createItem = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage('')
    try {
      const itemResponse = await fetch(`${supabaseUrl}/rest/v1/content_items`, { method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify({ content_type: form.content_type, slug: form.slug.trim(), status: 'draft', created_by: user?.id, updated_by: user?.id }) })
      if (!itemResponse.ok) throw new Error(await itemResponse.text())
      const [item] = await itemResponse.json()
      const translationResponse = await fetch(`${supabaseUrl}/rest/v1/content_translations`, { method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json' }, body: JSON.stringify(locales.map((locale) => ({ content_id: item.id, locale, title: form.title || null, excerpt: form.excerpt || null, body: {} }))) })
      if (!translationResponse.ok) throw new Error(await translationResponse.text())
      setForm({ content_type: 'page', slug: '', title: '', excerpt: '' }); setMessage('Rascunho criado nos três idiomas.'); await loadItems()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao criar conteúdo.') } finally { setBusy(false) }
  }

  const editAuthor = (author: Author) => {
    setEditingAuthor(author.id); setAuthorForm({ slug: author.slug, display_name: author.display_name, roleEn: author.role?.en || '', rolePt: author.role?.['pt-br'] || '', roleEs: author.role?.es || '', bioEn: author.bio?.en || '', bioPt: author.bio?.['pt-br'] || '', bioEs: author.bio?.es || '', linkedin_url: author.linkedin_url || '', is_published: author.is_published })
  }

  const saveAuthor = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage('')
    const payload = { slug: authorForm.slug.trim(), display_name: authorForm.display_name.trim(), role: { en: authorForm.roleEn, 'pt-br': authorForm.rolePt, es: authorForm.roleEs }, bio: { en: authorForm.bioEn, 'pt-br': authorForm.bioPt, es: authorForm.bioEs }, linkedin_url: authorForm.linkedin_url || null, is_published: authorForm.is_published }
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/authors${editingAuthor ? `?id=eq.${editingAuthor}` : ''}`, { method: editingAuthor ? 'PATCH' : 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(payload) })
      if (!response.ok) throw new Error(await response.text())
      setAuthorForm(emptyAuthor); setEditingAuthor(null); setMessage(editingAuthor ? 'Autor atualizado.' : 'Autor criado.'); await loadAuthors()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao salvar autor.') } finally { setBusy(false) }
  }

  const deleteAuthor = async (id: string) => {
    setBusy(true); setMessage('')
    try { const response = await fetch(`${supabaseUrl}/rest/v1/authors?id=eq.${id}`, { method: 'DELETE', headers: { ...apiHeaders, Prefer: 'return=minimal' } }); if (!response.ok) throw new Error(await response.text()); setMessage('Autor removido.'); await loadAuthors() } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao remover autor.') } finally { setBusy(false) }
  }

  const uploadMedia = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return
    if (file.size > 20 * 1024 * 1024) { setMessage('O arquivo excede o limite de 20 MB.'); return }
    setBusy(true); setMessage('')
    try {
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-'); const path = `editorial/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}-${safeName}`
      const upload = await fetch(`${supabaseUrl}/storage/v1/object/b2s-editorial/${path}`, { method: 'POST', headers: { apikey: supabaseKey, Authorization: `Bearer ${token}`, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' }, body: file })
      if (!upload.ok) throw new Error(await upload.text())
      const insert = await fetch(`${supabaseUrl}/rest/v1/media_assets`, { method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ storage_bucket: 'b2s-editorial', storage_path: path, mime_type: file.type || 'application/octet-stream', file_size: file.size, alt_text: { en: '', 'pt-br': '', es: '' }, caption: { en: '', 'pt-br': '', es: '' }, is_official: false, uploaded_by: user?.id }) })
      if (!insert.ok) throw new Error(await insert.text())
      setMessage('Arquivo enviado para a biblioteca editorial.'); await loadMedia()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao enviar mídia.') } finally { setBusy(false); event.target.value = '' }
  }

  const styles = <style>{`.b2s-cms-shell{min-height:100vh;background:#f4f3f0;color:#00263d;padding:clamp(20px,5vw,72px);font-family:Arial,sans-serif}.b2s-cms-card{max-width:560px;margin:0 auto;background:#fff;padding:clamp(22px,5vw,56px);border:1px solid #d9dedc}.b2s-cms-wide{max-width:1180px}.b2s-kicker{font-size:11px;letter-spacing:.14em;color:#8d6b38;font-weight:700}.b2s-cms-card h1{font-family:Georgia,serif;font-size:clamp(34px,5vw,64px);font-weight:400;margin:10px 0 16px}.b2s-cms-card h2{font-family:Georgia,serif;font-weight:400;font-size:clamp(24px,3vw,38px);margin:8px 0}.b2s-cms-card p{line-height:1.6}.b2s-cms-form,.b2s-cms-grid{display:grid;gap:16px;margin-top:28px}.b2s-cms-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.b2s-cms-form label,.b2s-cms-grid label{display:grid;gap:7px;font-size:12px;letter-spacing:.03em}.b2s-cms-form input,.b2s-cms-grid input,.b2s-cms-grid select,.b2s-cms-grid textarea{border:1px solid #b8c1bf;padding:12px;background:#fff;color:#00263d;font:inherit;width:100%;box-sizing:border-box}.b2s-cms-grid textarea{min-height:110px;resize:vertical}.b2s-cms-form button,.b2s-cms-grid button,.b2s-cms-actions button,.b2s-cms-tabs button,.b2s-cms-row{border:0;background:#00263d;color:#fff;padding:13px 16px;cursor:pointer;font:inherit}.b2s-cms-grid button,.b2s-cms-actions button{align-self:end}.b2s-cms-actions{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}.b2s-cms-actions button:first-child{background:#486d7b}.b2s-cms-actions button:last-child{background:#8d6b38}.b2s-cms-message{margin-top:18px;color:#31586a}.b2s-cms-header{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:1px solid #d9dedc;padding-bottom:24px}.b2s-cms-header span,.b2s-cms-editor-head span{font-size:12px;color:#486d7b}.b2s-cms-tabs{display:flex;gap:8px;margin:26px 0;flex-wrap:wrap}.b2s-cms-tabs button{background:#dce5e5;color:#00263d}.b2s-cms-tabs button.is-active{background:#00263d;color:#fff}.b2s-cms-list{margin-top:30px;border-top:1px solid #d9dedc}.b2s-cms-list-head,.b2s-cms-row{display:grid;grid-template-columns:160px 1fr 120px;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid #d9dedc}.b2s-cms-list-head span,.b2s-cms-row span,.b2s-cms-row em{font-size:12px;color:#486d7b;font-style:normal}.b2s-cms-row{width:100%;background:transparent;color:#00263d;text-align:left}.b2s-cms-row:hover,.b2s-cms-row.is-selected{background:#eaf0ee}.b2s-cms-row strong{font-weight:500}.b2s-cms-editor,.b2s-cms-panel{margin-top:34px;border-top:2px solid #00263d;padding-top:24px}.b2s-cms-editor-head{display:flex;justify-content:space-between;gap:20px;align-items:flex-start}.b2s-cms-checks{display:flex;gap:12px;flex-wrap:wrap;margin-top:14px}.b2s-cms-check{display:flex;align-items:center;gap:6px;border:1px solid #d9dedc;padding:8px;font-size:12px}.b2s-cms-check input{width:auto}.b2s-cms-table{width:100%;border-collapse:collapse;margin-top:20px}.b2s-cms-table th,.b2s-cms-table td{text-align:left;border-bottom:1px solid #d9dedc;padding:12px 8px;font-size:13px;vertical-align:top}.b2s-cms-table button{border:0;background:none;color:#8d6b38;cursor:pointer;margin-right:10px}.b2s-cms-upload{border:1px dashed #8da09d;padding:22px;margin-top:18px}.b2s-cms-upload input{margin-top:10px}@media(max-width:720px){.b2s-cms-grid{grid-template-columns:1fr}.b2s-cms-header,.b2s-cms-editor-head{display:block}.b2s-cms-header span,.b2s-cms-editor-head span{display:block;margin-top:10px}.b2s-cms-list-head,.b2s-cms-row{grid-template-columns:1fr 1fr}.b2s-cms-row em{grid-column:2}.b2s-cms-table{display:block;overflow-x:auto;white-space:nowrap}}`}</style>

  if (!user) return <main className="b2s-cms-shell">{styles}<section className="b2s-cms-card"><p className="b2s-kicker">B2S MARKETING · CMS</p><h1>Editorial workspace</h1><p>Entre com o link mágico enviado ao administrador autorizado.</p><form onSubmit={requestLink} className="b2s-cms-form"><label>E-mail administrativo<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required /></label><button type="submit" disabled={busy}>{busy ? 'Enviando…' : 'Enviar link de acesso'}</button></form>{message && <p className="b2s-cms-message">{message}</p>}</section></main>

    return <main className="b2s-cms-shell">{styles}<section className="b2s-cms-card b2s-cms-wide"><div className="b2s-cms-header"><div><p className="b2s-kicker">B2S MARKETING · CMS</p><h1>Editorial workspace</h1></div><span>{user.email}</span></div><div className="b2s-cms-tabs"><button type="button" className={activeTab === 'content' ? 'is-active' : ''} onClick={() => setActiveTab('content')}>Conteúdos</button><button type="button" className={activeTab === 'authors' ? 'is-active' : ''} onClick={() => setActiveTab('authors')}>Autores</button><button type="button" className={activeTab === 'media' ? 'is-active' : ''} onClick={() => setActiveTab('media')}>Biblioteca de mídia</button><button type="button" className={activeTab === 'forms' ? 'is-active' : ''} onClick={() => { setActiveTab('forms'); loadForms().catch((error) => setMessage(error.message)) }}>Entradas de formulários</button></div>{message && <p className="b2s-cms-message">{message}</p>}
    {activeTab === 'content' && <><form onSubmit={createItem} className="b2s-cms-grid"><label>Tipo<select value={form.content_type} onChange={(event) => setForm({ ...form, content_type: event.target.value })}><option value="page">Página</option><option value="project">Projeto</option><option value="case_study">Case study</option><option value="result">Resultado</option><option value="insight">Insight</option><option value="leadership">Leadership</option><option value="people">Our People</option></select></label><label>Slug<input value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} required /></label><label>Título base<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label><label>Resumo base<input value={form.excerpt} onChange={(event) => setForm({ ...form, excerpt: event.target.value })} /></label><button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Criar rascunho'}</button></form><div className="b2s-cms-list"><div className="b2s-cms-list-head"><strong>Conteúdos</strong><span>{items.length} registros</span></div>{items.map((item) => <button key={item.id} type="button" className={`b2s-cms-row ${selected?.id === item.id ? 'is-selected' : ''}`} onClick={() => selectItem(item)}><span>{item.content_type}</span><strong>{item.slug}</strong><em>{item.status}</em></button>)}</div>{selected && <section className="b2s-cms-editor"><div className="b2s-cms-editor-head"><div><p className="b2s-kicker">EDITOR</p><h2>{selected.slug}</h2></div><span>{selected.content_type} · {selected.status}</span></div><form onSubmit={saveTranslation} className="b2s-cms-grid"><label>Idioma<select value={editLocale} onChange={(event) => { const locale = event.target.value as Locale; setEditLocale(locale); setEditTranslation(translations.find((translation) => translation.locale === locale)) }}><option value="en">English</option><option value="pt-br">Português</option><option value="es">Español</option></select></label><label>Título<input value={editTitle} onChange={(event) => setEditTitle(event.target.value)} /></label><label>Resumo<textarea value={editExcerpt} onChange={(event) => setEditExcerpt(event.target.value)} /></label><label>SEO title<input value={editSeoTitle} onChange={(event) => setEditSeoTitle(event.target.value)} /></label><label>SEO description<textarea value={editSeoDescription} onChange={(event) => setEditSeoDescription(event.target.value)} /></label><label>Texto alternativo da imagem<input value={editImageAlt} onChange={(event) => setEditImageAlt(event.target.value)} /></label><label>Caminho da imagem OG<input value={editOgImage} onChange={(event) => setEditOgImage(event.target.value)} placeholder="editorial/..." /></label><button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Salvar tradução'}</button></form><div className="b2s-cms-checks"><strong>Categorias:</strong>{terms.map((term) => <label className="b2s-cms-check" key={term.id}><input type="checkbox" checked={assignedTerms.includes(term.id)} onChange={(event) => setAssignedTerms(event.target.checked ? [...assignedTerms, term.id] : assignedTerms.filter((id) => id !== term.id))} />{term.taxonomy} · {term.labels?.[editLocale] || term.slug}</label>)}</div><div className="b2s-cms-checks"><strong>Autores:</strong>{authors.map((author) => <label className="b2s-cms-check" key={author.id}><input type="checkbox" checked={assignedAuthors.includes(author.id)} onChange={(event) => setAssignedAuthors(event.target.checked ? [...assignedAuthors, author.id] : assignedAuthors.filter((id) => id !== author.id))} />{author.display_name}</label>)}</div><div className="b2s-cms-actions"><button type="button" onClick={() => setStatus('draft')} disabled={busy}>Rascunho</button><button type="button" onClick={() => setStatus('published')} disabled={busy}>Publicar</button><button type="button" onClick={() => setStatus('archived')} disabled={busy}>Arquivar</button></div></section>}</>}
    {activeTab === 'authors' && <section className="b2s-cms-panel"><h2>{editingAuthor ? 'Editar autor' : 'Novo autor'}</h2><form onSubmit={saveAuthor} className="b2s-cms-grid"><label>Nome<input value={authorForm.display_name} onChange={(event) => setAuthorForm({ ...authorForm, display_name: event.target.value })} required /></label><label>Slug<input value={authorForm.slug} onChange={(event) => setAuthorForm({ ...authorForm, slug: event.target.value })} required /></label><label>Cargo · EN<input value={authorForm.roleEn} onChange={(event) => setAuthorForm({ ...authorForm, roleEn: event.target.value })} /></label><label>Cargo · PT-BR<input value={authorForm.rolePt} onChange={(event) => setAuthorForm({ ...authorForm, rolePt: event.target.value })} /></label><label>Cargo · ES<input value={authorForm.roleEs} onChange={(event) => setAuthorForm({ ...authorForm, roleEs: event.target.value })} /></label><label>LinkedIn<input value={authorForm.linkedin_url} onChange={(event) => setAuthorForm({ ...authorForm, linkedin_url: event.target.value })} type="url" /></label><label>Bio · EN<textarea value={authorForm.bioEn} onChange={(event) => setAuthorForm({ ...authorForm, bioEn: event.target.value })} /></label><label>Bio · PT-BR<textarea value={authorForm.bioPt} onChange={(event) => setAuthorForm({ ...authorForm, bioPt: event.target.value })} /></label><label>Bio · ES<textarea value={authorForm.bioEs} onChange={(event) => setAuthorForm({ ...authorForm, bioEs: event.target.value })} /></label><label className="b2s-cms-check"><input type="checkbox" checked={authorForm.is_published} onChange={(event) => setAuthorForm({ ...authorForm, is_published: event.target.checked })} />Publicado</label><button type="submit" disabled={busy}>{busy ? 'Salvando…' : editingAuthor ? 'Atualizar autor' : 'Criar autor'}</button>{editingAuthor && <button type="button" onClick={() => { setEditingAuthor(null); setAuthorForm(emptyAuthor) }}>Cancelar edição</button>}</form><table className="b2s-cms-table"><thead><tr><th>Nome</th><th>Slug</th><th>Status</th><th>Ações</th></tr></thead><tbody>{authors.map((author) => <tr key={author.id}><td>{author.display_name}</td><td>{author.slug}</td><td>{author.is_published ? 'Publicado' : 'Rascunho'}</td><td><button type="button" onClick={() => editAuthor(author)}>Editar</button><button type="button" onClick={() => deleteAuthor(author.id)} disabled={busy}>Remover</button></td></tr>)}</tbody></table></section>}
    {activeTab === 'media' && <section className="b2s-cms-panel"><h2>Biblioteca de mídia</h2><p>Envie imagens, vídeos ou PDFs oficiais. O limite por arquivo é 20 MB.</p><div className="b2s-cms-upload"><label>Adicionar arquivo<input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml,application/pdf,video/mp4" onChange={uploadMedia} disabled={busy} /></label></div><table className="b2s-cms-table"><thead><tr><th>Arquivo</th><th>Tipo</th><th>Tamanho</th><th>Oficial</th></tr></thead><tbody>{media.map((asset) => <tr key={asset.id}><td>{asset.storage_path}</td><td>{asset.mime_type}</td><td>{asset.file_size ? `${Math.round(asset.file_size / 1024)} KB` : '—'}</td><td>{asset.is_official ? 'Sim' : 'Não'}</td></tr>)}</tbody></table></section>}
    {activeTab === 'forms' && <section className="b2s-cms-panel"><div className="b2s-cms-editor-head"><div><p className="b2s-kicker">INBOX</p><h2>Entradas de formulários</h2></div><button type="button" onClick={() => loadForms().catch((error) => setMessage(error.message))}>Atualizar</button></div><h3>Contato comercial · {leads.length}</h3><table className="b2s-cms-table"><thead><tr><th>Data</th><th>Nome</th><th>Empresa</th><th>E-mail</th><th>Interesse</th><th>Status</th></tr></thead><tbody>{leads.map((lead) => <tr key={lead.id}><td>{new Date(lead.submitted_at).toLocaleString('pt-BR')}</td><td>{lead.full_name}</td><td>{lead.company}</td><td>{lead.work_email}</td><td>{lead.interest}</td><td>{lead.crm_state}</td></tr>)}</tbody></table><h3>Candidaturas · {applications.length}</h3><table className="b2s-cms-table"><thead><tr><th>Data</th><th>Nome</th><th>Vaga</th><th>E-mail</th><th>Tipo</th><th>Idioma</th></tr></thead><tbody>{applications.map((application) => <tr key={application.id}><td>{new Date(application.submitted_at).toLocaleString('pt-BR')}</td><td>{application.full_name}</td><td>{application.job_title}</td><td>{application.email}</td><td>{application.kind}</td><td>{application.locale}</td></tr>)}</tbody></table></section>}
  </section></main>
}
