import Link from 'next/link'
import { CareerForm, ContactForm, FormLocale } from './forms'

const pageCopy = {
  en: {
    about: 'About Us', work: 'Our Work', insights: 'Insights', careers: 'Careers', talk: "Let's Talk", contactKicker: '08 / LET’S TALK', contactTitle: 'Ready to move your business forward?', contactIntro: 'Tell us where the business is today and where you want to take it. We will bring the right combination of Brand, Sales and Software to the first conversation.', careersKicker: 'CAREERS', careersTitle: 'Build the next chapter of your career with B2S.', careersIntro: 'We are looking for people who connect sharp thinking, responsible execution and curiosity about business growth. Choose an opportunity and tell us how you could make a difference.', open: 'Open opportunities', apply: 'Apply for an opportunity', home: 'B2S Marketing', language: 'Language',
  },
  'pt-br': {
    about: 'Sobre nós', work: 'Nosso trabalho', insights: 'Insights', careers: 'Carreiras', talk: 'Vamos conversar', contactKicker: '08 / VAMOS CONVERSAR', contactTitle: 'Pronto para levar seu negócio adiante?', contactIntro: 'Conte onde o negócio está hoje e aonde você quer chegar. Levaremos a combinação certa de Brand, Sales e Software para a primeira conversa.', careersKicker: 'CARREIRAS', careersTitle: 'Construa o próximo capítulo da sua carreira com a B2S.', careersIntro: 'Buscamos pessoas que conectem pensamento estratégico, execução responsável e curiosidade sobre crescimento empresarial. Escolha uma oportunidade e conte como você pode fazer a diferença.', open: 'Vagas em aberto', apply: 'Candidate-se a uma oportunidade', home: 'B2S Marketing', language: 'Idioma',
  },
  es: {
    about: 'Sobre nosotros', work: 'Nuestro trabajo', insights: 'Insights', careers: 'Carreras', talk: 'Hablemos', contactKicker: '08 / HABLEMOS', contactTitle: '¿Listo para llevar su negocio adelante?', contactIntro: 'Cuéntenos dónde está hoy el negocio y hacia dónde quiere llevarlo. Llevaremos la combinación adecuada de Brand, Sales y Software a la primera conversación.', careersKicker: 'CARRERAS', careersTitle: 'Construya el próximo capítulo de su carrera con B2S.', careersIntro: 'Buscamos personas que conecten pensamiento estratégico, ejecución responsable y curiosidad por el crecimiento empresarial. Elija una oportunidad y cuéntenos cómo podría marcar la diferencia.', open: 'Vacantes abiertas', apply: 'Postúlese a una oportunidad', home: 'B2S Marketing', language: 'Idioma',
  },
} as const

const paths = { en: { about: '/about/ecosystem', work: '/our-work/projects', insights: '/insights', careers: '/careers', contact: '/contact' }, 'pt-br': { about: '/sobre/ecosystem', work: '/projetos/projects', insights: '/conteudos', careers: '/carreiras', contact: '/contato' }, es: { about: '/nosotros/ecosystem', work: '/proyectos/projects', insights: '/contenidos', careers: '/carreras', contact: '/contacto' } } as const

function route(lang: FormLocale, path: string) { return `/${lang}${path}` }

