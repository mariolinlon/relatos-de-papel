// Dueño: MARIO · Ruta: /checkout (PROTEGIDA)
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { books } from '../../data (Todos, datos de prueba)/books.js'
import { useFormulario } from '../../hooks (Todos, custom hooks)/useFormulario.js'
import OrderSummary from './OrderSummary.jsx'
import OrderSuccessModal from './OrderSuccessModal.jsx'
import ShippingForm from './ShippingForm.jsx'
import CardForm from './CardForm.jsx'
import './Checkout.css'

// TEMPORAL: hasta que el carrito real esté hecho
const itemsDePrueba = [
  { book: books[0], quantity: 1 },
  { book: books[2], quantity: 2 },
  { book: books[6], quantity: 1 },
]

const envioValido = (datos) =>
  Object.values(datos).every((valor) => valor.trim() !== '') && /^\d{5}$/.test(datos.zip)

const tarjetaValida = (datos) =>
  datos.number.replace(/\s/g, '').length === 16 &&
  /^(0[1-9]|1[0-2])\/\d{2}$/.test(datos.expiry) &&
  /^\d{3}$/.test(datos.cvc) &&
  datos.holder.trim() !== ''

const Checkout = () => {
  const [items, setItems] = useState(itemsDePrueba)
  const [pagando, setPagando] = useState(false)
  const [pedidoHecho, setPedidoHecho] = useState(false)
  const envio = useFormulario({ name: '', address: '', city: '', zip: '' }, envioValido)
  const tarjeta = useFormulario({ number: '', expiry: '', cvc: '', holder: '' }, tarjetaValida)
  const navigate = useNavigate()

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
      <h1>Finalizar compra</h1>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={pagar}>
          <ShippingForm datos={envio.valores} onChange={envio.cambiar} />
          <CardForm datos={tarjeta.valores} onChange={tarjeta.cambiar} />
          {!envio.completo && <p className="aviso">ⓘ Rellena todos los datos de envío.</p>}
          {!tarjeta.completo && <p className="aviso">ⓘ Completa los datos de la tarjeta.</p>}
          <button
            type="submit"
            className={pagando ? 'button checkout-pagar cargando' : 'button checkout-pagar'}
            disabled={!envio.completo || !tarjeta.completo || pagando || pedidoHecho}
          >
            {pagando ? '⏳ Pagando…' : 'Pagar'}
          </button>
        </form>
        <aside className="checkout-resumen">
          <h2>Tu pedido</h2>
          <OrderSummary items={items} />
        </aside>
      </div>
      {pedidoHecho && <OrderSuccessModal onClose={terminar} />}
    </section>
  )
}

export default Checkout
