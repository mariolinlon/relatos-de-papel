// Dueño: IA (Claude) · Dibuja la portada de un libro (SVG) a partir de sus datos. ⚠️ Compartido.
// Autor → estilo de colección (dirección de las formas, forma favorita, posición del título).
// Título → qué formas aparecen, cuántas y dónde. Categoría → paleta de colores.

const PALETAS = {
  Novela: { tono: 28, sat: 45, luz: 42 },
  'Ciencia ficción': { tono: 235, sat: 55, luz: 30 },
  Fantasía: { tono: 275, sat: 45, luz: 32 },
  Thriller: { tono: 200, sat: 25, luz: 24 },
  Romántica: { tono: 340, sat: 55, luz: 52 },
  Historia: { tono: 38, sat: 40, luz: 36 },
  Terror: { tono: 355, sat: 60, luz: 16 },
  Poesía: { tono: 180, sat: 30, luz: 40 },
  Ensayo: { tono: 210, sat: 15, luz: 38 },
  Infantil: { tono: null, sat: 75, luz: 55 },
  Viajes: { tono: 160, sat: 45, luz: 36 },
  Tecnología: { tono: 190, sat: 60, luz: 28 },
}

const hsl = (h, s, l) => `hsl(${Math.round(((h % 360) + 360) % 360)}, ${s}%, ${l}%)`

const FORMAS = ['circulo', 'franja', 'onda', 'triangulo', 'cuadro', 'rayo']

const semillaDe = (texto) => {
  let h = 2166136261
  for (const letra of texto) h = Math.imul(h ^ letra.codePointAt(0), 16777619)
  return h >>> 0
}

const azar = (semilla) => () => {
  semilla = (semilla + 0x6d2b79f5) | 0
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const escapar = (texto) =>
  texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const partirEnLineas = (texto, maximo) => {
  const lineas = []
  for (const palabra of texto.split(' ')) {
    const ultima = lineas[lineas.length - 1]
    if (ultima && (ultima + ' ' + palabra).length <= maximo) lineas[lineas.length - 1] = ultima + ' ' + palabra
    else lineas.push(palabra)
  }
  return lineas
}

const elegirConPeso = (pesos, r) => {
  let x = r() * pesos.reduce((s, p) => s + p, 0)
  for (let i = 0; i < pesos.length; i++) {
    x -= pesos[i]
    if (x <= 0) return FORMAS[i]
  }
  return FORMAS[FORMAS.length - 1]
}

const dibujar = (forma, r, color) => {
  const x = r() * 200
  const y = r() * 300
  const opacidad = (0.15 + r() * 0.45).toFixed(2)
  switch (forma) {
    case 'circulo':
      return r() < 0.5
        ? `<circle cx="${x}" cy="${y}" r="${10 + r() * 60}" fill="${color}" opacity="${opacidad}"/>`
        : `<circle cx="${x}" cy="${y}" r="${15 + r() * 55}" fill="none" stroke="${color}" stroke-width="${2 + r() * 8}" opacity="${opacidad}"/>`
    case 'franja':
      return `<rect x="${x - 100}" y="-200" width="${6 + r() * 36}" height="700" fill="${color}" opacity="${opacidad}"/>`
    case 'onda': {
      const a = 8 + r() * 22
      return `<path d="M-150 ${y} q 37.5 ${-a} 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0 t 75 0" fill="none" stroke="${color}" stroke-width="${2 + r() * 7}" opacity="${opacidad}"/>`
    }
    case 'triangulo': {
      const t = 25 + r() * 70
      return `<polygon points="${x},${y - t} ${x + t},${y + t * 0.8} ${x - t},${y + t * 0.8}" fill="${color}" opacity="${opacidad}"/>`
    }
    case 'cuadro': {
      const t = 12 + r() * 45
      return `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${color}" opacity="${opacidad}"/>`
    }
    default:
      return `<line x1="100" y1="150" x2="${x * 3 - 200}" y2="${y * 3 - 300}" stroke="${color}" stroke-width="${1 + r() * 4}" opacity="${opacidad}"/>`
  }
}

export const generarPortada = ({ title, author, category }) => {
  const rAutor = azar(semillaDe(author))
  const rTitulo = azar(semillaDe(title))
  const paleta = PALETAS[category] ?? PALETAS.Ensayo

  const angulo = Math.round(rAutor() * 360)
  const favorita = Math.floor(rAutor() * FORMAS.length)
  const tituloArriba = rAutor() < 0.6
  const tonoAutor = (rAutor() - 0.5) * 40

  const tono = (paleta.tono ?? rTitulo() * 360) + tonoAutor + (rTitulo() - 0.5) * 30
  const fondo1 = hsl(tono, paleta.sat, paleta.luz)
  const fondo2 = hsl(tono + 25 + rTitulo() * 40, paleta.sat, Math.max(8, paleta.luz - 14))
  const colores = [
    hsl(tono + 180, paleta.sat + 10, paleta.luz + 30),
    hsl(tono + 40, paleta.sat, paleta.luz + 22),
    '#ffffff',
  ]

  const pesos = FORMAS.map((_, i) => rTitulo() ** 2 + (i === favorita ? 1.5 : 0))
  const cantidad = 4 + Math.floor(rTitulo() * 9)
  const formas = Array.from({ length: cantidad }, () =>
    dibujar(elegirConPeso(pesos, rTitulo), rTitulo, colores[Math.floor(rTitulo() * colores.length)]),
  ).join('')

  let lineas = partirEnLineas(title, 14)
  const tamano = lineas.length > 3 ? 15 : 19
  if (lineas.length > 3) lineas = partirEnLineas(title, 18).slice(0, 4)
  const altoBanda = lineas.length * tamano * 1.2 + 24
  const yBanda = tituloArriba ? 28 : 150 - altoBanda / 2
  const textoTitulo = lineas
    .map((l, i) => `<tspan x="100" dy="${i === 0 ? 0 : tamano * 1.2}">${escapar(l)}</tspan>`)
    .join('')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" width="200" height="300">
<defs><linearGradient id="g" gradientTransform="rotate(${angulo} .5 .5)"><stop offset="0" stop-color="${fondo1}"/><stop offset="1" stop-color="${fondo2}"/></linearGradient></defs>
<rect width="200" height="300" fill="url(#g)"/>
<g transform="rotate(${angulo} 100 150)">${formas}</g>
<rect y="${yBanda}" width="200" height="${altoBanda}" fill="#000" fill-opacity="0.5"/>
<text x="100" y="${yBanda + 12 + tamano}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${tamano}" font-weight="bold" fill="#fff">${textoTitulo}</text>
<rect y="262" width="200" height="38" fill="#000" fill-opacity="0.5"/>
<text x="100" y="286" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" letter-spacing="1" fill="#fff">${escapar(author.toUpperCase())}</text>
</svg>`

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
