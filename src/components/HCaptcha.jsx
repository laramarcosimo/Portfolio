import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HCAPTCHA_SITEKEY } from '../lib/contactForm'

const SCRIPT_ID = 'hcaptcha-api'
let loading = null

/** Carga el script de hCaptcha una sola vez, y solo en la página que lo usa. */
function loadHCaptcha() {
  if (window.hcaptcha) return Promise.resolve(window.hcaptcha)
  if (loading) return loading
  loading = new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.id = SCRIPT_ID
    s.src = 'https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off'
    s.async = true
    s.defer = true
    s.onload = () => (window.hcaptcha ? resolve(window.hcaptcha) : reject(new Error('hcaptcha')))
    s.onerror = () => {
      loading = null
      s.remove()
      reject(new Error('hcaptcha'))
    }
    document.head.appendChild(s)
  })
  return loading
}

/**
 * Casilla de hCaptcha. Devuelve el token por onToken (o '' si caduca). onFail avisa si el script no carga
 * (bloqueador de anuncios, sin red) para que el formulario ofrezca el correo directo.
 * Cambiar `theme` o `lang` vuelve a pintar la casilla (hCaptcha no los cambia en caliente).
 */
export default function HCaptcha({ theme, lang, onToken, onFail, resetKey }) {
  const box = useRef(null)
  const cb = useRef({ onToken, onFail })
  useLayoutEffect(() => {
    cb.current = { onToken, onFail }
  })
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let id = null
    let alive = true
    loadHCaptcha()
      .then((h) => {
        if (!alive || !box.current) return
        id = h.render(box.current, {
          sitekey: HCAPTCHA_SITEKEY,
          theme,
          hl: lang,
          callback: (token) => cb.current.onToken(token),
          'expired-callback': () => cb.current.onToken(''),
          'error-callback': () => cb.current.onToken(''),
        })
      })
      .catch(() => {
        if (!alive) return
        setFailed(true)
        cb.current.onFail?.()
      })
    return () => {
      alive = false
      cb.current.onToken('')
      if (id !== null) {
        try {
          window.hcaptcha?.remove(id)
        } catch {
          /* ya no estaba */
        }
      }
    }
  }, [theme, lang, resetKey])

  if (failed) return null
  return <div ref={box} className="cform-captcha" />
}
