// Dueño: PERSONA 1.
// TODO: si hay usuario (AuthContext), mostrar su nombre y un botón "Cerrar sesión"; si no, "Iniciar sesión".
import { Link } from 'react-router'
import ThemeToggle from './ThemeToggle.jsx'

const Header = () => (
  <header className="header">
    <Link to="/" className="header-brand">Relatos de Papel</Link>
    <nav className="header-nav">
      <Link to="/libros">Libros</Link>
      <Link to="/perfil">Perfil</Link>
      <Link to="/login">Iniciar sesión</Link>
      <ThemeToggle />
    </nav>
  </header>
)

export default Header