function Shell({ lang, section, children }: { lang: FormLocale; section: 'contact' | 'careers'; children: React.ReactNode }) {
  const t = pageCopy[lang]
  return <div className="b2s-form-page">
    <style dangerouslySetInnerHTML={{ __html: `
      .b2s-form-page{min-height:100vh;background:#f4f3f0;color:#082d3d;font-family:Arial,sans-serif}.b2s-form-page *{box-sizing:border-box}.b2s-form-page a{color:inherit}.b2s-form-header{height:88px;background:#fff;border-bottom:1px solid #d5dcda;display:flex;align-items:center;gap:38px;padding:0 5vw;position:relative;z-index:2}.b2s-form-logo{font-family:Georgia,serif;font-size:36px;letter-spacing:-.12em;text-decoration:none;color:#00263d;margin-right:26px}.b2s-form-nav{display:flex;align-items:center;gap:30px;font-size:13px}.b2s-form-nav a{text-decoration:none}.b2s-form-nav a:hover,.b2s-form-nav a:focus-visible{color:#b8955d}.b2s-form-tools{margin-left:auto;display:flex;align-items:center;gap:18px;font-size:12px}.b2s-form-tools select{border:0;background:transparent;color:#082d3d;font:inherit}.b2s-form-hero{background:#00263d;color:#fff;padding:clamp(80px,11vw,170px) 7vw 100px;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,.7fr);gap:8vw;align-items:end}.b2s-form-hero h1{font:400 clamp(48px,7vw,100px)/.98 Georgia,serif;letter-spacing:-.03em;margin:14px 0 0;max-width:900px}.b2s-form-kicker{margin:0;color:#d3b378;letter-spacing:.16em;font-size:11px;text-transform:uppercase}.b2s-form-intro{color:#c9d9dd;max-width:460px;font-size:17px;line-height:1.65;margin:0}.b2s-form-section{padding:90px 7vw;display:grid;grid-template-columns:minmax(250px,.65fr) minmax(0,1fr);gap:8vw;border-bottom:1px solid #d1d9d7}.b2s-form-section h2{font:400 clamp(40px,5vw,72px)/1.02 Georgia,serif;margin:0}.b2s-form-section p{line-height:1.65}.b2s-form-careers{background:#00263d;color:#fff}.b2s-form-careers .b2s-form-section{border-color:#335466}.b2s-form-careers .b2s-form-section h2{color:#fff}.b2s-form-opportunities{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:35px}.b2s-form-opportunities article{border-top:1px solid #52717e;padding-top:16px}.b2s-form-opportunities h3{font:400 23px/1.15 Georgia,serif;margin:0 0 8px}.b2s-form-opportunities p{margin:0;color:#bfd0d4;font-size:14px}.b2s-form-footer{background:#001b2a;color:#fff;padding:36px 7vw;display:flex;justify-content:space-between;gap:25px;align-items:center}.b2s-form-footer a{text-decoration:none}.b2s-form-footer small{color:#b9cbd0}@media(max-width:850px){.b2s-form-header{height:auto;min-height:76px;padding:16px 6vw;gap:14px;flex-wrap:wrap}.b2s-form-logo{margin-right:auto}.b2s-form-nav{order:3;width:100%;overflow-x:auto;gap:20px;padding-bottom:2px}.b2s-form-tools{margin-left:0}.b2s-form-hero{grid-template-columns:1fr;padding:90px 7vw 70px;gap:35px}.b2s-form-section{grid-template-columns:1fr;padding:70px 7vw;gap:38px}.b2s-form-opportunities{grid-template-columns:1fr}.b2s-form-footer{display:grid}}
    ` }} />
    <header className="b2s-form-header">
      <Link className="b2s-form-logo" href={route(lang, '/')}>B2S</Link>
      <nav className="b2s-form-nav" aria-label="Primary navigation"><Link href={route(lang, paths[lang].about)}>{t.about}</Link><Link href={route(lang, paths[lang].work)}>{t.work}</Link><Link href={route(lang, paths[lang].insights)}>{t.insights}</Link><Link href={route(lang, paths[lang].careers)}>{t.careers}</Link><Link href={route(lang, paths[lang].contact)}>{t.talk}</Link></nav>
      <div className="b2s-form-tools"><span aria-hidden="true">◎</span><span className="sr-only">{t.language}</span><nav aria-label={t.language}><Link href={route('en', paths.en[section])} aria-current={lang === 'en' ? 'page' : undefined}>EN</Link> · <Link href={route('pt-br', paths['pt-br'][section])} aria-current={lang === 'pt-br' ? 'page' : undefined}>PT</Link> · <Link href={route('es', paths.es[section])} aria-current={lang === 'es' ? 'page' : undefined}>ES</Link></nav></div>
    </header>{children}
    <footer className="b2s-form-footer"><Link className="b2s-form-logo" href={route(lang, '/')}>B2S</Link><small>{t.about} · {t.work} · {t.insights} · {t.careers}</small></footer>
  </div>
}

export function ContactPage({ lang }: { lang: FormLocale }) {
  const t = pageCopy[lang]
  return <Shell lang={lang} section="contact"><main><section className="b2s-form-hero"><div><p className="b2s-form-kicker">{t.contactKicker}</p><h1>{t.contactTitle}</h1></div><p className="b2s-form-intro">{t.contactIntro}</p></section><section className="b2s-form-section"><div><h2>{lang === 'en' ? 'Start the conversation.' : lang === 'pt-br' ? 'Comece a conversa.' : 'Comience la conversación.'}</h2></div><ContactForm lang={lang} /></section></main></Shell>
}

export function CareersPage({ lang }: { lang: FormLocale }) {
  const t = pageCopy[lang]
  const team = positionsText(lang, 'team')
  const internship = positionsText(lang, 'internship')
  return <Shell lang={lang} section="careers"><main className="b2s-form-careers"><section className="b2s-form-hero"><div><p className="b2s-form-kicker">{t.careersKicker}</p><h1>{t.careersTitle}</h1></div><p className="b2s-form-intro">{t.careersIntro}</p></section><section className="b2s-form-section"><div><h2>{t.open}</h2><div className="b2s-form-opportunities"><article><h3>{lang === 'en' ? 'Team' : lang === 'pt-br' ? 'Equipe' : 'Equipo'}</h3>{team.map((position) => <p key={position}>{position}</p>)}</article><article><h3>{lang === 'en' ? 'Internship' : lang === 'pt-br' ? 'Estágio' : 'Pasantía'}</h3>{internship.map((position) => <p key={position}>{position}</p>)}</article></div></div><div><p className="b2s-form-kicker">{t.apply}</p><CareerForm lang={lang} /></div></section></main></Shell>
}

function positionsText(lang: FormLocale, kind: 'team' | 'internship') {
  const values = kind === 'team' ? ['Social Media', 'Designer', 'Atendimento', 'Assistente Comercial', 'Closer (vendas)', 'Analista de Performance Digital'] : ['Atendimento de Contas', 'Designer', 'Social Media']
  if (lang === 'en') return kind === 'team' ? ['Social Media', 'Designer', 'Client Service', 'Sales Assistant', 'Closer (sales)', 'Digital Performance Analyst'] : ['Account Intern', 'Design Intern', 'Social Media Intern']
  if (lang === 'es') return kind === 'team' ? ['Social Media', 'Diseñador/a', 'Atención al cliente', 'Asistente comercial', 'Closer (ventas)', 'Analista de performance digital'] : ['Atención de cuentas', 'Diseño', 'Social Media']
  return values
}
