/* Cartel de la Feria de la Enseñanza (prácticas en Arco, para el Centro Comercial La Villa). Textos de Lara, en primera persona. */
import { img } from './content'

const common = {
  cartel: { src: img('la-villa/cartel'), w: 842, h: 1191 },
  colors: ['#5BC4C6', '#2E3A87', '#E30613', '#E98AB0'],
}

const es = {
  ...common,
  label: 'Prácticas en Arco · Centro Comercial La Villa',
  title: 'Feria de la Enseñanza',
  line: 'Cartel para la 7.ª edición de la feria del Centro Comercial La Villa',
  tags: ['Cartelería', 'Publicidad', 'Fotocomposición'],
  year: '2026',
  facts: [
    ['Mi rol', 'Diseño del cartel'],
    ['Cliente', 'Centro Comercial La Villa'],
    ['Herramientas', 'Illustrator, Photoshop'],
    ['Tipo', 'Encargo real · prácticas en Arco'],
  ],
  retoTitle: 'El encargo',
  reto: 'En mis prácticas en Arco me encargaron el cartel de la Feria de la Enseñanza de La Villa: tenía que anunciar las fechas y animar a los estudiantes a descubrir la oferta formativa, con el lema «Descubre la oferta formativa y potencia tu aprendizaje».',
  procesoTitle: 'El proceso',
  pasos: [
    ['Entender el encargo', 'Partí del briefing: un cartel para colocar en el centro comercial, que se leyera de lejos y que hablara a estudiantes de ESO, Bachillerato y FP. Tenía que llevar el logo de La Villa, el de la feria, las fechas y el lema.'],
    ['La idea', 'La feria va de abrir caminos, así que busqué una forma que lo dijera sin palabras: círculos que se cruzan y se unen, como un «mundo» de opciones. De ahí salió también el titular, «Un mundo de oportunidades».'],
    ['Color', 'Tomé los colores del logo de la feria, marino, rojo y rosa, para los círculos, y un turquesa de fondo que destaca entre los escaparates y hace que todo lo demás resalte.'],
    ['Fotografía', 'Elegí fotos de estudiantes sonriendo, con libros y mochilas, para que el público se viera reflejado. Las recorté en Photoshop y las encajé dentro de los círculos, dejando que salieran un poco por fuera para dar volumen.'],
    ['Texto y jerarquía', 'Ordené la lectura en tres pasos: primero el titular grande en el centro, después las fechas arriba a la derecha y, al final, el lema abajo, con las palabras clave («oferta», «potencia») más gruesas.'],
    ['Ajustes finales', 'Revisé el cartel con el equipo de Arco: ajusté tamaños para que las fechas se leyeran a varios metros y lo preparé para imprenta en CMYK, con sangrado.'],
  ],
  colorTitle: 'Color',
  colorText: 'Turquesa de fondo y los colores de la marca de la feria en los círculos.',
  alt: { cartel: 'Cartel final de la Feria de la Enseñanza: círculos de color con fotos de estudiantes sobre fondo turquesa' },
}

const en = {
  ...common,
  label: 'Internship at Arco · La Villa shopping centre',
  title: 'Education Fair',
  line: 'Poster for the 7th edition of the La Villa shopping centre fair',
  tags: ['Posters', 'Advertising', 'Photo composition'],
  year: '2026',
  facts: [
    ['My role', 'Poster design'],
    ['Client', 'La Villa shopping centre'],
    ['Tools', 'Illustrator, Photoshop'],
    ['Type', 'Real brief · internship at Arco'],
  ],
  retoTitle: 'The brief',
  reto: 'During my internship at Arco I was asked to design the poster for La Villa’s Education Fair: it had to announce the dates and encourage students to discover what they could study, with the slogan “Discover the courses on offer and boost your learning”.',
  procesoTitle: 'The process',
  pasos: [
    ['Understanding the brief', 'I started from the brief: a poster to hang in the shopping centre, readable from a distance and aimed at secondary school, sixth form and vocational students. It had to include the La Villa logo, the fair’s logo, the dates and the slogan.'],
    ['The idea', 'The fair is about opening paths, so I looked for a shape that said it without words: circles that cross and join, like a “world” of options. That also gave the headline, “A world of opportunities”.'],
    ['Colour', 'I took navy, red and pink from the fair’s logo for the circles, and a turquoise background that stands out among the shop windows and makes everything else pop.'],
    ['Photography', 'I chose photos of smiling students with books and backpacks so the audience could see themselves. I cut them out in Photoshop and fitted them into the circles, letting them spill over the edges a little to add depth.'],
    ['Text and hierarchy', 'I set the reading order in three steps: first the big headline in the centre, then the dates top right and, last, the slogan at the bottom, with the key words in a heavier weight.'],
    ['Final adjustments', 'I reviewed the poster with the Arco team: I adjusted sizes so the dates could be read from several metres away and prepared it for print in CMYK, with bleed.'],
  ],
  colorTitle: 'Colour',
  colorText: 'A turquoise background and the colours of the fair’s brand in the circles.',
  alt: { cartel: 'Final Education Fair poster: coloured circles with photos of students on a turquoise background' },
}

export const laVillaContent = { es, en }
