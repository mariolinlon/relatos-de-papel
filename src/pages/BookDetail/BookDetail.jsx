// Dueño: PERSONA 2 · Ruta: /libros/:bookId
// Enunciado: detalles de un libro y botón para añadirlo al carrito (es el ÚNICO sitio desde donde se añade).
// TODO: buscar el libro por id, mostrar sus datos y llamar a addToCart(book) del CartContext.
import { useParams } from 'react-router'
import './BookDetail.css'

const BookDetail = () => {
  const { bookId } = useParams() // ojo: llega como texto ("3"), no como número

  return (
    <section className="page book-detail">
      <h1>Libro {bookId}</h1>
      <p className="todo">Pendiente: ficha del libro y botón «Añadir al carrito».</p>
    </section>
  )
}

export default BookDetail
