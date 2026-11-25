// ⚠️ ARCHIVO COMPARTIDO. Aquí solo está el mapa de rutas de la aplicación.
// Cada pantalla vive en su propia carpeta dentro de src/pages. No cambiar sin avisar al grupo.
import { Routes, Route } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import ShopLayout from './components/layout/ShopLayout.jsx'
import PrivateRoute from './components/routing/PrivateRoute.jsx'
import Landing from './pages/Landing/Landing.jsx'
import Login from './pages/Login/Login.jsx'
import Home from './pages/Home/Home.jsx'
import BookDetail from './pages/BookDetail/BookDetail.jsx'
import Checkout from './pages/Checkout/Checkout.jsx'
import Profile from './pages/Profile/Profile.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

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
