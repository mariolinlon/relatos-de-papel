// Dueño: PERSONA 1. Guardián de las rutas protegidas (/checkout y /perfil).
// TODO: leer el usuario del AuthContext. Si no hay usuario, devolver
//   <Navigate to="/login" replace state={{ from: location.pathname }} />
// para que, tras iniciar sesión, vuelva a donde iba (Clase 4, 1h02m05s y 1h09m07s).
// DE MOMENTO deja pasar a todo el mundo, para que se pueda trabajar en checkout y perfil.
import { Outlet } from 'react-router'

const PrivateRoute = () => <Outlet />

export default PrivateRoute
