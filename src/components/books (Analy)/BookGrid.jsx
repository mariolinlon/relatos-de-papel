// Dueño: ANALY
// Rejilla de libros: recibe una lista de libros y pinta un BookCard por cada uno.
// Si la lista está vacía (p. ej. la búsqueda no encuentra nada) muestra un mensaje.
import BookCard from './BookCard.jsx'
import './BookGrid.css'

const BookGrid = ({ books }) => {
    if (books.length === 0) {
        return <p className="book-grid__vacio">No se ha encontrado ningún libro.</p>
    }

    return (
        <div className="book-grid">
            {books.map((book) => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    )
}

export default BookGrid

