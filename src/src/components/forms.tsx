'use client'

import { FormEvent, useState } from 'react'

export type FormLocale = 'en' | 'pt-br' | 'es'

const copy = {
  en: {
    send: 'Send message', sending: 'Sending…', success: 'Thank you. Your message was saved and our team will be in touch shortly.', error: 'We could not save your message. Please try again.', required: 'Please complete the required fields.',
    fullName: 'Full name', company: 'Company', email: 'Work email', phone: 'Phone', business: 'Tell us about your business', interest: 'What would you like to improve?', challenge: 'What is the main challenge right now?', message: 'Message', position: 'Position', city: 'City', area: 'Area or discipline', profile: 'LinkedIn or portfolio link', resume: 'Resume (PDF, optional)', apply: 'Submit application', careerSuccess: 'Thank you. Your application was saved successfully. We will review it and contact you if there is a fit.', careerError: 'We could not save your application. Please try again.', privacy: 'By submitting, you agree that B2S may use these details to respond to your request.',
    interestOptions: ['Brand — create demand', 'Sales — drive sales', 'Software — enable scale', 'Integrated growth plan'],
    businessPlaceholder: 'Industry, products, markets and current context', challengePlaceholder: 'A short description helps us prepare a relevant first conversation.',
  },
  'pt-br': {
    send: 'Enviar mensagem', sending: 'Enviando…', success: 'Obrigado. Sua mensagem foi registrada e nossa equipe falará com você em breve.', error: 'Não foi possível registrar sua mensagem. Tente novamente.', required: 'Preencha os campos obrigatórios.',
    fullName: 'Nome completo', company: 'Empresa', email: 'E-mail profissional', phone: 'Telefone', business: 'Conte sobre o seu negócio', interest: 'O que você gostaria de melhorar?', challenge: 'Qual é o principal desafio agora?', message: 'Mensagem', position: 'Vaga', city: 'Cidade', area: 'Área ou especialidade', profile: 'Link do LinkedIn ou portfólio', resume: 'Currículo (PDF, opcional)', apply: 'Enviar candidatura', careerSuccess: 'Obrigado. Sua candidatura foi registrada com sucesso. Vamos analisá-la e entraremos em contato se houver aderência.', careerError: 'Não foi possível registrar sua candidatura. Tente novamente.', privacy: 'Ao enviar, você concorda que a B2S use estes dados para responder à sua solicitação.',
    interestOptions: ['Brand — criar demanda', 'Sales — impulsionar vendas', 'Software — permitir escala', 'Plano integrado de crescimento'],
    businessPlaceholder: 'Indústria, produtos, mercados e contexto atual', challengePlaceholder: 'Uma breve descrição nos ajuda a preparar uma primeira conversa relevante.',
  },
  es: {
    send: 'Enviar mensaje', sending: 'Enviando…', success: 'Gracias. Su mensaje fue registrado y nuestro equipo se pondrá en contacto pronto.', error: 'No pudimos registrar su mensaje. Inténtelo de nuevo.', required: 'Complete los campos obligatorios.',
    fullName: 'Nombre completo', company: 'Empresa', email: 'Correo profesional', phone: 'Teléfono', business: 'Cuéntenos sobre su negocio', interest: '¿Qué le gustaría mejorar?', challenge: '¿Cuál es el principal desafío ahora?', message: 'Mensaje', position: 'Vacante', city: 'Ciudad', area: 'Área o especialidad', profile: 'Enlace de LinkedIn o portafolio', resume: 'Currículum (PDF, opcional)', apply: 'Enviar candidatura', careerSuccess: 'Gracias. Su candidatura fue registrada correctamente. La revisaremos y nos pondremos en contacto si hay coincidencia.', careerError: 'No pudimos registrar su candidatura. Inténtelo de nuevo.', privacy: 'Al enviar, acepta que B2S utilice estos datos para responder a su solicitud.',
    interestOptions: ['Brand — crear demanda', 'Sales — impulsar ventas', 'Software — permitir escala', 'Plan integrado de crecimiento'],
    businessPlaceholder: 'Industria, productos, mercados y contexto actual', challengePlaceholder: 'Una breve descripción nos ayuda a preparar una primera conversación relevante.',
  },
} as const

const positions = {
  team: ['Social Media', 'Designer', 'Atendimento', 'Assistente Comercial', 'Closer (vendas)', 'Analista de Performance Digital'],
  internship: ['Atendimento de Contas', 'Designer', 'Social Media'],
}

