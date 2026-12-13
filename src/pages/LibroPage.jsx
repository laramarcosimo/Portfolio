import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import FlipBook from '../components/case/FlipBook'
import ProjectNavigation from '../components/case/ProjectNavigation'
import ReadingProgress from '../components/case/ReadingProgress'
import { libroContent } from '../data/libro'
import { useContent } from '../data/useContent'
import { useLanguage } from '../i18n/LanguageContext'
import { useUi } from '../i18n/ui'
import '../styles/libro.css'

const reveal = { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }

/** «El eco de los límites»: el libro se hojea en pantalla, como uno de papel. */
export default function LibroPage() {
  const { lang } = useLanguage()
  const c = libroContent[lang] ?? libroContent.es
  const t = useUi()
  const { projects } = useContent()

  return (
    <main className="cs lb" data-project="eco-de-los-limites">
      <ReadingProgress />

      <header className="lb-hero">
        <div className="lb-wrap">
          <Link to="/proyectos" className="lb-back"><ArrowLeft size={14} strokeWidth={1.5} /> {t.proyectos}</Link>
          <p className="lb-label">{c.label}</p>
          <h1 className="lb-title">{c.title}</h1>
          <p className="lb-line">{c.line}</p>
          <ul className="lb-tags">{c.tags.map((x) => <li key={x}>{x}</li>)}<li>{c.year}</li></ul>
          <dl className="lb-facts">{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div className="lb-wrap lb-book">
          <h2 className="lb-kicker">{c.hojear}</h2>
          <FlipBook pages={c.pages} labels={c.labels} />
        </div>
      </header>

      <motion.section className="lb-section" {...reveal}>
        <div className="lb-wrap lb-narrow">
          <h2 className="lb-h2">{c.retoTitle}</h2>
          <p className="lb-text">{c.reto}</p>
          <h2 className="lb-h2">{c.ideaTitle}</h2>
          {c.idea.map((p) => <p key={p} className="lb-text">{p}</p>)}
          <h2 className="lb-h2">{c.diseñoTitle}</h2>
          <p className="lb-text">{c.diseño}</p>
        </div>
      </motion.section>

      <section className="cs-cta-band">
        <div className="cs-wrap cs-cta-inner">
          <div>
            <h2 className="cs-cta-title">{t.cierreTitulo}</h2>
            <p className="cs-cta-text">{t.cierreTexto}</p>
          </div>
          <Link to="/contacto#formulario" className="cs-cta-btn cs-cta-btn--lilac">{t.cierreBoton} →</Link>
        </div>
      </section>
      <ProjectNavigation slug="eco-de-los-limites" projects={projects} t={t} />
    </main>
  )
}
