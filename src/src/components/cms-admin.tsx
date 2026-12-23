'use client'

import { FormEvent, useEffect, useMemo, useState } from 'react'

type CmsItem = {
  id: string
  content_type: string
  slug: string
  status: string
  featured: boolean
  updated_at: string
}

type Props = {
  supabaseUrl: string
  supabaseKey: string
}

const locales = ['en', 'pt-br', 'es'] as const

export default function CmsAdmin({ supabaseUrl, supabaseKey }: Props) {
  const [email, setEmail] = useState('valente@b2smarketing.com')
  const [token, setToken] = useState('')
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [items, setItems] = useState<CmsItem[]>([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ content_type: 'page', slug: '', title: '', excerpt: '' })

  const apiHeaders = useMemo(() => ({
    apikey: supabaseKey,
    Authorization: `Bearer ${token}`,
    'Accept-Profile': 'b2s_cms',
    'Content-Profile': 'b2s_cms',
  }), [supabaseKey, token])

  useEffect(() => {
    if (!supabaseUrl || !supabaseKey) return
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    const accessToken = hash.get('access_token')
    if (accessToken) {
      setToken(accessToken)
      window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`)
    }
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

  useEffect(() => {
    if (!user) return
    loadItems().catch((error) => setMessage(error.message))
  }, [user])

  const requestLink = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setMessage('')
    try {
      const response = await fetch(`${supabaseUrl}/auth/v1/otp`, {
        method: 'POST',
        headers: { apikey: supabaseKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), create_user: true, options: { email_redirect_to: `${window.location.origin}/admin` } }),
      })
      if (!response.ok) throw new Error('Não foi possível enviar o link de acesso.')
      setMessage('Link de acesso enviado. Verifique o e-mail autorizado.')
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao solicitar acesso.') }
    finally { setBusy(false) }
  }

  const createItem = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true); setMessage('')
    try {
      const itemResponse = await fetch(`${supabaseUrl}/rest/v1/content_items`, {
        method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json', Prefer: 'return=representation' },
        body: JSON.stringify({ content_type: form.content_type, slug: form.slug.trim(), status: 'draft', created_by: user?.id, updated_by: user?.id }),
      })
      if (!itemResponse.ok) throw new Error(await itemResponse.text())
      const [item] = await itemResponse.json()
      const translations = locales.map((locale) => ({ content_id: item.id, locale, title: form.title || null, excerpt: form.excerpt || null, body: {} }))
      const translationResponse = await fetch(`${supabaseUrl}/rest/v1/content_translations`, {
        method: 'POST', headers: { ...apiHeaders, 'Content-Type': 'application/json' }, body: JSON.stringify(translations),
      })
      if (!translationResponse.ok) throw new Error(await translationResponse.text())
      setForm({ content_type: 'page', slug: '', title: '', excerpt: '' })
      setMessage('Rascunho criado nos três idiomas.')
      await loadItems()
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Erro ao criar conteúdo.') }
    finally { setBusy(false) }
  }

  const styles = <style>{`.b2s-cms-shell{min-height:100vh;background:#f4f3f0;color:#00263d;padding:clamp(24px,6vw,80px);font-family:Arial,sans-serif}.b2s-cms-card{max-width:560px;margin:0 auto;background:#fff;padding:clamp(24px,5vw,56px);border:1px solid #d9dedc}.b2s-cms-wide{max-width:1080px}.b2s-kicker{font-size:11px;letter-spacing:.14em;color:#8d6b38;font-weight:700}.b2s-cms-card h1{font-family:Georgia,serif;font-size:clamp(34px,5vw,64px);font-weight:400;margin:10px 0 16px}.b2s-cms-card p{line-height:1.6}.b2s-cms-form,.b2s-cms-grid{display:grid;gap:16px;margin-top:28px}.b2s-cms-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.b2s-cms-form label,.b2s-cms-grid label{display:grid;gap:7px;font-size:12px;letter-spacing:.03em}.b2s-cms-form input,.b2s-cms-grid input,.b2s-cms-grid select{border:1px solid #b8c1bf;padding:13px;background:#fff;color:#00263d;font:inherit}.b2s-cms-form button,.b2s-cms-grid button{border:0;background:#00263d;color:#fff;padding:14px 18px;cursor:pointer;font:inherit}.b2s-cms-grid button{align-self:end}.b2s-cms-message{margin-top:18px;color:#31586a}.b2s-cms-header{display:flex;justify-content:space-between;gap:20px;align-items:flex-start;border-bottom:1px solid #d9dedc;padding-bottom:24px}.b2s-cms-header span{font-size:12px;color:#486d7b}.b2s-cms-list{margin-top:38px;border-top:1px solid #d9dedc}.b2s-cms-list-head,.b2s-cms-row{display:grid;grid-template-columns:160px 1fr 120px;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid #d9dedc}.b2s-cms-list-head span,.b2s-cms-row span,.b2s-cms-row em{font-size:12px;color:#486d7b;font-style:normal}.b2s-cms-row strong{font-weight:500}@media(max-width:680px){.b2s-cms-grid{grid-template-columns:1fr}.b2s-cms-header{display:block}.b2s-cms-header span{display:block;margin-top:10px}.b2s-cms-list-head,.b2s-cms-row{grid-template-columns:1fr 1fr}.b2s-cms-row em{grid-column:2}}`}</style>

  if (!user) return (
    <main className="b2s-cms-shell">
      {styles}
      <section className="b2s-cms-card">
        <p className="b2s-kicker">B2S MARKETING · CMS</p>
        <h1>Editorial workspace</h1>
        <p>Entre com o link mágico enviado ao administrador autorizado.</p>
        <form onSubmit={requestLink} className="b2s-cms-form">
          <label>E-mail administrativo<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required /></label>
          <button type="submit" disabled={busy}>{busy ? 'Enviando…' : 'Enviar link de acesso'}</button>
        </form>
        {message && <p className="b2s-cms-message">{message}</p>}
      </section>
    </main>
  )

  return (
    <main className="b2s-cms-shell">
      {styles}
      <section className="b2s-cms-card b2s-cms-wide">
        <div className="b2s-cms-header"><div><p className="b2s-kicker">B2S MARKETING · CMS</p><h1>Editorial workspace</h1></div><span>{user.email}</span></div>
        <form onSubmit={createItem} className="b2s-cms-grid">
          <label>Tipo<select value={form.content_type} onChange={(event) => setForm({ ...form, content_type: event.target.value })}><option value="page">Página</option><option value="project">Projeto</option><option value="case_study">Case study</option><option value="result">Resultado</option><option value="insight">Insight</option><option value="leadership">Leadership</option><option value="people">Our People</option></select></label>
          <label>Slug<input value={form.slug} onChange={(event) => setForm({ ...form, slug: event.target.value })} required /></label>
          <label>Título base<input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
          <label>Resumo<input value={form.excerpt} onChange={(event) => setForm({ ...form, excerpt: event.target.value })} /></label>
          <button type="submit" disabled={busy}>{busy ? 'Salvando…' : 'Criar rascunho'}</button>
        </form>
        {message && <p className="b2s-cms-message">{message}</p>}
        <div className="b2s-cms-list"><div className="b2s-cms-list-head"><strong>Conteúdos</strong><span>{items.length} registros</span></div>{items.map((item) => <div key={item.id} className="b2s-cms-row"><span>{item.content_type}</span><strong>{item.slug}</strong><em>{item.status}</em></div>)}</div>
      </section>
    </main>
  )
}
