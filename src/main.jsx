// Dueño: TODOS, punto de entrada: arranca la app dentro del router y de los contextos. ⚠️ Compartido.
// No cambiar sin avisar al grupo.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import AuthProvider from './context (Todos, carrito y usuario)/AuthProvider.jsx'
import CartProvider from './context (Todos, carrito y usuario)/CartProvider.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
