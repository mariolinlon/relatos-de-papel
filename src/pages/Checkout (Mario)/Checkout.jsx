// Dueño: MARIO · Ruta: /checkout (PROTEGIDA)
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { books } from '../../data (Todos, datos de prueba)/books.js'
import OrderSummary from './OrderSummary.jsx'
import OrderSuccessModal from './OrderSuccessModal.jsx'
import './Checkout.css'

// TEMPORAL: hasta que el carrito real esté hecho
const itemsDePrueba = [
  { book: books[0], quantity: 1 },
  { book: books[2], quantity: 2 },
  { book: books[6], quantity: 1 },
]

const Checkout = () => {
  const [items, setItems] = useState(itemsDePrueba)
  const [pagando, setPagando] = useState(false)
  const [pedidoHecho, setPedidoHecho] = useState(false)
  const navigate = useNavigate()

  const pagar = () => {
    setPagando(true)
    setTimeout(() => {
      setPagando(false)
      setPedidoHecho(true)
    }, 1500)
  }

  const terminar = () => {
    setItems([])
    navigate('/libros')
  }

  if (items.length === 0) {
    return (
      <section className="page checkout">
        <h1>Tu carrito está vacío</h1>
        <p>Añade algún libro para poder hacer el pedido.</p>
        <Link to="/libros" className="button">Ver libros</Link>
      </section>
    )
  }

  return (
    <section className="page checkout">
      <h1>Resumen del pedido</h1>
      <OrderSummary items={items} />
      <button
        type="button"
        className={pagando ? 'button cargando' : 'button'}
        onClick={pagar}
        disabled={pagando || pedidoHecho}
      >
        {pagando ? '⏳ Pagando…' : 'Pagar'}
      </button>
      {pedidoHecho && <OrderSuccessModal onClose={terminar} />}
    </section>
  )
}

export default Checkout
