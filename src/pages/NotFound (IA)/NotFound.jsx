// Dueño: IA (Claude, al final del proyecto) · Ruta: * (cualquier dirección que no exista)
import { Link } from 'react-router'
import './NotFound.css'

const NotFound = () => (
  <section className="page not-found">
    <h1>Página no encontrada</h1>
    <Link to="/" className="button">Volver al inicio</Link>
  </section>
)

export default NotFound
