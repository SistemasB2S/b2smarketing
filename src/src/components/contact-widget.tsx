'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { SiteLang } from './site-chrome'
import { localHref } from './site-chrome'

const copy = {
  en: { label: 'Talk to B2S', title: 'How would you like to start?', whatsapp: 'Open WhatsApp', form: 'Send a message', close: 'Close' },
  'pt-br': { label: 'Fale com a B2S', title: 'Como você prefere começar?', whatsapp: 'Abrir WhatsApp', form: 'Enviar uma mensagem', close: 'Fechar' },
  es: { label: 'Hable con B2S', title: '¿Cómo prefiere comenzar?', whatsapp: 'Abrir WhatsApp', form: 'Enviar un mensaje', close: 'Cerrar' },
} as const

function WhatsAppIcon() {
  return <svg className="b2s-wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 3.5A11.8 11.8 0 0 0 12.08 0C5.55 0 .24 5.3.24 11.83c0 2.08.54 4.1 1.57 5.88L.14 24l6.45-1.64a11.82 11.82 0 0 0 5.49 1.36h.01c6.52 0 11.82-5.3 11.82-11.83 0-3.16-1.23-6.13-3.41-8.39ZM12.1 21.74h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.83.98 1.02-3.73-.23-.38a9.86 9.86 0 0 1-1.51-5.2C2.14 6.37 6.6 1.91 12.09 1.91c2.66 0 5.15 1.04 7.03 2.93a9.88 9.88 0 0 1 2.91 7.05c0 5.49-4.46 9.85-9.93 9.85Zm5.42-7.39c-.3-.15-1.78-.88-2.05-.98-.27-.1-.47-.15-.67.15-.2.3-.77.98-.94 1.18-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.44-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.1 4.49.71.31 1.27.5 1.7.64.72.23 1.38.2 1.9.12.58-.09 1.78-.72 2.03-1.42.25-.69.25-1.29.17-1.42-.08-.12-.27-.2-.57-.35Z"/></svg>
}

export function ContactWidget({ lang }: { lang: SiteLang }) {
  const [open, setOpen] = useState(false)
  const t = copy[lang]
  const message = lang === 'en' ? 'Hello B2S, I would like to talk about business growth.' : lang === 'pt-br' ? 'Olá B2S, gostaria de conversar sobre crescimento do negócio.' : 'Hola B2S, me gustaría hablar sobre el crecimiento de mi negocio.'
  return <>
  <style>{`.b2s-contact-widget{position:fixed;right:24px;bottom:24px;z-index:20;display:grid;justify-items:end;gap:10px}.b2s-contact-trigger{border:1px solid #d3b378;background:#00263d;color:#fff;padding:13px 17px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 26px rgba(0,20,35,.22);cursor:pointer}.b2s-contact-trigger span{color:#d3b378;font-size:18px;display:grid;place-items:center}.b2s-contact-trigger b{font-size:12px;letter-spacing:.05em}.b2s-wa-icon{width:18px;height:18px;display:block}.b2s-contact-panel{width:245px;background:#fff;color:#082d3d;border:1px solid #d3b378;padding:18px;box-shadow:0 10px 35px rgba(0,20,35,.2);display:grid;gap:12px;font-size:14px}.b2s-contact-panel strong{font:400 22px/1.15 Georgia,serif}.b2s-contact-panel a{padding:12px;text-decoration:none;border:1px solid #d3b378;display:flex;align-items:center;gap:8px}.b2s-widget-whatsapp{background:#116b55;color:#fff!important;border-color:#116b55!important}.b2s-widget-form{background:#f4f3f0}@media(max-width:700px){.b2s-contact-widget{right:14px;bottom:14px}.b2s-contact-trigger b{display:none}.b2s-contact-trigger{width:48px;height:48px;border-radius:50%;justify-content:center;padding:0}.b2s-contact-panel{width:min(245px,calc(100vw - 28px))}}`}</style>
  <div className="b2s-contact-widget">
    {open && <div className="b2s-contact-panel" role="dialog" aria-label={t.title}><strong>{t.title}</strong><a className="b2s-widget-whatsapp" href={`https://wa.me/13213375590?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> {t.whatsapp}</a><Link className="b2s-widget-form" href={localHref(lang, 'contact')}>↗ {t.form}</Link></div>}
    <button className="b2s-contact-trigger" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? t.close : t.label}><span aria-hidden="true">{open ? '×' : <WhatsAppIcon />}</span><b>{open ? t.close : t.label}</b></button>
  </div></>
}
