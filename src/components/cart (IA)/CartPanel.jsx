// Dueño: IA (Claude). Panel del carrito (visible en la página principal y en la ficha de libro).
import { useContext } from 'react'
import { Link } from 'react-router'
import { CartContext } from '../../context (Todos, carrito y usuario)/CartContext.js'
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'
import './CartPanel.css'

const CartPanel = () => {
  const { items, addToCart, decreaseFromCart, removeFromCart, totalItems, totalPrice } = useContext(CartContext)

  return (
    <aside className="cart-panel" aria-label="Carrito">
      <h2>🛒 Carrito ({totalItems})</h2>

      {items.length === 0 ? (
        <p className="cart-vacio">Tu carrito está vacío. Entra en un libro para añadirlo.</p>
      ) : (
        <>
          <ul className="cart-lista">
            {items.map(({ book, quantity }) => (
              <li key={book.id} className="cart-linea">
                <img className="cart-portada" src={book.cover} alt="" />
                <div className="cart-info">
                  <Link to={`/libros/${book.id}`} className="cart-titulo">{book.title}</Link>
                  <span className="cart-precio">{formatPrice(book.price * quantity)}</span>
                  <div className="cart-controles">
                    <button type="button" onClick={() => decreaseFromCart(book.id)} aria-label={`Quitar uno de ${book.title}`}>−</button>
                    <span aria-label="Cantidad">{quantity}</span>
                    <button type="button" onClick={() => addToCart(book)} aria-label={`Añadir otro de ${book.title}`}>+</button>
                    <button type="button" className="cart-quitar" onClick={() => removeFromCart(book.id)} aria-label={`Eliminar ${book.title} del carrito`}>✕</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="cart-total">
            <span>Total</span>
            <strong>{formatPrice(totalPrice)}</strong>
          </p>
          <Link to="/checkout" className="button cart-checkout">Ir al checkout</Link>
        </>
      )}
    </aside>
  )
}

export default CartPanel
