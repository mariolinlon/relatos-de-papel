// Dueño: MARIO · Resumen del pedido (solo lo usa Checkout)
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'

const OrderSummary = ({ items }) => {
  const total = items.reduce((suma, item) => suma + item.book.price * item.quantity, 0)

  return (
    <div className="order-summary">
      <ul>
        {items.map((item) => (
          <li key={item.book.id} className="resumen-linea">
            <img className="resumen-portada" src={item.book.cover} alt="" />
            <div className="resumen-info">
              <span className="resumen-titulo">{item.book.title}</span>
              <span>{item.quantity} × {formatPrice(item.book.price)}</span>
            </div>
            <span className="resumen-subtotal">{formatPrice(item.book.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="order-total">
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </p>
    </div>
  )
}

export default OrderSummary
