import { SiteFooter, SiteHeader, type SiteLang } from './site-chrome'
import { ContactWidget } from './contact-widget'

export function LegalPage({ lang, kind }: { lang: SiteLang; kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? (lang === 'en' ? 'Privacy Policy' : lang === 'pt-br' ? 'Política de privacidade' : 'Política de privacidad') : (lang === 'en' ? 'Terms of Use' : lang === 'pt-br' ? 'Termos de uso' : 'Términos de uso')
  const body = lang === 'en' ? 'This page presents the governing information for visitors and business contacts of B2S Marketing. Personal information is used only to respond to requests, evaluate applications and operate the website securely.' : lang === 'pt-br' ? 'Esta página apresenta as informações aplicáveis aos visitantes e contatos comerciais da B2S Marketing. Os dados pessoais são utilizados somente para responder solicitações, avaliar candidaturas e operar o site com segurança.' : 'Esta página presenta la información aplicable a visitantes y contactos comerciales de B2S Marketing. Los datos personales se utilizan únicamente para responder solicitudes, evaluar candidaturas y operar el sitio de forma segura.'
  return <div className="b2s-legal"><SiteHeader lang={lang}/><main><p className="b2s-home-kicker">B2S MARKETING</p><h1>{title}</h1><p>{body}</p><h2>{lang === 'en' ? 'Contact' : lang === 'pt-br' ? 'Contato' : 'Contacto'}</h2><p>site@b2smarketing.com</p></main><SiteFooter lang={lang}/><ContactWidget lang={lang}/></div>
}
