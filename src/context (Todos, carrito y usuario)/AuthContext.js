// Dueño: TODOS, «cajón» del usuario que ha iniciado sesión. ⚠️ Compartido. Se lee en cualquier componente con:
//   const { user, login, logout, addOrder } = useContext(AuthContext)
import { createContext } from 'react'

export const AuthContext = createContext(null)
