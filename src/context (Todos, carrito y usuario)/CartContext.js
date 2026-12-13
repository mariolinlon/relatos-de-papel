// Dueño: TODOS, «cajón» del carrito. ⚠️ Compartido. Se lee en cualquier componente con:
//   const { items, addToCart, decreaseFromCart, removeFromCart, clearCart, totalItems, totalPrice } = useContext(CartContext)
import { createContext } from 'react'

export const CartContext = createContext(null)
