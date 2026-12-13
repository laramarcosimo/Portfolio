// Formulario de contacto: Web3Forms reenvía cada mensaje al correo de Lara.
//
// La clave de acceso de Web3Forms es PÚBLICA por diseño: va en el navegador y cualquiera puede verla.
// No da acceso a nada (no lee mensajes ni cambia ajustes); solo permite enviar un formulario a ese correo.
// Lo que de verdad frena el abuso es el captcha activado en el panel de Web3Forms (se comprueba en su servidor)
// y su filtro de spam. Todo lo de aquí (honeypot, tiempo mínimo, límites) frena bots tontos y errores, no a alguien decidido.
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
export const WEB3FORMS_KEY = '48641dcf-90fc-4c90-b4fb-4d1a38bef3d1'
// Clave de sitio compartida de hCaptcha que Web3Forms da a los planes gratuitos (también pública).
export const HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2'

export const LIMITS = {
  name: { min: 2, max: 80 },
  other: { min: 3, max: 60 }, // motivo escrito a mano cuando se elige «Otro»
  email: { max: 254 },
  message: { min: 20, max: 2000 },
  links: 3, // más enlaces que esto en un mensaje = casi siempre spam
  minFillMs: 3000, // nadie escribe nombre, correo y 20 caracteres de mensaje en menos de 3 s
  cooldownMs: 60_000, // un envío por minuto desde el mismo navegador
}

// Motivos: la clave viaja en el formulario; la etiqueta en español es la que llega al correo (sea cual sea el idioma de la web).
export const REASONS = [
  { key: 'encargo', tone: 'lilac', mail: 'Encargo / colaboración' },
  { key: 'empleo', tone: 'sky', mail: 'Empleo / prácticas' },
  { key: 'consulta', tone: 'navy', mail: 'Consulta' },
  { key: 'otro', tone: 'ink', mail: 'Otro' },
]

// oxlint-disable-next-line no-control-regex -- quitar caracteres de control es justo lo que se busca
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g // invisibles y de control (incluye trucos de dirección de texto)
const LINE_BREAKS = /[\r\n\u2028\u2029]+/g

/** Una sola línea: sin saltos (evita inyectar cabeceras en el correo), sin caracteres de control y sin espacios de sobra. */
export const cleanLine = (v) => String(v ?? '').replace(LINE_BREAKS, ' ').replace(CONTROL, '').replace(/\s+/g, ' ').trim()

/** Texto largo: conserva los párrafos, quita caracteres de control y deja como mucho una línea en blanco seguida. */
export const cleanText = (v) =>
  String(v ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(CONTROL, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}' .·-]*$/u
// Suficiente para un formulario: algo@dominio.tld, sin espacios ni signos raros. La validación real es que ella pueda responder.
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i
const URL_RE = /\b(?:https?:\/\/|www\.)\S+/gi

/** Devuelve { campo: códigoDeError } con los campos que fallan. Los textos de error viven en ui.js. */
export function validate({ name, email, reason, other, message }) {
  const errors = {}
  if (!REASONS.some((r) => r.key === reason)) errors.reason = 'required' // primero, como en pantalla
  else if (reason === 'otro') {
    if (!other) errors.other = 'required'
    else if (other.length < LIMITS.other.min) errors.other = 'short'
    else if (other.length > LIMITS.other.max) errors.other = 'long'
  }

  if (!name) errors.name = 'required'
  else if (name.length < LIMITS.name.min) errors.name = 'short'
  else if (name.length > LIMITS.name.max) errors.name = 'long'
  else if (!NAME_RE.test(name)) errors.name = 'chars'

  if (!email) errors.email = 'required'
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) errors.email = 'format'

  if (!message) errors.message = 'required'
  else if (message.length < LIMITS.message.min) errors.message = 'short'
  else if (message.length > LIMITS.message.max) errors.message = 'long'
  else if ((message.match(URL_RE) || []).length > LIMITS.links) errors.message = 'links'

  return errors
}

/** Solo viajan estos campos, con nombres pensados para leerse en el correo. Nada del DOM se reenvía a ciegas. */
export function buildPayload({ name, email, reason, other, message, captcha, lang }) {
  const r = REASONS.find((x) => x.key === reason)
  const motivo = reason === 'otro' ? `Otro: ${other}` : r.mail
  return {
    access_key: WEB3FORMS_KEY,
    subject: `Nuevo contacto portfolio: ${motivo} — ${name}`,
    from_name: 'Portfolio · Lara Marco Simó',
    replyto: email, // «Responder» en el correo va directo a quien escribió
    botcheck: false,
    'h-captcha-response': captcha,
    Nombre: name,
    Correo: email,
    Motivo: motivo,
    Mensaje: message,
    'Idioma de la web': lang === 'en' ? 'Inglés' : 'Español',
  }
}

const COOLDOWN_KEY = 'contact-last-sent'
export function cooldownLeft() {
  try {
    const last = Number(localStorage.getItem(COOLDOWN_KEY)) || 0
    return Math.max(0, last + LIMITS.cooldownMs - Date.now())
  } catch {
    return 0
  }
}
export function markSent() {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()))
  } catch {
    /* sin almacenamiento: el bloqueo en memoria del formulario sigue funcionando */
  }
}

/** Envía a Web3Forms. Devuelve 'ok' | 'rate' | 'captcha' | 'error'; nunca enseña al usuario el texto crudo del servidor. */
export async function send(payload) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 15_000)
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
      credentials: 'omit',
      referrerPolicy: 'strict-origin',
    })
    if (res.status === 429) return 'rate'
    const data = await res.json().catch(() => ({}))
    if (data?.success) return 'ok'
    if (/captcha/i.test(String(data?.message ?? ''))) return 'captcha'
    return 'error'
  } catch {
    return 'error'
  } finally {
    clearTimeout(timer)
  }
}
