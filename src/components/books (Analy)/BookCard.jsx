// Dueño: ANALY · Tarjeta de un libro: portada, título, autor y precio; al pulsarla abre su ficha.
import { Link } from 'react-router'
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'
import './BookCard.css'

const BookCard = ({ book }) => (
  <article className="book-card">
    <Link to={`/libros/${book.id}`}>
      <img src={book.cover} alt={`Portada de ${book.title}`} loading="lazy" />
      <h3>{book.title}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__meta">{formatPrice(book.price)} · ★ {book.rating}</p>
    </Link>
  </article>
)

export default BookCard
