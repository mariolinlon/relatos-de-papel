// Dueño: IA (Claude) · Genera src/data (Todos, datos de prueba)/books.js con 500 libros de prueba.
// Uso: node scripts/generar-libros.mjs   (con la misma SEMILLA siempre salen los mismos libros)
import { writeFileSync } from 'node:fs'

const SEMILLA = 2026
const TOTAL = 500
const SALIDA = new URL('../src/data (Todos, datos de prueba)/books.js', import.meta.url)

const azar = (semilla) => () => {
  semilla = (semilla + 0x6d2b79f5) | 0
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const r = azar(SEMILLA)
const elegir = (lista) => lista[Math.floor(r() * lista.length)]
const entre = (min, max) => min + Math.floor(r() * (max - min + 1))
const mayuscula = (texto) => texto[0].toUpperCase() + texto.slice(1)

const CATEGORIAS = {
  Novela: {
    paginas: [180, 520], precio: 15,
    sujetos: ['el último tren', 'la casa', 'el verano', 'la carta', 'el jardín', 'la orilla', 'el silencio', 'la mudanza', 'el regreso', 'la hija', 'el patio', 'la herencia'],
    complementos: ['de los almendros', 'del norte', 'de la abuela', 'sin nombre', 'de las dos hermanas', 'de agosto', 'del puerto', 'de los olvidados', 'de enfrente', 'de la calle Mayor'],
    protas: ['una maestra jubilada', 'un hombre que vuelve a su pueblo', 'una mujer que lleva años sin hablar con su hermana', 'una familia de pescadores', 'un viudo y su nieta'],
    tramas: ['descubre un secreto guardado durante décadas', 'tiene que vender la casa familiar', 'recibe una carta que lo cambia todo', 'intenta reconstruir lo que perdió'],
    lugares: ['en un pueblo de la costa', 'en un barrio que está desapareciendo', 'durante un verano interminable', 'en una ciudad de provincias'],
  },
  'Ciencia ficción': {
    paginas: [260, 640], precio: 17,
    sujetos: ['la colonia', 'el protocolo', 'la última señal', 'el planeta', 'la estación', 'el algoritmo', 'la nave', 'el eco', 'la frontera', 'el código'],
    complementos: ['de Titán', 'Kepler', 'del vacío', 'de la órbita baja', 'perdido', 'de los mil soles', 'de Andrómeda', 'número siete', 'del año 3000', 'de cristal'],
    protas: ['una ingeniera de la última colonia', 'una inteligencia artificial', 'un piloto de carga', 'la tripulación de una nave generacional', 'un niño nacido en Marte'],
    tramas: ['detecta una señal que no debería existir', 'descubre que la Tierra no es lo que le contaron', 'tiene que decidir quién sobrevive', 'despierta siglos después de lo previsto'],
    lugares: ['en los confines del sistema solar', 'en una estación orbital a la deriva', 'en una Tierra que ya no es habitable', 'a bordo de una nave que nadie gobierna'],
  },
  Fantasía: {
    paginas: [320, 780], precio: 19,
    sujetos: ['la espada', 'el trono', 'la torre', 'el dragón', 'la reina', 'el bosque', 'la corona', 'el hechizo', 'la ciudad dormida', 'el guardián'],
    complementos: ['de ceniza', 'de las brumas', 'de hielo', 'de los siete reinos', 'del río negro', 'de plata', 'del último mago', 'de las mareas', 'de hueso', 'sin rey'],
    protas: ['una aprendiz de hechicera', 'el hijo menor de un herrero', 'una princesa desterrada', 'un ladrón con un pasado oscuro', 'la última de su linaje'],
    tramas: ['tiene que recuperar un objeto robado', 'descubre que la magia está desapareciendo', 'se ve envuelta en una guerra entre reinos', 'hereda un poder que no puede controlar'],
    lugares: ['en un reino dividido', 'más allá de las montañas', 'en un imperio en decadencia', 'en un mundo donde los dioses han callado'],
  },
  Thriller: {
    paginas: [280, 520], precio: 18,
    sujetos: ['el caso', 'la testigo', 'la huella', 'el expediente', 'la desaparición', 'el método', 'la llamada', 'el sospechoso', 'la coartada', 'el informe'],
    complementos: ['de la calle Fría', 'Valverde', 'sin cerrar', 'del lago', 'de medianoche', 'de las once', 'en la nieve', 'del hotel Imperial', 'de los Ferrer', 'número trece'],
    protas: ['una inspectora recién trasladada', 'un periodista despedido', 'un forense a punto de jubilarse', 'una abogada de oficio', 'un detective retirado'],
    tramas: ['investiga una muerte que todos quieren olvidar', 'recibe pistas de alguien que conoce su pasado', 'tiene cuarenta y ocho horas para encontrar a una niña', 'descubre una red de corrupción'],
    lugares: ['en una ciudad cubierta de niebla', 'en un pueblo donde todos mienten', 'en los bajos fondos de Madrid', 'en una isla incomunicada por el temporal'],
  },
  Romántica: {
    paginas: [220, 460], precio: 14,
    sujetos: ['el café', 'la librería', 'un verano', 'la boda', 'el reencuentro', 'una carta', 'la playa', 'el último baile', 'la promesa', 'un invierno'],
    complementos: ['de la esquina', 'en Lisboa', 'para dos', 'de las segundas oportunidades', 'en París', 'de mi hermana', 'sin despedidas', 'en la montaña', 'de los deseos', 'contigo'],
    protas: ['una pastelera', 'un músico callejero', 'un fotógrafo tímido', 'una arquitecta con prisa', 'una novelista sin inspiración'],
    tramas: ['se reencuentra con su primer amor', 'acepta un trato que no salía en sus planes', 'hereda una librería que no quiere', 'tiene que fingir una relación durante un verano'],
    lugares: ['en un pueblo costero', 'en el centro de Lisboa', 'durante unas Navidades nevadas', 'entre viñedos'],
  },
  Historia: {
    paginas: [300, 720], precio: 22,
    sujetos: ['la ruta', 'el último califa', 'la crónica', 'el imperio', 'la conquista', 'el monasterio', 'la república', 'el puerto', 'la guerra', 'el legado'],
    complementos: ['de la seda', 'de Córdoba', 'de Castilla', 'de los Austrias', 'olvidado', 'del Atlántico', 'del desierto', 'de los templarios', 'de piedra', 'de Al-Ándalus'],
    protas: ['un cronista de la corte', 'una tejedora de Toledo', 'un marinero de Cádiz', 'el alcalde de una aldea', 'una familia de impresores'],
    tramas: ['vive los años que cambiaron un país', 'deja testimonio de un mundo que desaparece', 'cruza un océano en busca de fortuna', 'sobrevive a una época de guerras y hambre'],
    lugares: ['en la España del siglo XV', 'en el Mediterráneo medieval', 'en el Madrid de la posguerra', 'en las rutas comerciales de Oriente'],
  },
  Terror: {
    paginas: [200, 460], precio: 16,
    sujetos: ['la casa', 'el pozo', 'la muñeca', 'el sótano', 'la niebla', 'el internado', 'la voz', 'el bosque', 'la habitación', 'el espejo'],
    complementos: ['de los susurros', 'del fondo', 'sin ojos', 'que respira', 'de los niños', 'de la colina', 'número nueve', 'de la abuela Ruth', 'cerrada', 'de medianoche'],
    protas: ['una familia recién mudada', 'un grupo de estudiantes', 'una cuidadora nocturna', 'un sacerdote sin fe', 'una niña que no duerme'],
    tramas: ['empieza a oír voces bajo el suelo', 'encuentra algo que nunca debió abrirse', 'descubre que alguien más vive en la casa', 'no puede salir de un lugar que cambia cada noche'],
    lugares: ['en una aldea gallega', 'en un caserón abandonado', 'en un hospital clausurado', 'en un bosque donde no se oyen pájaros'],
  },
  Poesía: {
    paginas: [70, 180], precio: 12,
    sujetos: ['tinta', 'versos', 'cuaderno', 'canciones', 'poemas', 'elegías', 'sal', 'ceniza', 'raíces', 'mapas'],
    complementos: ['y sal', 'de invierno', 'para nadie', 'de la orilla', 'del insomnio', 'de vuelta', 'sin dueño', 'de madrugada', 'de un año', 'en voz baja'],
    protas: ['una voz que escribe desde el exilio', 'un poeta joven', 'una autora que vuelve a su infancia', 'una voz que habla con el mar'],
    tramas: ['recorre el duelo, la memoria y la luz', 'convierte lo cotidiano en asombro', 'escribe sobre el amor y su ausencia', 'reúne los poemas de una década'],
    lugares: ['entre el puerto y la ciudad', 'a lo largo de un invierno', 'en la frontera entre dos lenguas', 'en la calma de la madrugada'],
  },
  Ensayo: {
    paginas: [140, 360], precio: 17,
    sujetos: ['elogio', 'el placer', 'breve historia', 'el arte', 'la utilidad', 'manual', 'cartas', 'el valor', 'la pregunta', 'notas'],
    complementos: ['de la lentitud', 'del aburrimiento', 'de la lectura', 'de lo inútil', 'del silencio', 'de las ciudades', 'a nadie', 'de la duda', 'de la atención', 'sobre el tiempo'],
    protas: ['una filósofa', 'un profesor de instituto', 'una periodista científica', 'un antiguo editor'],
    tramas: ['reflexiona sobre cómo vivimos hoy', 'defiende ideas que van a contracorriente', 'propone mirar de otra forma lo cotidiano', 'reúne años de lecturas y conversaciones'],
    lugares: ['con un estilo cercano', 'con ejemplos de la vida diaria', 'en capítulos breves', 'a medio camino entre el diario y el ensayo'],
  },
  Infantil: {
    paginas: [32, 160], precio: 11,
    sujetos: ['el club', 'la jirafa', 'el dragón', 'la bruja', 'el ratón', 'la pandilla', 'el robot', 'la tortuga', 'el gato', 'la nube'],
    complementos: ['secreto', 'que no sabía volar', 'de los calcetines', 'bajo la higuera', 'de las galletas', 'del cole', 'que perdió su sombra', 'del jardín', 'que quería ser pirata', 'de colores'],
    protas: ['un niño y sus dos hermanas', 'una niña muy curiosa', 'un ratón valiente', 'una pandilla de amigos', 'un robot que quiere jugar'],
    tramas: ['vive una aventura inolvidable', 'aprende que ser diferente es genial', 'busca un tesoro perdido', 'resuelve un misterio en el colegio'],
    lugares: ['en el patio de la abuela', 'en un bosque mágico', 'durante las vacaciones', 'en la ciudad de los juguetes'],
  },
  Viajes: {
    paginas: [180, 420], precio: 18,
    sujetos: ['mapas', 'cuaderno', 'el camino', 'crónicas', 'la vuelta', 'diario', 'rutas', 'postales', 'la frontera', 'el sur'],
    complementos: ['del sur', 'de Islandia', 'a pie', 'de la Patagonia', 'en bicicleta', 'del Transiberiano', 'de Japón', 'por el Atlas', 'del norte', 'sin billete de vuelta'],
    protas: ['una fotógrafa', 'un ciclista veterano', 'una pareja recién jubilada', 'un periodista de viajes'],
    tramas: ['cuenta un viaje de meses', 'recorre paisajes y personas', 'recoge historias de quienes encontró', 'mezcla aventura, humor y consejos prácticos'],
    lugares: ['desde León hasta Cádiz', 'a través de tres continentes', 'por caminos poco transitados', 'siguiendo la costa'],
  },
  Tecnología: {
    paginas: [220, 560], precio: 28,
    sujetos: ['guía práctica', 'curso', 'manual', 'introducción', 'secretos', 'el arte', 'patrones', 'claves', 'fundamentos', 'código'],
    complementos: ['de React', 'de JavaScript', 'de bases de datos', 'de Python', 'del diseño web', 'de la nube', 'de los algoritmos', 'de Git', 'de la inteligencia artificial', 'y café'],
    protas: ['un desarrollador con veinte años de experiencia', 'una ingeniera de software', 'un profesor de programación', 'un equipo de formadores'],
    tramas: ['explica paso a paso los conceptos clave', 'propone ejercicios prácticos en cada capítulo', 'enseña buenas prácticas de la industria', 'acompaña al lector desde cero'],
    lugares: ['con ejemplos reales', 'sin dar nada por sabido', 'con proyectos completos', 'pensado para principiantes'],
  },
}
const NOMBRES_CATEGORIAS = Object.keys(CATEGORIAS)

const NOMBRES = ['María', 'Jorge', 'Lucía', 'Tomás', 'Elena', 'Andrés', 'Carmen', 'Pablo', 'Nuria', 'Iván', 'Sara', 'Diego', 'Laura', 'Hugo', 'Marta', 'Álvaro', 'Irene', 'Raúl', 'Paula', 'Sergio', 'Alba', 'Javier', 'Claudia', 'Rubén', 'Inés', 'Óscar', 'Beatriz', 'Mateo', 'Julia', 'Adrián', 'Rocío', 'Gonzalo', 'Teresa', 'Daniel', 'Lola', 'Víctor', 'Celia', 'Manuel', 'Ana', 'Martín', 'Olga', 'Rafael', 'Noelia', 'Luis', 'Valeria', 'Héctor', 'Silvia', 'Emilio', 'Aitana', 'Fernando']
const APELLIDOS = ['Lorente', 'Albarrán', 'Brenes', 'Vidal', 'Suárez', 'Pino', 'Ríos', 'Ferrer', 'Gallego', 'Robles', 'Navarro', 'Ortega', 'Castillo', 'Molina', 'Herrera', 'Medina', 'Cortés', 'Iglesias', 'Garrido', 'Santana', 'Rubio', 'Delgado', 'Prieto', 'Cano', 'Vega', 'Campos', 'Marín', 'Benítez', 'Montero', 'Soler', 'Pascual', 'Aranda', 'Quintana', 'Valls', 'Escobar', 'Lozano', 'Varela', 'Salinas', 'Robledo', 'Sanz', 'Calvo', 'Bravo', 'Aguirre', 'Mora', 'Peña', 'Carrasco', 'Llorente', 'Fuentes', 'Arias', 'Duarte']

const ORIGINALES = [
  { id: 1, title: 'El faro del norte', author: 'María Lorente', isbn: '978-84-0000-001-1', category: 'Novela', price: 18.9, synopsis: 'Una farera descubre que las cartas que llegan con la marea están escritas para ella.', pages: 320, year: 2021, rating: 4.5 },
  { id: 2, title: 'Tinta y sal', author: 'Jorge Albarrán', isbn: '978-84-0000-002-8', category: 'Poesía', price: 14.5, synopsis: 'Poemas escritos en un puerto pesquero durante un invierno.', pages: 128, year: 2019, rating: 4.1 },
  { id: 3, title: 'La ciudad dormida', author: 'Lucía Brenes', isbn: '978-84-0000-003-5', category: 'Fantasía', price: 21.0, synopsis: 'Una ciudad entera se queda dormida y solo una niña sigue despierta.', pages: 412, year: 2022, rating: 4.7 },
  { id: 4, title: 'Mapas del sur', author: 'Tomás Vidal', isbn: '978-84-0000-004-2', category: 'Viajes', price: 16.75, synopsis: 'Crónicas de un viaje en bicicleta desde León hasta Cádiz.', pages: 256, year: 2018, rating: 3.9 },
  { id: 5, title: 'Ceniza blanca', author: 'Elena Suárez', isbn: '978-84-0000-005-9', category: 'Thriller', price: 19.9, synopsis: 'Un incendio en una biblioteca esconde algo más que un accidente.', pages: 388, year: 2023, rating: 4.3 },
  { id: 6, title: 'El último tren', author: 'Andrés Pino', isbn: '978-84-0000-006-6', category: 'Novela', price: 17.5, synopsis: 'Seis desconocidos comparten vagón en el último tren antes del cierre de la línea.', pages: 298, year: 2020, rating: 4.0 },
  { id: 7, title: 'Bajo la higuera', author: 'Carmen Ríos', isbn: '978-84-0000-007-3', category: 'Infantil', price: 12.95, synopsis: 'Tres hermanos montan un club secreto en el patio de su abuela.', pages: 96, year: 2021, rating: 4.8 },
  { id: 8, title: 'Cartas a nadie', author: 'Pablo Ferrer', isbn: '978-84-0000-008-0', category: 'Ensayo', price: 15.0, synopsis: 'Reflexiones sobre escribir cuando nadie va a leerte.', pages: 176, year: 2017, rating: 3.8 },
  { id: 9, title: 'Raíces de piedra', author: 'Nuria Gallego', isbn: '978-84-0000-009-7', category: 'Historia', price: 24.5, synopsis: 'La historia de los pueblos de montaña contada por sus casas.', pages: 452, year: 2016, rating: 4.2 },
  { id: 10, title: 'Código y café', author: 'Iván Robles', isbn: '978-84-0000-010-3', category: 'Tecnología', price: 29.9, synopsis: 'Guía amable para empezar a programar sin miedo.', pages: 340, year: 2024, rating: 4.6 },
]

const nuevoAutor = (nombre, categoria) => ({
  nombre,
  principal: categoria,
  secundaria: r() < 0.35 ? elegir(NOMBRES_CATEGORIAS) : categoria,
  debut: entre(1978, 2018),
  calidad: 3.1 + r() * 1.5,
  libros: 2 + Math.floor(r() ** 2 * 10),
})

const autores = ORIGINALES.map((libro) => nuevoAutor(libro.author, libro.category))
const usados = new Set(autores.map((a) => a.nombre))
const porGenerar = () => TOTAL - ORIGINALES.length - autores.reduce((s, a) => s + a.libros, 0)
while (porGenerar() > 0) {
  const nombre = `${elegir(NOMBRES)} ${elegir(APELLIDOS)}`
  if (usados.has(nombre)) continue
  usados.add(nombre)
  autores.push(nuevoAutor(nombre, elegir(NOMBRES_CATEGORIAS)))
}
autores[autores.length - 1].libros += porGenerar()

const titulosUsados = new Set(ORIGINALES.map((l) => l.title))
const nuevoTitulo = (cat) => {
  for (;;) {
    const titulo = mayuscula(`${elegir(cat.sujetos)} ${elegir(cat.complementos)}`)
    if (!titulosUsados.has(titulo)) {
      titulosUsados.add(titulo)
      return titulo
    }
  }
}

const redondearPrecio = (n) => Math.floor(n) + elegir([0.5, 0.9, 0.95])

const generados = []
for (const autor of autores) {
  for (let i = 0; i < autor.libros; i++) {
    const categoria = r() < 0.8 ? autor.principal : autor.secundaria
    const cat = CATEGORIAS[categoria]
    const paginas = entre(...cat.paginas)
    const sinopsis = `${mayuscula(elegir(cat.protas))} ${elegir(cat.tramas)} ${elegir(cat.lugares)}.`
    generados.push({
      title: nuevoTitulo(cat),
      author: autor.nombre,
      category: categoria,
      price: redondearPrecio(cat.precio * 0.7 + paginas * 0.02 + r() * 4),
      synopsis: sinopsis,
      pages: paginas,
      year: Math.min(2026, autor.debut + entre(0, 28)),
      rating: Math.round(Math.max(1, Math.min(5, autor.calidad + (r() - 0.5))) * 10) / 10,
    })
  }
}

for (let i = generados.length - 1; i > 0; i--) {
  const j = Math.floor(r() * (i + 1))
  ;[generados[i], generados[j]] = [generados[j], generados[i]]
}

const isbn = (id) => {
  const base = `97884${String(1000 + Math.floor(id / 1000)).padStart(4, '0')}${String(id % 1000).padStart(3, '0')}`
  const suma = [...base].reduce((s, d, i) => s + Number(d) * (i % 2 ? 3 : 1), 0)
  return `978-84-${base.slice(5, 9)}-${base.slice(9)}-${(10 - (suma % 10)) % 10}`
}

const libros = [
  ...ORIGINALES,
  ...generados.map((libro, i) => {
    const id = ORIGINALES.length + i + 1
    return { id, title: libro.title, author: libro.author, isbn: isbn(id), category: libro.category, price: libro.price, synopsis: libro.synopsis, pages: libro.pages, year: libro.year, rating: libro.rating }
  }),
]

const texto = (v) => (typeof v === 'string' ? `'${v.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'` : String(v))
const linea = (libro) => `  { ${Object.entries(libro).map(([k, v]) => `${k}: ${texto(v)}`).join(', ')} },`

const archivo = `// Dueño: TODOS, catálogo de ${TOTAL} libros de prueba. ⚠️ Compartido.
// GENERADO con IA (Claude) por scripts/generar-libros.mjs: no editar a mano, cambiar el script y volver a ejecutarlo.
// FORMATO DE UN LIBRO (contrato del grupo; en la A2 el back-end devolverá esto mismo):
// { id, title, author, isbn, category, price (número, €), cover, synopsis, pages, year, rating (0 a 5) }
// La portada (cover) no se guarda: se dibuja con generarPortada() a partir del título, el autor y la categoría.
import { generarPortada } from '../utils (Todos, funciones comunes)/generarPortada.js'

const librosBase = [
${libros.map(linea).join('\n')}
]

export const books = librosBase.map((book) => ({ ...book, cover: generarPortada(book) }))

export const categories = [...new Set(librosBase.map((book) => book.category))].sort()

export const authors = [...new Set(librosBase.map((book) => book.author))].sort()
`

writeFileSync(SALIDA, archivo)
const porAutor = autores.map((a) => a.libros + (ORIGINALES.some((o) => o.author === a.nombre) ? 1 : 0))
console.log(`${libros.length} libros · ${autores.length} autores (de ${Math.min(...porAutor)} a ${Math.max(...porAutor)} libros cada uno) · ${NOMBRES_CATEGORIAS.length} categorías`)
