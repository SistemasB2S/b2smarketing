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

export function ContactWidget({ lang }: { lang: SiteLang }) {
  const [open, setOpen] = useState(false)
  const t = copy[lang]
  const message = lang === 'en' ? 'Hello B2S, I would like to talk about business growth.' : lang === 'pt-br' ? 'Olá B2S, gostaria de conversar sobre crescimento do negócio.' : 'Hola B2S, me gustaría hablar sobre el crecimiento de mi negocio.'
  return <>
  <style>{`.b2s-contact-widget{position:fixed;right:24px;bottom:24px;z-index:20;display:grid;justify-items:end;gap:10px}.b2s-contact-trigger{border:1px solid #d3b378;background:#00263d;color:#fff;padding:13px 17px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 26px rgba(0,20,35,.22);cursor:pointer}.b2s-contact-trigger span{color:#d3b378;font-size:18px}.b2s-contact-trigger b{font-size:12px;letter-spacing:.05em}.b2s-contact-panel{width:245px;background:#fff;color:#082d3d;border:1px solid #d3b378;padding:18px;box-shadow:0 10px 35px rgba(0,20,35,.2);display:grid;gap:12px;font-size:14px}.b2s-contact-panel strong{font:400 22px/1.15 Georgia,serif}.b2s-contact-panel a{padding:12px;text-decoration:none;border:1px solid #d3b378}.b2s-widget-whatsapp{background:#116b55;color:#fff!important;border-color:#116b55!important}.b2s-widget-form{background:#f4f3f0}@media(max-width:700px){.b2s-contact-widget{right:14px;bottom:14px}.b2s-contact-trigger b{display:none}.b2s-contact-trigger{width:48px;height:48px;border-radius:50%;justify-content:center;padding:0}.b2s-contact-panel{width:min(245px,calc(100vw - 28px))}}`}</style>
  <div className="b2s-contact-widget">
    {open && <div className="b2s-contact-panel" role="dialog" aria-label={t.title}><strong>{t.title}</strong><a className="b2s-widget-whatsapp" href={`https://wa.me/13213375590?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">◉ {t.whatsapp}</a><Link className="b2s-widget-form" href={localHref(lang, 'contact')}>↗ {t.form}</Link></div>}
    <button className="b2s-contact-trigger" type="button" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-label={open ? t.close : t.label}><span aria-hidden="true">{open ? '×' : '◉'}</span><b>{open ? t.close : t.label}</b></button>
  </div></>
}
