/*
 * Contenido de la web. Todos los textos proceden de https://laramarcosimoportafolio.netlify.app/
 * y se conservan tal cual (no reescribir).
 */
import { BookOpen, Clapperboard, Dumbbell, Laptop } from 'lucide-react'

// Todas las imágenes procesadas viven en src/assets (importadas desde la carpeta original).
const files = import.meta.glob('../assets/**/*.webp', { eager: true, query: '?url', import: 'default' })
export const img = (name) => files[`../assets/${name}.webp`]

export const site = {
  name: 'Lara Marco Simó',
  email: 'laramarcosimo@gmail.com',
  phone: '608 350 840',
  phoneIntl: '+34 608 350 840',
  whatsapp: 'https://wa.me/34608350840',
  city: 'Santa Cruz de Tenerife',
  linkedin: 'https://www.linkedin.com/in/lara-marco-simó-7317372aa',
  instagram: 'https://www.instagram.com/laramarcosimo_?igsh=NXdwN2g5ZWd6b2pq&utm_source=qr',
  instagramHandle: '@laramarcosimo_',
  agenda: 'https://calendar.app.google/LwDuv9Uo52i5kP4d7', // reserva de citas de Google Calendar
  copyright: '© 2026 Lara Marco Simó. Todos los derechos reservados.',
  creditos: 'Diseño y dirección creativa: Lara Marco Simó · Desarrollada con IA',
}

// Menú de la web original: Currículum, Proyectos y Contacto (el logotipo lleva al inicio).
export const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/curriculum', label: 'Currículum' },
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/contacto', label: 'Contacto' },
]

export const about = {
  kicker: 'DETRÁS DEL DISEÑO',
  title: 'Sobre Mí',
  motto: 'Aprender, crecer y evolucionar.',
  lead: 'Publicista y diseñadora en constante evolución.',
  text: 'Creo en la estrategia que nace de la sinceridad y en el diseño que cuenta historias reales.',
  bio: 'Diseñadora gráfica y publicista en formación (doble grado en Universidad Europea). He trabajado en agencia desarrollando piezas gráficas para campañas y edito contenido audiovisual. Mis proyectos combinan identidad visual, tipografía y color con una estrategia de comunicación clara.',
  gallery: [1, 2, 3, 4].map((n) => ({ src: img(`about/gift${n}`), alt: `Diseño ${n}` })),
}

// ---------- Currículum ----------
export const cv = {
  subtitle: 'Publicista y diseñadora gráfica',
  personal: [
    { label: 'Ubicación', value: 'Santa Cruz de Tenerife' },
    { label: 'Carnet', value: 'B' },
    { label: 'Idiomas', value: 'Inglés B1 (certificado de Oxford)' },
  ],
  education: [
    { title: 'Doble grado en diseño gráfico digital y publicidad', date: '2022 – actualidad', role: 'Universidad Europea | Santa Cruz de Tenerife' },
  ],
  experience: [
    {
      title: 'Arco Comunicación',
      href: 'https://arcocomunicacion.com/',
      date: '2025',
      role: 'Diseñadora gráfica y creativa en prácticas | Agencia de publicidad, Santa Cruz de Tenerife',
      desc: [
        'Desarrollé identidades visuales y rebrandings, creando logotipos, key visuals y papelería corporativa.',
        'Diseñé carteles, piezas publicitarias, mockups y contenidos animados para marcas del mercado canario.',
        'Logré que 2 propuestas de diseño fueran aprobadas por el cliente.',
      ],
    },
    {
      title: 'Edición de podcast «Desde Mi Experiencia»',
      href: 'https://www.youtube.com/@DesdeMiExperienciaPodcast?app=desktop',
      date: '2024',
      role: 'Santa Cruz de Tenerife',
      desc: 'Proyecto colaborativo asegurando una producción de audio de alta calidad y edición profesional.',
    },
  ],
  interests: [
    { icon: Clapperboard, label: 'Editar' },
    { icon: BookOpen, label: 'Leer' },
    { icon: Dumbbell, label: 'Hacer deporte' },
    { icon: Laptop, label: 'Cursos Online' },
  ],
  strategic: [
    { name: 'Planificación y Flujos de Trabajo', value: 85, desc: 'Optimización de tiempos y organización de proyectos.' },
    { name: 'Conceptualización Visual', value: 75, desc: 'Transformo ideas en sistemas visuales con propósito.' },
    { name: 'Adaptabilidad de Medios', value: 70, desc: 'Versatilidad entre diseño estático y formatos de vídeo.' },
  ],
}

