// Dueño: PERSONA 3 · Ruta: /checkout (PROTEGIDA)
// Enunciado: resumen de los libros que se van a comprar y botón de pagar. Pago simulado, EN ESTE ORDEN:
//   1) aviso de pedido realizado (alert, toast o modal: el profe acepta cualquiera)
//   2) vaciar el carrito (clearCart)
//   3) redirigir a /libros (useNavigate)
import './Checkout.css'

const Checkout = () => (
  <section className="page checkout">
    <h1>Resumen del pedido</h1>
    <p className="todo">Pendiente: resumen del carrito y botón «Pagar».</p>
  </section>
)

export default Checkout
