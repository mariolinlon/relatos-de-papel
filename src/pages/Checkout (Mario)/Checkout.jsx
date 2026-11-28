// Dueño: MARIO · Ruta: /checkout (PROTEGIDA)
import { books } from '../../data (Todos, datos de prueba)/books.js'
import OrderSummary from './OrderSummary.jsx'
import './Checkout.css'

// TEMPORAL: hasta que el carrito real esté hecho
const itemsDePrueba = [
  { book: books[0], quantity: 1 },
  { book: books[2], quantity: 2 },
  { book: books[6], quantity: 1 },
]

const Checkout = () => (
  <section className="page checkout">
    <h1>Resumen del pedido</h1>
    <OrderSummary items={itemsDePrueba} />
    <p className="todo">Pendiente: botón «Pagar».</p>
  </section>
)

export default Checkout
