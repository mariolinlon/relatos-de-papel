// Dueño: MARIO · Resumen del pedido (solo lo usa Checkout)
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'

const OrderSummary = ({ items }) => {
  const total = items.reduce((suma, item) => suma + item.book.price * item.quantity, 0)

  return (
    <div className="order-summary">
      <ul>
        {items.map((item) => (
          <li key={item.book.id}>
            <span>{item.book.title}</span>
            <span>{item.quantity} × {formatPrice(item.book.price)}</span>
            <span>{formatPrice(item.book.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="order-total">Total: {formatPrice(total)}</p>
    </div>
  )
}

export default OrderSummary
