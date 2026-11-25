// Dueño: PERSONA 1 (acceso). Los NOMBRES de lo que se expone son el contrato del grupo: no cambiarlos.
//   user   → null si no hay sesión; si la hay, el usuario de data/users.js (sin la contraseña)
//   login(email, password) → true si entra bien, false si no
//   logout() → cierra la sesión
import { useState } from 'react'
import { AuthContext } from './AuthContext.js'

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  // TODO Persona 1: buscar el usuario en data/users.js y, si email y contraseña coinciden,
  // guardarlo con setUser y devolver true. Si no, devolver false.
  // Idea de la Clase 4: guardar también en sessionStorage para no perder la sesión al recargar.
  const login = (email, password) => {
    console.log('login() pendiente de implementar', email, password, setUser)
    return false
  }

  // TODO Persona 1: vaciar el usuario (setUser(null)).
  const logout = () => {}

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
