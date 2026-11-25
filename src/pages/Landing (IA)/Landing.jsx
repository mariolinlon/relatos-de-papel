// Dueño: IA (Claude, al final del proyecto) · Ruta: /
// Enunciado: "Vista de acceso: muestra una landing" (presentación tipo marketing de la librería).
// TODO: portada, eslogan, algún bloque de ventajas y botón para entrar a la tienda.
import { Link } from 'react-router'
import './Landing.css'

const Landing = () => (
  <section className="page landing">
    <h1>Relatos de Papel</h1>
    <p className="todo">Pendiente: landing de presentación.</p>
    <Link to="/libros" className="button">Entrar a la tienda</Link>
  </section>
)

export default Landing
