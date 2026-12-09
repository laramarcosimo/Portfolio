/*
 * English mirror of content.js. Only descriptive/narrative text is translated;
 * factual data (dates, links, percentages, names, handles) stays identical.
 */
import { BookOpen, Clapperboard, Dumbbell, Laptop } from 'lucide-react'
import { img, site as siteEs } from './content'

export { img }

export const site = {
  ...siteEs,
  copyright: '© 2026 Lara Marco Simó. All rights reserved.',
  creditos: 'Design and creative direction: Lara Marco Simó · Built with AI',
}

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/curriculum', label: 'CV' },
  { to: '/proyectos', label: 'Projects' },
  { to: '/contacto', label: 'Contact' },
]

export const about = {
  kicker: 'BEHIND THE DESIGN',
  title: 'About Me',
  motto: 'Learn, grow and evolve.',
  lead: 'Advertiser and designer in constant evolution.',
  text: 'I believe in strategy born from sincerity and in design that tells real stories.',
  bio: 'Graphic designer and advertiser in training (double degree at Universidad Europea). I have worked at an agency producing graphic pieces for campaigns, and I edit audiovisual content. My projects combine visual identity, typography and colour with a clear communication strategy.',
  gallery: [1, 2, 3, 4].map((n) => ({ src: img(`about/gift${n}`), alt: `Design ${n}` })),
}

// ---------- Resume ----------
export const cv = {
  subtitle: 'Advertising professional and graphic designer',
  personal: [
    { label: 'Location', value: 'Santa Cruz de Tenerife' },
    { label: 'Licence', value: 'B' },
    { label: 'Languages', value: 'English B1 (Oxford certificate)' },
  ],
  education: [
    { title: 'Double degree in digital graphic design and advertising', date: '2022 – present', role: 'Universidad Europea | Santa Cruz de Tenerife' },
  ],
  experience: [
    {
      title: 'Arco Comunicación',
      href: 'https://arcocomunicacion.com/',
      date: '2025',
      role: 'Graphic and creative design intern | Advertising agency, Santa Cruz de Tenerife',
      desc: [
        'Developed visual identities and rebrands, creating logos, key visuals and corporate stationery.',
        'Designed posters, advertising pieces, mockups and animated content for brands in the Canary Islands market.',
        'Got 2 design proposals approved by the client.',
      ],
    },
    {
      title: 'Podcast editing «Desde Mi Experiencia»',
      href: 'https://www.youtube.com/@DesdeMiExperienciaPodcast?app=desktop',
      date: '2024',
      role: 'Santa Cruz de Tenerife',
      desc: 'Collaborative project ensuring high-quality audio production and professional editing.',
    },
  ],
  interests: [
    { icon: Clapperboard, label: 'Editing' },
    { icon: BookOpen, label: 'Reading' },
    { icon: Dumbbell, label: 'Sports' },
    { icon: Laptop, label: 'Online Courses' },
  ],
  strategic: [
    { name: 'Planning & Workflows', value: 85, desc: 'Optimising timelines and organising projects.' },
    { name: 'Visual Conceptualisation', value: 75, desc: 'Turning ideas into purposeful visual systems.' },
    { name: 'Media Adaptability', value: 70, desc: 'Versatility between static design and video formats.' },
  ],
}

// Skills (skill card texts)
export const skills = [
  { tool: 'photoshop', label: 'Photoshop', text: 'Digital retouching and composition of visual pieces with narrative.' },
  { tool: 'illustrator', label: 'Illustrator', text: 'Visual identity design, logos and scalable vector systems.' },
  {
    tool: 'indesign',
    label: 'InDesign',
    text: 'Basic knowledge creating documents, dossiers and page layout, with a focus on order and visual clarity.',
  },
  { tool: 'after-effects', label: 'After Effects', text: 'Motion graphics and element animation to bring static design to life.' },
  { tool: 'premiere', label: 'Premiere', text: 'Rhythmic editing and audiovisual storytelling for content.' },
  { tool: 'ia', label: 'AI', text: 'Used for mockup creation and technical efficiency, without replacing the original creative process.' },
]

export const toolLabels = {
  illustrator: 'Illustrator',
  photoshop: 'Photoshop',
  indesign: 'InDesign',
  'after-effects': 'After Effects',
  premiere: 'Premiere',
  ia: 'AI',
}

// ---------- Contact ----------
export const contactItems = [
  { kind: 'mail', label: site.email, href: `mailto:${site.email}` },
  { kind: 'phone', label: site.phoneIntl, href: site.whatsapp },
  { kind: 'linkedin', label: 'LinkedIn', href: site.linkedin },
  { kind: 'instagram', label: site.instagramHandle, href: site.instagram },
]

// ---------- Projects (list and carousel cards) ----------
export const projects = [
  { slug: 'marca-personal', number: '01', name: 'Personal Brand', cover: img('marca-personal/brand-board'), hero: img('marca-personal/libretas'), heroAlt: 'Personal brand notebooks in navy, lilac and sky blue', concept: 'A monogram interweaving the initials L, M and S.' },
  { slug: 'calet', number: '02', name: 'Calet', cover: img('calet/portada'), hero: img('calet/fachada'), heroAlt: 'Calet plant shop front', concept: 'Brand identity for a plant shop.' },
  { slug: 'feria-la-villa', number: '03', name: 'Education Fair', cover: img('la-villa/cartel'), hero: img('la-villa/cartel'), heroAlt: 'Poster for the Education Fair at La Villa shopping centre', concept: 'Poster for the 7th Education Fair at La Villa shopping centre.' },
  { slug: 'eco-de-los-limites', number: '04', name: 'El eco de los límites', cover: img('libro/p01'), hero: img('libro/p01'), heroAlt: 'Cover of the photobook El eco de los límites', concept: 'A photobook about limits, with my own photographs and story.' },
  { slug: 'proyecto-video', number: '05', name: 'SloMo × Lola Índigo', cover: img('video/portada'), hero: img('video/portada'), heroAlt: 'Cover of the SloMo × Lola Índigo music video', concept: "A music video pairing Chanel's ‘SloMo’ with Lola Índigo's dance." },
  { slug: 'spot-takis', number: '06', name: 'Takis Spot', cover: img('video/takis-cartel'), hero: img('video/takis-portada'), heroAlt: 'Still from the Takis ad: a hand takes a bag of Takis Fuego from the shelf', concept: 'A made-up TV ad for Takis, shot as a team for Advertising Production.' },
]

const categories = {
  'marca-personal': 'Visual identity',
  calet: 'Brand identity',
  'feria-la-villa': 'Advertising poster',
  'eco-de-los-limites': 'Photobook',
  'proyecto-video': 'Music video',
  'spot-takis': 'TV ad',
}
// Project folders: one per category, each in a brand colour
export const projectGroups = [
  { id: 'identidad', label: 'Visual identity', color: 'navy', slugs: ['marca-personal', 'calet'] },
  { id: 'publicidad', label: 'Advertising and editorial', color: 'lilac', slugs: ['feria-la-villa', 'eco-de-los-limites'] },
  { id: 'audiovisual', label: 'Audiovisual', color: 'sky', slugs: ['proyecto-video', 'spot-takis'] },
]
export const featuredProjects = projects.map((p) => ({ ...p, category: categories[p.slug] }))
