import Link from 'next/link'
import { SiteFooter, SiteHeader, localHref, type SiteLang } from './site-chrome'

const data = {
  en: { Brand: ['Brand', 'Create demand through positioning, communications and market presence.'], Sales: ['Sales', 'Drive sales through clear processes, enablement and commercial intelligence.'], Software: ['Software', 'Enable scale with systems, integrations and custom digital products.'] },
  'pt-br': { Brand: ['Brand', 'Crie demanda por meio de posicionamento, comunicação e presença de mercado.'], Sales: ['Sales', 'Impulsione vendas com processos claros, capacitação e inteligência comercial.'], Software: ['Software', 'Permita escala com sistemas, integrações e produtos digitais personalizados.'] },
  es: { Brand: ['Brand', 'Cree demanda mediante posicionamiento, comunicación y presencia de mercado.'], Sales: ['Sales', 'Impulse ventas con procesos claros, habilitación e inteligencia comercial.'], Software: ['Software', 'Habilite la escala con sistemas, integraciones y productos digitales personalizados.'] },
} as const

export function ExpertisePage({ lang, capability }: { lang: SiteLang; capability: 'Brand' | 'Sales' | 'Software' }) {
  const item = data[lang][capability]
  const work = lang === 'en' ? 'See selected work' : lang === 'pt-br' ? 'Ver trabalhos selecionados' : 'Ver trabajos seleccionados'
  return <div className="b2s-expertise"><SiteHeader lang={lang}/><main><section className="b2s-expertise-hero"><p className="b2s-home-kicker">B2S MARKETING · {capability.toUpperCase()}</p><h1>{item[0]}</h1><p>{item[1]}</p></section><section className="b2s-expertise-body"><h2>{item[1]}</h2><Link className="b2s-home-button" href={localHref(lang, 'work')}>{work} <span>→</span></Link></section></main><SiteFooter lang={lang}/></div>
}
