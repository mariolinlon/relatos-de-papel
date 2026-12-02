// Dueño: GABRIEL · Ruta: /login
// Formulario de inicio de sesión (no hay registro). Si entra bien, redirige a /perfil
// o a la página protegida a la que se iba (guardada en location.state.from).
import { useContext, useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { AuthContext } from '../../context (Todos, carrito y usuario)/AuthContext.js'
import './Login.css'

const Login = () => {
  const { user, login } = useContext(AuthContext)
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Cubre los dos casos: acaba de iniciar sesión o ya la tenía abierta.
  if (user) {
    return <Navigate to={location.state?.from ?? '/perfil'} replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!login(email, password)) {
      setError('Email o contraseña incorrectos.')
    }
  }

  const handleChange = (setValue) => (event) => {
    setValue(event.target.value)
    setError('')
  }

  return (
    <section className="page login">
      <div className="login-card">
        <h1>Iniciar sesión</h1>
        <p className="login-intro">Entra para ver tu perfil y completar tus pedidos.</p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={handleChange(setEmail)}
            required
          />

          <label htmlFor="login-password">Contraseña</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={handleChange(setPassword)}
            required
          />

          {error && <p className="login-error" role="alert">{error}</p>}

          <button type="submit" className="button">Entrar</button>
        </form>

        <p className="login-demo">Usuario de prueba: ana@relatos.es / 1234</p>
      </div>
    </section>
  )
}

export default Login
