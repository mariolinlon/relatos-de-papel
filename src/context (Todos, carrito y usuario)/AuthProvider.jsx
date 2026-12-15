// Dueño: PERSONA 1 (acceso). Los NOMBRES de lo que se expone son el contrato del grupo: no cambiarlos.
//   user   → null si no hay sesión; si la hay, el usuario de data/users.js (sin la contraseña)
//   login(email, password) → true si entra bien, false si no
//   logout() → cierra la sesión
//   addOrder(order) → añade un pedido al historial del usuario (lo usa Checkout al pagar)
import { useEffect, useState } from 'react'
import { users } from '../data (Todos, datos de prueba)/users.js'
import { AuthContext } from './AuthContext.js'

const CLAVE_SESION = 'user'

// La sesión se guarda en sessionStorage: aguanta una recarga y se borra al cerrar la pestaña.
const leerSesion = () => {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE_SESION))
  } catch {
    return null
  }
}

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(leerSesion)

  useEffect(() => {
    if (user) {
      sessionStorage.setItem(CLAVE_SESION, JSON.stringify(user))
    } else {
      sessionStorage.removeItem(CLAVE_SESION)
    }
  }, [user])

  const login = (email, password) => {
    const emailLimpio = email.trim().toLowerCase()
    const encontrado = users.find(
      (u) => u.email === emailLimpio && u.password === password,
    )
    if (!encontrado) return false

    const usuario = { ...encontrado }
    delete usuario.password // la contraseña no sale de aquí
    setUser(usuario)
    return true
  }

  const logout = () => setUser(null)

  const addOrder = (order) => {
    setUser((actual) => ({ ...actual, orders: [order, ...(actual.orders ?? [])] }))
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, addOrder }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
