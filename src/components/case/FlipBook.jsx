import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'

/**
 * Libro que se hojea: cada hoja tiene dos caras y gira sobre el lomo con CSS 3D.
 * pages[0] es la portada (sola a la derecha) y la última, la contraportada (sola a la izquierda).
 */
export default function FlipBook({ pages, labels }) {
  const sheets = []
  for (let i = 0; i < pages.length; i += 2) sheets.push([pages[i], pages[i + 1]])
  const [flipped, setFlipped] = useState(0) // hojas ya pasadas
  const total = sheets.length
  const [big, setBig] = useState(false) // libro a pantalla completa

  const next = useCallback(() => setFlipped((f) => Math.min(f + 1, total)), [total])
  const prev = useCallback(() => setFlipped((f) => Math.max(f - 1, 0)), [])

  // Con el libro en grande, la página de detrás no se desplaza
  useEffect(() => {
    if (!big) return undefined
    const o = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = o }
  }, [big])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'Escape') setBig(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  // Cerrado, el libro se centra sobre la portada; al final, sobre la contraportada
  const shift = flipped === 0 ? '-25%' : flipped === total ? '25%' : '0%'
  const left = flipped * 2 // índice de la página visible a la izquierda (1-based en el contador)

  return (
    <div className="flipbook" data-big={big || undefined} role={big ? 'dialog' : undefined} aria-modal={big || undefined}>
      {big && <button type="button" className="flipbook-close" onClick={() => setBig(false)} aria-label={labels.close}><X size={20} /></button>}
      <div className="flipbook-stage" style={{ '--shift': shift }}>
        <button type="button" className="flipbook-hit flipbook-hit--prev" onClick={prev} disabled={flipped === 0} aria-label={labels.prev} />
        <button type="button" className="flipbook-hit flipbook-hit--next" onClick={next} disabled={flipped === total} aria-label={labels.next} />
        {sheets.map(([front, back], i) => {
          const isFlipped = i < flipped
          return (
            <div key={front.src} className="flipbook-sheet" data-flipped={isFlipped || undefined} data-visible={i === flipped || i === flipped - 1 || undefined} style={{ zIndex: isFlipped ? i + 1 : total - i }}>
              <div className="flipbook-face flipbook-face--front" role="img" aria-label={front.alt} style={{ backgroundImage: `url(${front.src})` }} />
              {back && <div className="flipbook-face flipbook-face--back" role="img" aria-label={back.alt} style={{ backgroundImage: `url(${back.src})` }} />}
            </div>
          )
        })}
      </div>
      <div className="flipbook-controls">
        <button type="button" onClick={prev} disabled={flipped === 0} aria-label={labels.prev}><ChevronLeft size={18} /></button>
        <span aria-live="polite">{flipped === 0 ? labels.cover : flipped === total ? labels.back : `${left} – ${left + 1} / ${pages.length}`}</span>
        <button type="button" onClick={next} disabled={flipped === total} aria-label={labels.next}><ChevronRight size={18} /></button>
        {!big && <button type="button" className="flipbook-big" onClick={() => setBig(true)} aria-label={labels.big} title={labels.big}><Maximize2 size={16} /></button>}
      </div>
    </div>
  )
}
