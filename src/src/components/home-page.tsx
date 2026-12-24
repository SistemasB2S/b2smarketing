import Link from 'next/link'
import { SiteFooter, SiteHeader, localHref, type SiteLang } from './site-chrome'
import { ContactWidget } from './contact-widget'

const c = {
  en: { kicker: 'B2S MARKETING · BUSINESS GROWTH PARTNER', title: 'Create Demand. Drive Sales. Enable Scale.', intro: 'Industrial marketing, sales strategy and custom software working as one growth system.', explore: 'Explore our capabilities', what: 'One partner. Three capabilities. Everything connected.', work: 'Work that moves businesses forward.', approach: 'Understand. Structure. Accelerate.', talk: 'Ready to move your business forward?', start: 'Start the conversation' },
  'pt-br': { kicker: 'B2S MARKETING · ACELERADORA DE NEGÓCIOS', title: 'Criamos demanda. Impulsionamos vendas. Escalamos negócios.', intro: 'Marketing industrial, estratégia comercial e software personalizado trabalhando como um único sistema de crescimento.', explore: 'Conheça nossas competências', what: 'Um parceiro. Três competências. Tudo conectado.', work: 'Trabalhos que movem negócios adiante.', approach: 'Entender. Estruturar. Acelerar.', talk: 'Pronto para levar seu negócio adiante?', start: 'Comece a conversa' },
  es: { kicker: 'B2S MARKETING · SOCIO DE CRECIMIENTO EMPRESARIAL', title: 'Creamos demanda. Impulsamos ventas. Habilitamos la escala.', intro: 'Marketing industrial, estrategia comercial y software personalizado trabajando como un único sistema de crecimiento.', explore: 'Conozca nuestras capacidades', what: 'Un socio. Tres capacidades. Todo conectado.', work: 'Trabajo que impulsa los negocios.', approach: 'Comprender. Estructurar. Acelerar.', talk: '¿Listo para llevar su negocio adelante?', start: 'Comience la conversación' },
} as const

export function HomePage({ lang }: { lang: SiteLang }) {
  const t = c[lang]
  const capabilities = lang === 'en' ? [['Brand', 'Create demand.', '/brand'], ['Sales', 'Drive sales.', '/sales'], ['Software', 'Enable scale.', '/software']] : lang === 'pt-br' ? [['Brand', 'Cria demanda.', '/marca'], ['Sales', 'Impulsiona vendas.', '/vendas'], ['Software', 'Permite escala.', '/software']] : [['Brand', 'Crea demanda.', '/marca'], ['Sales', 'Impulsa ventas.', '/ventas'], ['Software', 'Habilita la escala.', '/software']]
  return <div className="b2s-home"><SiteHeader lang={lang}/><main>
    <section className="b2s-home-hero"><div><p className="b2s-home-kicker">{t.kicker}</p><h1>{t.title}</h1><p className="b2s-home-intro">{t.intro}</p><Link className="b2s-home-button" href={localHref(lang, 'about')}>{t.explore} <span>→</span></Link></div><div className="b2s-home-visual" aria-label="Industrial growth visual"><span>B2S</span></div></section>
    <section className="b2s-home-section"><div><p className="b2s-home-kicker">02 / WHAT WE DO</p><h2>{t.what}</h2></div><div className="b2s-capability-list">{capabilities.map(([name, desc, path]) => <Link key={name} href={localHref(lang, path)}><span>{name}</span><strong>{desc}</strong><em>↗</em></Link>)}</div></section>
    <section className="b2s-home-section b2s-home-work"><div><p className="b2s-home-kicker">04 / SELECTED WORK</p><h2>{t.work}</h2></div><div className="b2s-home-projects"><span>Itron</span><span>Helukabel</span><span>Waloria</span></div></section>
    <section className="b2s-home-section b2s-home-approach"><div><p className="b2s-home-kicker">05 / OUR APPROACH</p><h2>{t.approach}</h2></div><p>{lang === 'en' ? 'A data-driven method for turning opportunities into growth.' : lang === 'pt-br' ? 'Um método orientado por dados para transformar oportunidades em crescimento.' : 'Un método basado en datos para convertir oportunidades en crecimiento.'}</p></section>
    <section className="b2s-home-cta"><p className="b2s-home-kicker">08 / LET’S TALK</p><h2>{t.talk}</h2><Link className="b2s-home-button light" href={localHref(lang, 'contact')}>{t.start} <span>→</span></Link></section>
    </main><SiteFooter lang={lang}/><ContactWidget lang={lang}/></div>
}
