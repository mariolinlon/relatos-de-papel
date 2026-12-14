// Dueño: IA (Claude) · Ruta: /  (presentación de la librería y entrada a la tienda)
import { Link } from 'react-router'
import { books, categories } from '../../data (Todos, datos de prueba)/books.js'
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'
import './Landing.css'

const mejorValorados = [...books].sort((a, b) => b.rating - a.rating || b.year - a.year).slice(0, 6)
const abanico = mejorValorados.slice(0, 3)

const ventajas = [
  { titulo: `${books.length} libros`, texto: `De ${categories.length} géneros: novela, fantasía, ensayo, infantil y mucho más.` },
  { titulo: 'Envío en 48 horas', texto: 'Recibe tu pedido en casa en dos días laborables.' },
  { titulo: 'Pago seguro', texto: 'Revisa tu pedido y paga en un solo paso.' },
]

const Landing = () => (
  <div className="landing">
    <section className="landing-hero">
      <div className="landing-texto">
        <h1>Relatos de Papel</h1>
        <p>Tu librería online. Encuentra tu próxima lectura entre {books.length} títulos y recíbela en casa.</p>
        <Link to="/libros" className="button landing-boton">Explorar libros</Link>
      </div>
      <div className="landing-abanico" aria-hidden="true">
        {abanico.map((book) => (
          <img key={book.id} src={book.cover} alt="" />
        ))}
      </div>
    </section>

    <ul className="landing-ventajas">
      {ventajas.map((v) => (
        <li key={v.titulo}>
          <strong>{v.titulo}</strong>
          <span>{v.texto}</span>
        </li>
      ))}
    </ul>

    <section>
      <h2>Los mejor valorados</h2>
      <ul className="landing-libros">
        {mejorValorados.map((book) => (
          <li key={book.id}>
            <Link to={`/libros/${book.id}`} className="landing-libro">
              <img src={book.cover} alt={`Portada de ${book.title}`} />
              <span className="landing-titulo">{book.title}</span>
              <span className="landing-autor">{book.author}</span>
              <span className="landing-precio">{formatPrice(book.price)} · ★ {book.rating}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2>Géneros</h2>
      <ul className="landing-generos">
        {categories.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  </div>
)

export default Landing
