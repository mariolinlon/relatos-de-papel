// Dueño: PERSONA 2 · Ruta: /login
// Enunciado: formulario sencillo de inicio de sesión (no hay registro). Si entra bien, redirige a /perfil
// (o a la página protegida a la que iba, guardada en location.state.from).
// TODO: formulario con email y contraseña (useState), llamar a login() del AuthContext y redirigir con useNavigate.
import './Login.css'

const Login = () => (
  <section className="page login">
    <h1>Iniciar sesión</h1>
    <p className="todo">Pendiente: formulario de login. Usuario de prueba: ana@relatos.es / 1234</p>
  </section>
)

export default Login