const styles = `
.b2s-form{display:grid;gap:18px;max-width:760px}.b2s-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.b2s-form label{display:grid;gap:8px;color:#d7e5e9;font-size:12px;letter-spacing:.04em}.b2s-form input,.b2s-form select,.b2s-form textarea{width:100%;border:1px solid #587483;background:rgba(255,255,255,.04);color:#fff;padding:15px 16px;font:inherit;font-size:15px;border-radius:0;outline:none}.b2s-form input::placeholder,.b2s-form textarea::placeholder{color:#9eb4ba}.b2s-form input:focus,.b2s-form select:focus,.b2s-form textarea:focus{border-color:#d3b378;box-shadow:0 0 0 2px rgba(211,179,120,.18)}.b2s-form select option{color:#082d3d;background:#fff}.b2s-form textarea{min-height:130px;resize:vertical}.b2s-form .b2s-honeypot{position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden}.b2s-submit{justify-self:start;border:1px solid #d3b378;background:transparent;color:#fff;padding:16px 23px;font:inherit;font-size:14px;cursor:pointer;transition:background .2s,color .2s}.b2s-submit:hover,.b2s-submit:focus-visible{background:#d3b378;color:#00263d}.b2s-submit:disabled{opacity:.55;cursor:wait}.b2s-form-status{margin:0;font-size:14px;line-height:1.5}.b2s-form-status.success{color:#d3b378}.b2s-form-status.error{color:#ffb9ad}.b2s-form-note{margin:0;color:#b8ccd1;font-size:12px;line-height:1.5}.b2s-form-group{border-top:1px solid #335466;padding-top:18px;display:grid;gap:14px}.b2s-form-group legend{color:#d3b378;font-size:11px;letter-spacing:.13em;text-transform:uppercase}.b2s-form-file{padding:12px 0!important;border:0!important;background:transparent!important}.b2s-form-file::file-selector-button{border:1px solid #587483;background:transparent;color:#fff;padding:10px 12px;margin-right:12px;font:inherit;cursor:pointer}
@media(max-width:700px){.b2s-form-grid{grid-template-columns:1fr}.b2s-submit{width:100%}}
`

function localeCopy(lang: FormLocale) { return copy[lang] }

export function ContactForm({ lang }: { lang: FormLocale }) {
  const t = localeCopy(lang)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setError('')
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const response = await fetch('/api/forms/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, locale: lang, page_path: window.location.pathname, entry_path: window.location.pathname }) })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) throw new Error(result.error || t.error)
      form.reset()
      setStatus('success')
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : t.error)
      setStatus('error')
    }
  }
  return <>
    <style dangerouslySetInnerHTML={{ __html: styles }} />
    <form className="b2s-form" onSubmit={submit} noValidate>
      <div className="b2s-form-grid">
        <label>{t.fullName}<input name="full_name" required minLength={2} autoComplete="name" /></label>
        <label>{t.company}<input name="company" required minLength={2} autoComplete="organization" /></label>
        <label>{t.email}<input name="work_email" required type="email" autoComplete="email" /></label>
        <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label>{t.business}<input name="business" required minLength={2} placeholder={t.businessPlaceholder} /></label>
      <label>{t.interest}<select name="interest" required defaultValue=""><option value="" disabled>{t.required}</option>{t.interestOptions.map(option => <option key={option} value={option}>{option}</option>)}</select></label>
      <label>{t.challenge}<textarea name="challenge" required minLength={10} placeholder={t.challengePlaceholder} /></label>
      <input className="b2s-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="b2s-form-note">{t.privacy}</p>
      {status === 'success' && <p className="b2s-form-status success" role="status" aria-live="polite">{t.success}</p>}
      {status === 'error' && <p className="b2s-form-status error" role="alert">{error || t.error}</p>}
      <button className="b2s-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.send} <span aria-hidden="true">→</span></button>
    </form>
  </>
}

export function CareerForm({ lang }: { lang: FormLocale }) {
  const t = localeCopy(lang)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setError('')
    const data = new FormData(form)
    data.set('locale', lang)
    try {
      const response = await fetch('/api/forms/careers', { method: 'POST', body: data })
      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.ok) throw new Error(result.error || t.careerError)
      form.reset()
      setStatus('success')
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : t.careerError)
      setStatus('error')
    }
  }
  return <>
    <style dangerouslySetInnerHTML={{ __html: styles }} />
    <form className="b2s-form" onSubmit={submit} noValidate>
      <fieldset className="b2s-form-group"><legend>{t.position}</legend><label><span className="sr-only">{t.position}</span><select name="position" required defaultValue=""><option value="" disabled>{t.required}</option><optgroup label="Team">{positions.team.map(position => <option key={position} value={position}>{position}</option>)}</optgroup><optgroup label="Internship">{positions.internship.map(position => <option key={position} value={position}>{position}</option>)}</optgroup></select></label></fieldset>
      <div className="b2s-form-grid">
        <label>{t.fullName}<input name="full_name" required minLength={2} autoComplete="name" /></label>
        <label>{t.email}<input name="email" required type="email" autoComplete="email" /></label>
        <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>{t.city}<input name="city" autoComplete="address-level2" /></label>
      </div>
      <label>{t.area}<input name="area" required minLength={2} /></label>
      <label>{t.profile}<input name="profile_url" type="url" placeholder="https://" /></label>
      <label>{t.resume}<input className="b2s-form-file" name="resume" type="file" accept="application/pdf,.pdf" /></label>
      <label>{t.message}<textarea name="message" minLength={10} /></label>
      <input className="b2s-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="b2s-form-note">{t.privacy}</p>
      {status === 'success' && <p className="b2s-form-status success" role="status" aria-live="polite">{t.careerSuccess}</p>}
      {status === 'error' && <p className="b2s-form-status error" role="alert">{error || t.careerError}</p>}
      <button className="b2s-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? t.sending : t.apply} <span aria-hidden="true">→</span></button>
    </form>
  </>
}
