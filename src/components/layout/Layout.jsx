// Dueño: PERSONA 1. Esqueleto común: cabecera arriba, pie abajo y en medio la pantalla de la ruta actual.
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

const Layout = () => (
  <div className="app">
    <Header />
    <main className="app-main">
      <Outlet /> {/* aquí React Router pinta la pantalla que toque */}
    </main>
    <Footer />
  </div>
)

export default Layout
