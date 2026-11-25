// ⚠️ COMPARTIDO (Persona 2 + Persona 3). Pantallas de tienda: el contenido a la izquierda y el carrito siempre visible.
import { Outlet } from 'react-router'
import CartPanel from '../cart/CartPanel.jsx'

const ShopLayout = () => (
  <div className="shop">
    <div className="shop-content">
      <Outlet />
    </div>
    <CartPanel />
  </div>
)

export default ShopLayout
