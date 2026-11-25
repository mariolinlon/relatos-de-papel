// Dueño: ANALY · Ruta: /libros
// Enunciado: página principal con algunos libros y una barra de búsqueda arriba que, de momento,
// solo filtra por título. Al pulsar un libro se va a su ficha (/libros/:id). Aquí NO se añade al carrito.
// TODO: buscador, rejilla de tarjetas de libro (componente propio) y carga de datos con useEffect.
import { Link } from 'react-router'
import { books } from '../../data (Todos, datos de prueba)/books.js'
import './Home.css'

const Home = () => (
  <section className="page home">
    <h1>Libros</h1>
    <p className="todo">Pendiente: buscador y rejilla de libros.</p>
    {/* TEMPORAL: lista mínima para probar la navegación. Borrar al hacer la rejilla. */}
    <ul>
      {books.slice(0, 3).map((book) => (
        <li key={book.id}>
          <Link to={`/libros/${book.id}`}>{book.title}</Link>
        </li>
      ))}
    </ul>
  </section>
)

export default Home
