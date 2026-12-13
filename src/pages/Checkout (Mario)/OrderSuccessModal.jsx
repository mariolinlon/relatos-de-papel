// Dueño: MARIO · Ventana de "pedido realizado" (solo la usa Checkout)
const OrderSuccessModal = ({ onClose }) => (
  <div className="modal-fondo">
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
      <div className="modal-icono">✓</div>
      <h2 id="modal-titulo">¡Pedido realizado!</h2>
      <p>Gracias por tu compra. Te llegará un correo con los detalles.</p>
      <button type="button" className="button" onClick={onClose} autoFocus>
        Volver a la tienda
      </button>
    </div>
  </div>
)

export default OrderSuccessModal
