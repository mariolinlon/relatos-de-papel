// Dueño: PERSONA 3. Panel del carrito (visible en la página principal y en la ficha de libro).
// TODO: listar items del CartContext, botón para quitar cada libro, total y botón "Ir al checkout".
import { useContext } from 'react'
import { Link } from 'react-router'
import { CartContext } from '../../context (Todos, carrito y usuario)/CartContext.js'

const CartPanel = () => {
  const { totalItems } = useContext(CartContext)

  return (
    <aside className="cart-panel">
      <h2>Carrito ({totalItems})</h2>
      <p className="todo">Pendiente: lista de libros del carrito.</p>
      <Link to="/checkout" className="button">Ir al checkout</Link>
    </aside>
  )
}

export default CartPanel
