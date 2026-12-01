// Dueño: PERSONA 1. Cabecera común: navegación y estado de la sesión.
import { startTransition, useContext } from 'react'
import { Link, useNavigate } from 'react-router'
import { AuthContext } from '../../context (Todos, carrito y usuario)/AuthContext.js'
import ThemeToggle from './ThemeToggle.jsx'
import './Header.css'

const Header = () => {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
    // React Router cambia de ruta dentro de una transición. Cerrando la sesión en otra, ambos cambios
    // se aplican a la vez y PrivateRoute no nos desvía a /login al salir desde una pantalla protegida.
    startTransition(logout)
  }

  return (
    <header className="header">
      <Link to="/" className="header-brand">Relatos de Papel</Link>
      <nav className="header-nav">
        <Link to="/libros">Libros</Link>
        <Link to="/perfil">Perfil</Link>
        {user ? (
          <>
            <span className="header-user">Hola, {user.name}</span>
            <button type="button" className="header-logout" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
        <ThemeToggle />
      </nav>
    </header>
  )
}

export default Header
