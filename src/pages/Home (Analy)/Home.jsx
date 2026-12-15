// Dueño: ANALY · Ruta: /libros
// Enunciado: página principal con algunos libros y una barra de búsqueda arriba que, de momento,
// solo filtra por título. Al pulsar un libro se va a su ficha (/libros/:id). Aquí NO se añade al carrito.
// TODO: buscador y carga de datos con useEffect.
import { books } from '../../data (Todos, datos de prueba)/books.js'
import { useBookSearch } from '../../hooks (Todos, custom hooks)/useBookSearch.js'
import BookGrid from '../../components/books (Analy)/BookGrid.jsx'
import SearchBar from '../../components/books (Analy)/SearchBar.jsx'
import './Home.css'

const Home = () => {
    const { query, setQuery, results } = useBookSearch(books)

    return (
        <section className="page home">
            <h1>Libros</h1>
            <SearchBar value={query} onChange={setQuery} />
            <BookGrid books={results} />
        </section>
    )
}

export default Home