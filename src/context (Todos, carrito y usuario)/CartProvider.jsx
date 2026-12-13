// Dueño: IA (Claude). Los NOMBRES de lo que se expone son el contrato del grupo: no cambiarlos.
//   items                 → [{ book, quantity }]
//   addToCart(book)       → añade un libro (si ya está, suma 1 a quantity)
//   decreaseFromCart(id)  → resta 1 (si llega a 0, lo quita)
//   removeFromCart(id)    → quita ese libro del carrito
//   clearCart()           → vacía el carrito (se usa al pagar)
//   totalItems            → número total de libros
//   totalPrice            → precio total
// El carrito se guarda en localStorage (solo id y cantidad) para que aguante una recarga.
import { useEffect, useState } from 'react'
import { books } from '../data (Todos, datos de prueba)/books.js'
import { CartContext } from './CartContext.js'

const CLAVE = 'cart'

const leerCarrito = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE)) ?? []
    return guardado
      .map(({ id, quantity }) => ({ book: books.find((b) => b.id === id), quantity }))
      .filter((item) => item.book && item.quantity > 0)
  } catch {
    return []
  }
}

const CartProvider = ({ children }) => {
  const [items, setItems] = useState(leerCarrito)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items.map((i) => ({ id: i.book.id, quantity: i.quantity }))))
    } catch {
      // sin localStorage el carrito funciona igual, solo que no aguanta la recarga
    }
  }, [items])

  const addToCart = (book) => {
    setItems((actuales) =>
      actuales.some((i) => i.book.id === book.id)
        ? actuales.map((i) => (i.book.id === book.id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...actuales, { book, quantity: 1 }],
    )
  }

  const decreaseFromCart = (bookId) => {
    setItems((actuales) =>
      actuales
        .map((i) => (i.book.id === bookId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0),
    )
  }

  const removeFromCart = (bookId) => {
    setItems((actuales) => actuales.filter((i) => i.book.id !== bookId))
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((suma, i) => suma + i.quantity, 0)
  const totalPrice = items.reduce((suma, i) => suma + i.book.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addToCart, decreaseFromCart, removeFromCart, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
