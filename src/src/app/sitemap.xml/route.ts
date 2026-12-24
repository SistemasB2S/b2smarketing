import { NextResponse } from 'next/server'

const routes = [
  ['/en','en-US'], ['/pt-br','pt-BR'], ['/es','es'],
  ['/en/about','en-US'], ['/pt-br/sobre','pt-BR'], ['/es/nosotros','es'],
  ['/en/about/ecosystem','en-US'], ['/pt-br/sobre/ecosystem','pt-BR'], ['/es/nosotros/ecosystem','es'],
  ['/en/about/leadership','en-US'], ['/pt-br/sobre/leadership','pt-BR'], ['/es/nosotros/leadership','es'],
  ['/en/about/our-people','en-US'], ['/pt-br/sobre/our-people','pt-BR'], ['/es/nosotros/our-people','es'],
  ['/en/about/global-presence','en-US'], ['/pt-br/sobre/global-presence','pt-BR'], ['/es/nosotros/global-presence','es'],
  ['/en/our-work','en-US'], ['/pt-br/projetos','pt-BR'], ['/es/proyectos','es'],
  ['/en/our-work/projects','en-US'], ['/pt-br/projetos/projects','pt-BR'], ['/es/proyectos/projects','es'],
  ['/en/our-work/case-studies','en-US'], ['/pt-br/projetos/case-studies','pt-BR'], ['/es/proyectos/case-studies','es'],
  ['/en/our-work/results','en-US'], ['/pt-br/projetos/results','pt-BR'], ['/es/proyectos/results','es'],
  ['/en/insights','en-US'], ['/pt-br/conteudos','pt-BR'], ['/es/contenidos','es'],
  ['/en/careers','en-US'], ['/pt-br/carreiras','pt-BR'], ['/es/carreras','es'],
  ['/en/contact','en-US'], ['/pt-br/contato','pt-BR'], ['/es/contacto','es'],
  ['/en/privacy-policy','en-US'], ['/pt-br/privacy-policy','pt-BR'], ['/es/privacy-policy','es'],
  ['/en/terms-of-use','en-US'], ['/pt-br/terms-of-use','pt-BR'], ['/es/terms-of-use','es'],
]

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(([path]) => `<url><loc>https://www.b2smarketing.com${path}</loc></url>`).join('')}</urlset>`
  return new NextResponse(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