// Habilidades (textos de las tarjetas de la web original)
export const skills = [
  { tool: 'photoshop', label: 'Photoshop', text: 'Retoque digital y composición de piezas visuales con narrativa.' },
  { tool: 'illustrator', label: 'Illustrator', text: 'Diseño de identidad visual, logotipos y sistemas vectoriales escalables.' },
  {
    tool: 'indesign',
    label: 'InDesign',
    text: 'Conocimientos básicos en la creación de documentos, dossiers y maquetación de páginas, con enfoque en el orden y la claridad visual.',
  },
  { tool: 'after-effects', label: 'After Effects', text: 'Motion Graphics y animación de elementos para dar vida al diseño estático.' },
  { tool: 'premiere', label: 'Premiere', text: 'Montaje rítmico y narrativa audiovisual para contenidos.' },
  { tool: 'ia', label: 'IA', text: 'Integrada para creación de mockups y eficiencia técnica, sin sustituir el proceso creativo original.' },
]

export const toolLabels = {
  illustrator: 'Illustrator',
  photoshop: 'Photoshop',
  indesign: 'InDesign',
  'after-effects': 'After Effects',
  premiere: 'Premiere',
  ia: 'IA',
}

// ---------- Contacto ----------
export const contactItems = [
  { kind: 'mail', label: site.email, href: `mailto:${site.email}` },
  { kind: 'phone', label: site.phoneIntl, href: site.whatsapp },
  { kind: 'linkedin', label: 'LinkedIn', href: site.linkedin },
  { kind: 'instagram', label: site.instagramHandle, href: site.instagram },
]

// ---------- Proyectos (listado y tarjetas del carrusel) ----------
export const projects = [
  { slug: 'marca-personal', number: '01', name: 'Marca Personal', cover: img('marca-personal/brand-board'), hero: img('marca-personal/libretas'), heroAlt: 'Libretas de la marca personal en marino, lavanda y azul cielo', concept: 'Un monograma que entrelaza las iniciales L, M y S.' },
  { slug: 'calet', number: '02', name: 'Calet', cover: img('calet/portada'), hero: img('calet/fachada'), heroAlt: 'Fachada de la tienda de plantas Calet', concept: 'Identidad de marca para una tienda de plantas.' },
  { slug: 'feria-la-villa', number: '03', name: 'Feria de la Enseñanza', cover: img('la-villa/cartel'), hero: img('la-villa/cartel'), heroAlt: 'Cartel de la Feria de la Enseñanza del Centro Comercial La Villa', concept: 'Cartel para la 7.ª Feria de la Enseñanza del Centro Comercial La Villa.' },
  { slug: 'eco-de-los-limites', number: '04', name: 'El eco de los límites', cover: img('libro/p01'), hero: img('libro/p01'), heroAlt: 'Portada del fotolibro El eco de los límites', concept: 'Fotolibro sobre los límites, con fotografías y relato propios.' },
  { slug: 'proyecto-video', number: '05', name: 'SloMo × Lola Índigo', cover: img('video/portada'), hero: img('video/portada'), heroAlt: 'Portada del videoclip SloMo × Lola Índigo', concept: 'Videoclip que une «SloMo» de Chanel con el baile de Lola Índigo.' },
  { slug: 'spot-takis', number: '06', name: 'Spot Takis', cover: img('video/takis-cartel'), hero: img('video/takis-portada'), heroAlt: 'Fotograma del spot de Takis: una mano coge una bolsa de Takis Fuego de la estantería', concept: 'Spot publicitario inventado para Takis, hecho en grupo en Producción Publicitaria.' },
]

// Disciplina de cada proyecto (deducida del texto de cada página de proyecto)
const categories = {
  'marca-personal': 'Identidad visual',
  calet: 'Identidad de marca',
  'feria-la-villa': 'Cartel publicitario',
  'eco-de-los-limites': 'Fotolibro',
  'proyecto-video': 'Videoclip',
  'spot-takis': 'Spot publicitario',
}
// Carpetas de proyectos: una por categoría, cada una en un color de marca
export const projectGroups = [
  { id: 'identidad', label: 'Identidad visual', color: 'navy', slugs: ['marca-personal', 'calet'] },
  { id: 'publicidad', label: 'Publicidad y editorial', color: 'lilac', slugs: ['feria-la-villa', 'eco-de-los-limites'] },
  { id: 'audiovisual', label: 'Audiovisual', color: 'sky', slugs: ['proyecto-video', 'spot-takis'] },
]
export const featuredProjects = projects.map((p) => ({ ...p, category: categories[p.slug] }))
