import { cloneElement, useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import HCaptcha from '../components/HCaptcha'
import { useContent } from '../data/useContent'
import { useUi } from '../i18n/ui'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../theme/ThemeContext'
import { DUR, EASE_EXPO } from '../lib/motion'
import { LIMITS, REASONS, buildPayload, cleanLine, cleanText, cooldownLeft, markSent, send, validate } from '../lib/contactForm'

const EMPTY = { name: '', email: '', reason: '', other: '', message: '' }
const clean = (v) => ({ name: cleanLine(v.name), email: cleanLine(v.email).toLowerCase(), reason: v.reason, other: v.reason === 'otro' ? cleanLine(v.other) : '', message: cleanText(v.message) })

/** Formulario de contacto bajo las tarjetas: misma tarjeta con esquina doblada, mismos colores de marca. */
export default function ContactForm() {
  const t = useUi().cform
  const { lang } = useLanguage()
  const { resolved: theme } = useTheme()
  const { site } = useContent()
  const reduce = useReducedMotion()
  const uid = useId()
  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message`, reason: `${uid}-reason`, other: `${uid}-other`, status: `${uid}-status` }

  const [values, setValues] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [captcha, setCaptcha] = useState('')
  const [captchaDown, setCaptchaDown] = useState(false)
  const [captchaKey, setCaptchaKey] = useState(0)
  const [status, setStatus] = useState({ kind: 'idle' }) // idle | sending | error | sent
  const [wait, setWait] = useState(0)

  const startedAt = useRef(0)
  const busy = useRef(false)
  const formRef = useRef(null)
  const honey = useRef(null)
  const statusRef = useRef(null)

  // Reloj del tiempo mínimo: empieza cuando el formulario aparece
  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  // Cuenta atrás del bloqueo tras un envío
  useEffect(() => {
    if (wait <= 0) return
    const id = setTimeout(() => setWait(Math.ceil(cooldownLeft() / 1000)), 1000)
    return () => clearTimeout(id)
  }, [wait])

  const errors = validate(clean(values))
  const showError = (f) => (submitted || touched[f]) && errors[f]
  const errorText = (f) => {
    const e = t.errores[f][errors[f]]
    const n = f === 'message' ? { short: LIMITS.message.min, long: LIMITS.message.max, links: LIMITS.links }[errors[f]] : f === 'other' ? { short: LIMITS.other.min, long: LIMITS.other.max }[errors[f]] : undefined
    return typeof e === 'function' ? e(n) : e
  }

  const set = (f) => (e) => setValues((v) => ({ ...v, [f]: e.target.value }))
  const blur = (f) => () => setTouched((s) => ({ ...s, [f]: true }))

  const fail = (msg, withMail = true) => {
    setStatus({ kind: 'error', msg, withMail })
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (busy.current) return // doble clic / doble Enter
    setSubmitted(true)

    // Honeypot: un humano no ve esta casilla. Si llega marcada, fingimos éxito y no se envía nada.
    if (honey.current?.checked) {
      setStatus({ kind: 'sent', email: '' })
      return
    }

    const data = clean(values)
    const errs = validate(data)
    const bad = Object.keys(errs)
    if (bad.length) {
      setStatus({ kind: 'error', summary: true })
      const first = bad[0] === 'reason' ? formRef.current?.querySelector(`input[name="reason"]`) : document.getElementById(ids[bad[0]])
      first?.focus()
      return
    }
    if (Date.now() - startedAt.current < LIMITS.minFillMs) return fail(t.demasiadoRapido, false)
    const left = cooldownLeft()
    if (left > 0) {
      setWait(Math.ceil(left / 1000))
      return fail(t.espera(Math.ceil(left / 1000)), false)
    }
    if (!captchaDown && !captcha) return fail(t.errores.captcha, false)

    busy.current = true
    setStatus({ kind: 'sending' })
    const result = await send(buildPayload({ ...data, captcha, lang }))
    busy.current = false

    if (result === 'ok') {
      markSent()
      setStatus({ kind: 'sent', email: data.email })
      setValues(EMPTY)
      setTouched({})
      setSubmitted(false)
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }
    // El token de hCaptcha es de un solo uso: tras un fallo hay que pedir otro
    setCaptcha('')
    setCaptchaKey((k) => k + 1)
    fail(result === 'rate' ? t.limite : result === 'captcha' ? t.errores.captcha : t.fallo, result !== 'captcha')
  }

  const again = () => {
    startedAt.current = Date.now()
    setCaptchaKey((k) => k + 1)
    setStatus({ kind: 'idle' })
    setWait(Math.ceil(cooldownLeft() / 1000))
  }

  const rise = (delay) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: DUR.slow, delay, ease: EASE_EXPO } })
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>
  const count = values.message.length
  const badCount = Object.keys(errors).length
  // El resumen de errores sigue vivo: baja a medida que se corrigen y desaparece al terminar
  const statusMsg = status.kind !== 'error' ? null : status.summary ? (badCount ? t.revisa(badCount) : null) : status.msg

  return (
    <section id="formulario" className="cform-stage" aria-labelledby={`${uid}-title`}>
      <motion.div {...rise(0)} className="cform-intro">
        <p className="cform-eyebrow">{t.eyebrow}</p>
        <h2 id={`${uid}-title`} className="cform-title">{t.title}</h2>
        <p className="cform-lead">{t.intro}</p>
        <p className="cform-direct">{t.directo} {mail}</p>
        {site.agenda && (
          <div className="cform-book">
            <CalendarDays size={26} strokeWidth={1.75} aria-hidden="true" />
            <p className="cform-book-title">{t.citaTitulo}</p>
            <p className="cform-book-text">{t.citaTexto}</p>
            <a href={site.agenda} target="_blank" rel="noopener noreferrer" className="cform-book-btn">
              {t.citaBoton}
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{t.nuevaPestana}</span>
            </a>
          </div>
        )}
      </motion.div>

      <motion.div {...rise(0.08)} className="cform-card">
        <AnimatePresence mode="wait" initial={false}>
          {status.kind === 'sent' ? (
            <motion.div key="ok" className="cform-done" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: DUR.quick, ease: EASE_EXPO }}>
              <CircleCheck size={40} strokeWidth={1.75} aria-hidden="true" />
              <h3 ref={statusRef} tabIndex={-1} className="cform-done-title">{t.exitoTitulo}</h3>
              {status.email && <p className="cform-done-text">{t.exitoTexto(status.email)}</p>}
              <button type="button" className="cform-link" onClick={again}>{t.otro}</button>
            </motion.div>
          ) : (
            <motion.form key="form" ref={formRef} noValidate onSubmit={onSubmit} className="cform" initial={false} exit={{ opacity: 0 }} transition={{ duration: DUR.quick }} aria-describedby={statusMsg ? ids.status : undefined}>
              <fieldset className="cform-reasons" aria-describedby={showError('reason') ? `${ids.reason}-err` : undefined}>
                <legend className="cform-label">{t.motivo}</legend>
                <div className="cform-chips">
                  {REASONS.map((r) => (
                    <label key={r.key} className={`cform-chip cform-chip--${r.tone}`}>
                      <input type="radio" name="reason" value={r.key} checked={values.reason === r.key} onChange={set('reason')} aria-invalid={showError('reason') ? true : undefined} />
                      <span>{t.motivos[r.key]}</span>
                    </label>
                  ))}
                </div>
                {showError('reason') && <FieldError id={`${ids.reason}-err`}>{errorText('reason')}</FieldError>}
                {/* «Otro»: aparece un campo corto para escribir el motivo. No roba el foco: con las flechas se recorren las opciones sin saltos */}
                <AnimatePresence initial={false}>
                  {values.reason === 'otro' && (
                    <motion.div key="other" className="cform-other" initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }} transition={{ duration: DUR.quick, ease: EASE_EXPO }}>
                      <Field id={ids.other} label={t.otroMotivo} error={showError('other') && errorText('other')} counter={`${values.other.length}/${LIMITS.other.max}`}>
                        <input id={ids.other} name="other" type="text" autoComplete="off" maxLength={LIMITS.other.max} placeholder={t.otroPlaceholder} value={values.other} onChange={set('other')} onBlur={blur('other')} required />
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>
              </fieldset>

              <div className="cform-row">
                <Field id={ids.name} label={t.nombre} error={showError('name') && errorText('name')}>
                  <input id={ids.name} name="name" type="text" autoComplete="name" maxLength={LIMITS.name.max} value={values.name} onChange={set('name')} onBlur={blur('name')} required />
                </Field>
                <Field id={ids.email} label={t.email} error={showError('email') && errorText('email')}>
                  <input id={ids.email} name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} maxLength={LIMITS.email.max} value={values.email} onChange={set('email')} onBlur={blur('email')} required />
                </Field>
              </div>

              <Field id={ids.message} label={t.mensaje} hint={t.mensajeHint} error={showError('message') && errorText('message')} counter={`${count}/${LIMITS.message.max}`}>
                <textarea id={ids.message} name="message" rows={6} maxLength={LIMITS.message.max} value={values.message} onChange={set('message')} onBlur={blur('message')} required />
              </Field>

              {/* Honeypot de Web3Forms: oculto para personas y lectores de pantalla, visible para bots que rellenan todo */}
              <input ref={honey} type="checkbox" name="botcheck" className="cform-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              {!captchaDown && <HCaptcha theme={theme} lang={lang} resetKey={captchaKey} onToken={setCaptcha} onFail={() => setCaptchaDown(true)} />}

              <div className="cform-foot">
                <button type="submit" className="cform-submit" disabled={status.kind === 'sending' || wait > 0} aria-busy={status.kind === 'sending'}>
                  {status.kind === 'sending' ? <LoaderCircle size={18} className="cform-spin" aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" />}
                  {status.kind === 'sending' ? t.enviando : wait > 0 ? `${t.enviar} · ${wait}s` : t.enviar}
                </button>
                <p className="cform-privacy">{t.privacidad}</p>
              </div>

              <div id={ids.status} role="status" aria-live="polite" className="cform-status-wrap">
                {captchaDown && <p className="cform-status"><span>{t.captchaFallo} {mail}.</span></p>}
                {statusMsg && (
                  <p ref={statusRef} tabIndex={-1} className="cform-status cform-status--error">
                    <CircleAlert size={18} aria-hidden="true" />
                    <span>{statusMsg}{status.withMail && <> {mail}.</>}</span>
                  </p>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function Field({ id, label, hint, error, counter, children }) {
  const described = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined
  const child = cloneElement(children, { 'aria-invalid': error ? true : undefined, 'aria-describedby': described })
  return (
    <div className={`cform-field${error ? ' is-invalid' : ''}`}>
      <div className="cform-label-row">
        <label htmlFor={id} className="cform-label">{label}</label>
        {counter && <span className="cform-counter" aria-hidden="true">{counter}</span>}
      </div>
      {hint && <p id={`${id}-hint`} className="cform-hint">{hint}</p>}
      {child}
      {error && <FieldError id={`${id}-err`}>{error}</FieldError>}
    </div>
  )
}

function FieldError({ id, children }) {
  return (
    <p id={id} className="cform-error">
      <CircleAlert size={15} aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
