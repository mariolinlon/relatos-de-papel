// Dueño: PERSONA 3 (compra). Los NOMBRES de lo que se expone son el contrato del grupo: no cambiarlos.
//   items               → [{ book, quantity }]
//   addToCart(book)     → añade un libro (si ya está, suma 1 a quantity)
//   removeFromCart(id)  → quita ese libro del carrito
//   clearCart()         → vacía el carrito (se usa al pagar)
//   totalItems          → número total de libros
//   totalPrice          → precio total
import { useState } from 'react'
import { CartContext } from './CartContext.js'

const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])

  // TODO Persona 3: implementar. Recuerda (Clase 3): siempre un array NUEVO, nunca modificar el mismo.
  const addToCart = (book) => {
    console.log('addToCart() pendiente de implementar', book, setItems)
  }
  const removeFromCart = (bookId) => {
    console.log('removeFromCart() pendiente de implementar', bookId)
  }
  const clearCart = () => {}

  // TODO Persona 3: calcularlos a partir de items.
  const totalItems = 0
  const totalPrice = 0

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
