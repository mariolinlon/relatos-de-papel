// Dueño: ANALY · Ruta: /libros
// Enunciado: página principal con algunos libros y una barra de búsqueda arriba que, de momento,
// solo filtra por título. Al pulsar un libro se va a su ficha (/libros/:id). Aquí NO se añade al carrito.
import { books } from '../../data (Todos, datos de prueba)/books.js'
import { useEffect, useState } from 'react'
import { useBookSearch } from '../../hooks (Todos, custom hooks)/useBookSearch.js'
import BookGrid from '../../components/books (Analy)/BookGrid.jsx'
import SearchBar from '../../components/books (Analy)/SearchBar.jsx'
import './Home.css'

const Home = () => {
    const [catalog, setCatalog] = useState( [] )
    const [loading, setLoading] = useState( true )

    useEffect(() => {
        const timer = setTimeout(() => {
            setCatalog(books)
            setLoading(false)
        }, 600)

        return () => clearTimeout(timer)
    }, [])

    const { query, setQuery, results } = useBookSearch(catalog)

    return (
        <section className="page home">
            <h1>Libros</h1>
            <SearchBar value={query} onChange={setQuery} />
            {loading
                ? <p role="status">Cargando libros...</p>
                : <BookGrid books={results} />}
        </section>
    )
}

export default Home