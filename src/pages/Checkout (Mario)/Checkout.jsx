// Dueño: MARIO · Ruta: /checkout (PROTEGIDA)
import { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../../context (Todos, carrito y usuario)/AuthContext.js'
import { CartContext } from '../../context (Todos, carrito y usuario)/CartContext.js'
import { useFormulario } from '../../hooks (Todos, custom hooks)/useFormulario.js'
import OrderSummary from './OrderSummary.jsx'
import OrderSuccessModal from './OrderSuccessModal.jsx'
import ShippingForm from './ShippingForm.jsx'
import CardForm from './CardForm.jsx'
import './Checkout.css'

const envioValido = (datos) =>
  Object.values(datos).every((valor) => valor.trim() !== '') && /^\d{5}$/.test(datos.zip)

const tarjetaValida = (datos) =>
  datos.number.replace(/\s/g, '').length === 16 &&
  /^(0[1-9]|1[0-2])\/\d{2}$/.test(datos.expiry) &&
  /^\d{3}$/.test(datos.cvc) &&
  datos.holder.trim() !== ''

const Checkout = () => {
  const { items, clearCart } = useContext(CartContext)
  const { user, addOrder } = useContext(AuthContext)
  const [pagando, setPagando] = useState(false)
  const [pedidoHecho, setPedidoHecho] = useState(false)
  const envio = useFormulario(
    { name: user.name, address: user.address ?? '', city: user.city ?? '', zip: user.zip ?? '' },
    envioValido,
  )
  const tarjeta = useFormulario({ number: '', expiry: '', cvc: '', holder: '' }, tarjetaValida)
  const navigate = useNavigate()

  const pagar = (evento) => {
    evento.preventDefault()
    setPagando(true)
    setTimeout(() => {
      const total = items.reduce((suma, item) => suma + item.book.price * item.quantity, 0)
      addOrder({
        id: Math.max(0, ...(user.orders ?? []).map((o) => o.id)) + 1,
        date: new Date().toLocaleDateString('sv-SE'),
        bookIds: items.map((item) => item.book.id),
        total: Math.round(total * 100) / 100,
      })
      setPagando(false)
      setPedidoHecho(true)
    }, 1500)
  }

  const terminar = () => {
    clearCart()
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
