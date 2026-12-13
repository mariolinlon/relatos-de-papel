// Dueño: ARNAU · Ruta: /libros/:bookId
import { useContext } from 'react'
import { Link, useParams } from 'react-router'
import { books } from '../../data (Todos, datos de prueba)/books.js'
import { CartContext } from '../../context (Todos, carrito y usuario)/CartContext.js'
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'
import './BookDetail.css'

const BookDetail = () => {
  const { bookId } = useParams()
  const { addToCart } = useContext(CartContext)

  const book = books.find((book) => book.id === Number(bookId))

  if (!book) {
    return (
      <section className="page book-detail">
        <Link to="/libros" className="book-detail-back">
          ← Volver al catálogo
        </Link>
        <h1>Libro no encontrado</h1>
      </section>
    )
  }

  return (
    <section className="page book-detail">
      <Link to="/libros" className="book-detail-back">
        ← Volver al catálogo
      </Link>

      <div className="book-detail-header">
        {book.cover && (
          <img
            className="book-detail-cover"
            src={book.cover}
            alt={`Portada de ${book.title}`}
          />
        )}

        <div className="book-detail-info">
          <span className="book-detail-category">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-detail-author">{book.author}</p>
          <p className="book-detail-price">{formatPrice(book.price)}</p>

          <button
            type="button"
            className="button"
            onClick={() => addToCart(book)}
          >
            Añadir al carrito
          </button>
        </div>
      </div>

      <div className="book-detail-synopsis">
        <h2>Sinopsis</h2>
        <p>{book.synopsis}</p>
      </div>

      <div className="book-detail-specs">
        <h2>Detalles del libro</h2>
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Páginas:</strong> {book.pages}</p>
        <p><strong>Año de publicación:</strong> {book.year}</p>
      </div>
    </section>
  )
}

export default BookDetail
