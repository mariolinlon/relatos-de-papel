import { useContext } from 'react'
import { Link } from 'react-router'
import { AuthContext } from '../../context (Todos, carrito y usuario)/AuthContext.js'
import RecentOrders from './RecentOrders.jsx'
import './Profile.css'

const Profile = () => {
  const { user } = useContext(AuthContext)

  return (
    <section className="page profile">
      <h1>Mi perfil</h1>
      <div className="profile__grid">
        <section className="profile__card">
          <h2>Datos personales</h2>
          <dl>
            <dt>Nombre</dt>
            <dd>{user.name}</dd>
            <dt>Correo electrónico</dt>
            <dd>{user.email}</dd>
          </dl>
          <Link className="button" to="/libros">Explorar libros</Link>
        </section>
        <RecentOrders orders={user.orders} />
      </div>
    </section>
  )
}

export default Profile
