// Dueño: TODOS, coloca el carrito siempre visible al lado de la principal y de la ficha de libro. ⚠️ Compartido.
import { Outlet } from 'react-router'
import CartPanel from '../cart (Persona 3)/CartPanel.jsx'

const ShopLayout = () => (
  <div className="shop">
    <div className="shop-content">
      <Outlet />
    </div>
    <CartPanel />
  </div>
)

export default ShopLayout
