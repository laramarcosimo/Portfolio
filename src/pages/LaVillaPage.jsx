import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectNavigation from '../components/case/ProjectNavigation'
import ReadingProgress from '../components/case/ReadingProgress'
import { laVillaContent } from '../data/laVilla'
import { useContent } from '../data/useContent'
import { useLanguage } from '../i18n/LanguageContext'
import { useUi } from '../i18n/ui'
import '../styles/lavilla.css'

const reveal = { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }

/** Cartel de la Feria de la Enseñanza: página propia y corta, con el cartel como protagonista. */
export default function LaVillaPage() {
  const { lang } = useLanguage()
  const c = laVillaContent[lang] ?? laVillaContent.es
  const t = useUi()
  const { projects } = useContent()

  return (
    <main className="cs lv" data-project="feria-la-villa">
      <ReadingProgress />

      <header className="lv-hero">
        <div className="lv-wrap lv-hero-grid">
          <div>
            <Link to="/proyectos" className="lv-back"><ArrowLeft size={14} strokeWidth={1.5} /> {t.proyectos}</Link>
            <p className="lv-label">{c.label}</p>
            <h1 className="lv-title">{c.title}</h1>
            <p className="lv-line">{c.line}</p>
            <ul className="lv-tags">{c.tags.map((x) => <li key={x}>{x}</li>)}<li>{c.year}</li></ul>
            <dl className="lv-facts">{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <img className="lv-poster" src={c.cartel.src} alt={c.alt.cartel} width={c.cartel.w} height={c.cartel.h} fetchPriority="high" />
        </div>
      </header>

      <motion.section className="lv-section" {...reveal}>
        <div className="lv-wrap lv-narrow">
          <h2 className="lv-h2">{c.retoTitle}</h2>
          <p className="lv-text">{c.reto}</p>
        </div>
      </motion.section>

      <motion.section className="lv-section" {...reveal}>
        <div className="lv-wrap">
          <h2 className="lv-h2">{c.procesoTitle}</h2>
          <div className="lv-process">
            <ol className="lv-steps">
              {c.pasos.map(([h, d], i) => <li key={h}><span className="lv-num">{String(i + 1).padStart(2, '0')}</span><div><h3>{h}</h3><p>{d}</p></div></li>)}
            </ol>
            <img className="lv-sticky" src={c.cartel.src} alt={c.alt.cartel} width={c.cartel.w} height={c.cartel.h} loading="lazy" />
          </div>
        </div>
      </motion.section>

      <motion.section className="lv-section" {...reveal}>
        <div className="lv-wrap lv-narrow">
          <h2 className="lv-h2">{c.colorTitle}</h2>
          <div className="lv-colors">{c.colors.map((k) => <div key={k}><span style={{ background: k }} /><code>{k}</code></div>)}</div>
          <p className="lv-text">{c.colorText}</p>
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
      <ProjectNavigation slug="feria-la-villa" projects={projects} t={t} />
    </main>
  )
}
