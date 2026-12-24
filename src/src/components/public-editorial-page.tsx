import Link from 'next/link'
import type { PublicEditorial } from '@/lib/public-editorial'

const labels = {
  en: { back: 'Back to Our Work', editorial: 'Editorial project', related: 'B2S Marketing · Published content' },
  'pt-br': { back: 'Voltar para Nosso trabalho', editorial: 'Projeto editorial', related: 'B2S Marketing · Conteúdo publicado' },
  es: { back: 'Volver a Nuestro trabajo', editorial: 'Proyecto editorial', related: 'B2S Marketing · Contenido publicado' },
} as const

export default function PublicEditorialPage({ record, lang }: { record: PublicEditorial; lang: 'en' | 'pt-br' | 'es' }) {
  const text = labels[lang]
  const body = record.body || {}
  const sections = Array.isArray(body.sections) ? body.sections : []
  const backPath = record.content_type === 'insight'
    ? (lang === 'en' ? '/insights' : lang === 'pt-br' ? '/conteudos' : '/contenidos')
    : (lang === 'en' ? '/our-work' : lang === 'pt-br' ? '/projetos' : '/proyectos')
  return <main style={{ minHeight: '100vh', background: '#f4f3f0', color: '#00263d', padding: 'clamp(28px, 8vw, 110px)', fontFamily: 'Arial, sans-serif' }}>
    <div style={{ maxWidth: 980, margin: '0 auto' }}>
      <p style={{ color: '#8d6b38', letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 11 }}>{text.editorial}</p>
      <h1 style={{ fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: 'clamp(44px, 7vw, 92px)', lineHeight: 1, margin: '18px 0 28px' }}>{record.title || record.slug}</h1>
      {record.excerpt && <p style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(22px, 3vw, 34px)', lineHeight: 1.3, maxWidth: 760 }}>{record.excerpt}</p>}
      <div style={{ borderTop: '1px solid #c3cfcd', marginTop: 50, paddingTop: 35, fontSize: 18, lineHeight: 1.7 }}>
        {sections.length ? sections.map((section, index) => <section key={index} style={{ marginBottom: 42 }}><h2 style={{ fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: 34 }}>{typeof section === 'object' && section && 'title' in section ? String(section.title) : `${text.related} ${index + 1}`}</h2><p>{typeof section === 'object' && section && 'text' in section ? String(section.text) : JSON.stringify(section)}</p></section>) : <p>{record.excerpt || text.related}</p>}
      </div>
      <Link href={`/${lang}${backPath}`} style={{ display: 'inline-block', marginTop: 28, color: '#8d6b38', textDecoration: 'none' }}>← {text.back}</Link>
    </div>
  </main>
}
