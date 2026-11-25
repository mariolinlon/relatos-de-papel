// Dueño: PERSONA 1.
// TODO: si hay usuario (AuthContext), mostrar su nombre y un botón "Cerrar sesión"; si no, "Iniciar sesión".
import { Link } from 'react-router'

const Header = () => (
  <header className="header">
    <Link to="/" className="header-brand">Relatos de Papel</Link>
    <nav className="header-nav">
      <Link to="/libros">Libros</Link>
      <Link to="/perfil">Perfil</Link>
      <Link to="/login">Iniciar sesión</Link>
    </nav>
  </header>
)

export default Header
