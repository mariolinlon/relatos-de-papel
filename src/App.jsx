// Dueño: TODOS, mapa de rutas: qué pantalla sale en cada dirección. ⚠️ Compartido.
// Cada pantalla vive en su propia carpeta dentro de src/pages. No cambiar sin avisar al grupo.
import { Routes, Route } from 'react-router'
import Layout from './components/layout (Persona 1)/Layout.jsx'
import ShopLayout from './components/layout (Persona 1)/ShopLayout.jsx'
import PrivateRoute from './components/routing (Persona 1)/PrivateRoute.jsx'
import Landing from './pages/Landing (IA)/Landing.jsx'
import Login from './pages/Login (Persona 2)/Login.jsx'
import Home from './pages/Home (Analy)/Home.jsx'
import BookDetail from './pages/BookDetail (Arnau)/BookDetail.jsx'
import Checkout from './pages/Checkout (Mario)/Checkout.jsx'
import Profile from './pages/Profile (Persona 3)/Profile.jsx'
import NotFound from './pages/NotFound (IA)/NotFound.jsx'

const App = () => (
  <Routes>
    {/* Layout: cabecera y pie comunes a todas las pantallas */}
    <Route element={<Layout />}>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Pantallas con el carrito visible (lo pide el enunciado) */}
      <Route element={<ShopLayout />}>
        <Route path="/libros" element={<Home />} />
        <Route path="/libros/:bookId" element={<BookDetail />} />
      </Route>

      {/* Pantallas protegidas: solo con sesión iniciada */}
      <Route element={<PrivateRoute />}>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/perfil" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)

export default App
