// Dueño: MARIO · Ruta: /checkout (PROTEGIDA)
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { books } from '../../data (Todos, datos de prueba)/books.js'
import OrderSummary from './OrderSummary.jsx'
import OrderSuccessModal from './OrderSuccessModal.jsx'
import ShippingForm from './ShippingForm.jsx'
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
  const [envio, setEnvio] = useState({ name: '', address: '', city: '', zip: '' })
  const navigate = useNavigate()

  const cambiarEnvio = (evento) => {
    setEnvio({ ...envio, [evento.target.name]: evento.target.value })
  }

  const envioCompleto =
    Object.values(envio).every((valor) => valor.trim() !== '') && /^\d{5}$/.test(envio.zip)

  const pagar = (evento) => {
    evento.preventDefault()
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
      <form onSubmit={pagar}>
        <ShippingForm datos={envio} onChange={cambiarEnvio} />
        {!envioCompleto && <p className="aviso">ⓘ Rellena todos los datos de envío para poder pagar.</p>}
        <button
          type="submit"
          className={pagando ? 'button cargando' : 'button'}
          disabled={!envioCompleto || pagando || pedidoHecho}
        >
          {pagando ? '⏳ Pagando…' : 'Pagar'}
        </button>
      </form>
      {pedidoHecho && <OrderSuccessModal onClose={terminar} />}
    </section>
  )
}

export default Checkout
