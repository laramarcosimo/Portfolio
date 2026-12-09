/* «El eco de los límites»: fotolibro de Fotografía e Imagen Digital. Textos de Lara, en primera persona. */
const files = import.meta.glob('../assets/libro/p*.webp', { eager: true, import: 'default' })
const srcs = Object.keys(files).sort().map((k) => files[k])

const pages = (alt) => srcs.map((src, i) => ({ src, alt: alt(i + 1, srcs.length) }))

const es = {
  label: 'Proyecto académico · Fotografía e Imagen Digital',
  title: 'El eco de los límites',
  line: 'Fotolibro con fotografía y relato propios',
  tags: ['Fotografía', 'Diseño editorial', 'Narrativa'],
  year: '2025',
  facts: [
    ['Mi rol', 'Fotografía, texto y maquetación'],
    ['Herramientas', 'InDesign, Photoshop'],
    ['Formato', 'A5 · 50 páginas'],
    ['Tipo', 'Proyecto académico'],
  ],
  pages: pages((n, t) => (n === 1 ? 'Portada de El eco de los límites' : n === t ? 'Contraportada de El eco de los límites' : `Página ${n}`)),
  hojear: 'Hojea el libro',
  labels: { prev: 'Página anterior', next: 'Página siguiente', cover: 'Portada', back: 'Contraportada', hint: 'Pulsa en las páginas o usa las flechas del teclado.', big: 'Ver en grande', close: 'Cerrar' },
  retoTitle: 'El encargo',
  reto: 'En la asignatura de Fotografía e Imagen Digital nos dieron una sola palabra, «los límites», y a partir de ella había que construir un libro con fotografías propias y una historia que las uniera.',
  ideaTitle: 'La idea',
  idea: [
    'Entendí los límites no como barreras, sino como bordes: la línea del horizonte, el paso del día a la noche, la puerta de una calle estrecha, la ventanilla de un avión. Lugares donde una cosa acaba y empieza otra.',
    'El libro es un viaje introspectivo entre la luz y la sombra, lo real y lo imaginado, lo eterno y lo transitorio. Las fotos y los textos avanzan juntos, y una línea fina recorre algunas páginas como el hilo de ese viaje.',
  ],
  diseñoTitle: 'El diseño',
  diseño: 'Mucho blanco, una foto o dos por doble página y textos breves en letra pequeña, para que cada imagen respire. Los textos del interior están escritos con mi propia letra: la convertí en una tipografía para poder maquetarla. La portada y la contraportada usan una fotografía de luces en movimiento, con el título en una tipografía caligráfica.',
}

const en = {
  label: 'Academic project · Photography and Digital Imaging',
  title: 'El eco de los límites',
  line: 'Photobook with my own photography and story (“The echo of limits”)',
  tags: ['Photography', 'Editorial design', 'Storytelling'],
  year: '2025',
  facts: [
    ['My role', 'Photography, text and layout'],
    ['Tools', 'InDesign, Photoshop'],
    ['Format', 'A5 · 50 pages'],
    ['Type', 'Academic project'],
  ],
  pages: pages((n, t) => (n === 1 ? 'Cover of El eco de los límites' : n === t ? 'Back cover of El eco de los límites' : `Page ${n}`)),
  hojear: 'Leaf through the book',
  labels: { prev: 'Previous page', next: 'Next page', cover: 'Cover', back: 'Back cover', hint: 'Click the pages or use the arrow keys. The book is in Spanish.', big: 'View large', close: 'Close' },
  retoTitle: 'The brief',
  reto: 'In the Photography and Digital Imaging course we were given a single word, “limits”, and from it we had to build a book with our own photographs and a story to connect them.',
  ideaTitle: 'The idea',
  idea: [
    'I saw limits not as barriers but as edges: the horizon line, day turning into night, the doorway of a narrow street, an aeroplane window. Places where one thing ends and another begins.',
    'The book is an introspective journey between light and shadow, the real and the imagined, the eternal and the fleeting. Photos and texts move forward together, and a thin line runs across some pages like the thread of that journey.',
  ],
  diseñoTitle: 'The design',
  diseño: 'Lots of white space, one or two photos per spread and short texts in small type, so every image can breathe. The inside texts are set in my own handwriting, which I turned into a typeface so I could lay it out. The front and back covers use a photograph of moving lights, with the title set in a script typeface.',
}

export const libroContent = { es, en }
