// ⚠️ COMPARTIDO. Datos de prueba del catálogo. Dueño de ampliarlo: PERSONA 2 (con IA, ~500 libros).
// FORMATO DE UN LIBRO (contrato del grupo; en la A2 el back-end devolverá esto mismo):
// {
//   id: 1,                      número único
//   title: 'El faro del norte',
//   author: 'María Lorente',
//   isbn: '978-84-0000-001-1',
//   category: 'Novela',
//   price: 18.9,                número, en euros
//   cover: '',                  URL o ruta de la portada (vale repetir 4-5 portadas)
//   synopsis: '...',
//   pages: 320,
//   year: 2021,
//   rating: 4.5                 de 0 a 5
// }
export const books = [
  { id: 1, title: 'El faro del norte', author: 'María Lorente', isbn: '978-84-0000-001-1', category: 'Novela', price: 18.9, cover: '', synopsis: 'Una farera descubre que las cartas que llegan con la marea están escritas para ella.', pages: 320, year: 2021, rating: 4.5 },
  { id: 2, title: 'Tinta y sal', author: 'Jorge Albarrán', isbn: '978-84-0000-002-8', category: 'Poesía', price: 14.5, cover: '', synopsis: 'Poemas escritos en un puerto pesquero durante un invierno.', pages: 128, year: 2019, rating: 4.1 },
  { id: 3, title: 'La ciudad dormida', author: 'Lucía Brenes', isbn: '978-84-0000-003-5', category: 'Fantasía', price: 21.0, cover: '', synopsis: 'Una ciudad entera se queda dormida y solo una niña sigue despierta.', pages: 412, year: 2022, rating: 4.7 },
  { id: 4, title: 'Mapas del sur', author: 'Tomás Vidal', isbn: '978-84-0000-004-2', category: 'Viajes', price: 16.75, cover: '', synopsis: 'Crónicas de un viaje en bicicleta desde León hasta Cádiz.', pages: 256, year: 2018, rating: 3.9 },
  { id: 5, title: 'Ceniza blanca', author: 'Elena Suárez', isbn: '978-84-0000-005-9', category: 'Thriller', price: 19.9, cover: '', synopsis: 'Un incendio en una biblioteca esconde algo más que un accidente.', pages: 388, year: 2023, rating: 4.3 },
  { id: 6, title: 'El último tren', author: 'Andrés Pino', isbn: '978-84-0000-006-6', category: 'Novela', price: 17.5, cover: '', synopsis: 'Seis desconocidos comparten vagón en el último tren antes del cierre de la línea.', pages: 298, year: 2020, rating: 4.0 },
  { id: 7, title: 'Bajo la higuera', author: 'Carmen Ríos', isbn: '978-84-0000-007-3', category: 'Infantil', price: 12.95, cover: '', synopsis: 'Tres hermanos montan un club secreto en el patio de su abuela.', pages: 96, year: 2021, rating: 4.8 },
  { id: 8, title: 'Cartas a nadie', author: 'Pablo Ferrer', isbn: '978-84-0000-008-0', category: 'Ensayo', price: 15.0, cover: '', synopsis: 'Reflexiones sobre escribir cuando nadie va a leerte.', pages: 176, year: 2017, rating: 3.8 },
  { id: 9, title: 'Raíces de piedra', author: 'Nuria Gallego', isbn: '978-84-0000-009-7', category: 'Historia', price: 24.5, cover: '', synopsis: 'La historia de los pueblos de montaña contada por sus casas.', pages: 452, year: 2016, rating: 4.2 },
  { id: 10, title: 'Código y café', author: 'Iván Robles', isbn: '978-84-0000-010-3', category: 'Tecnología', price: 29.9, cover: '', synopsis: 'Guía amable para empezar a programar sin miedo.', pages: 340, year: 2024, rating: 4.6 },
]
