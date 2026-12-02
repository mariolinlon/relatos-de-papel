// Dueño: PERSONA 1. Guardián de las rutas protegidas (/checkout y /perfil).
// Sin sesión manda a /login y apunta en location.state.from a dónde se iba, para volver después.
import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import { AuthContext } from '../../context (Todos, carrito y usuario)/AuthContext.js'

const PrivateRoute = () => {
  const { user } = useContext(AuthContext)
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export default PrivateRoute
