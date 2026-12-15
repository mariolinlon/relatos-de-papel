// Dueño: MARIO · Formulario de tarjeta tipo Stripe (pago simulado, solo lo usa Checkout)
const formatear = {
  number: (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '),
  expiry: (v) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  },
  cvc: (v) => v.replace(/\D/g, '').slice(0, 3),
}

const CardForm = ({ datos, onChange }) => {
  const cambiar = (evento) => {
    const { name, value } = evento.target
    const limpio = formatear[name] ? formatear[name](value) : value
    onChange({ target: { name, value: limpio } })
  }

  return (
    <fieldset className="shipping-form">
      <legend>Pago con tarjeta</legend>
      <label>
        Número de tarjeta
        <input name="number" value={datos.number} onChange={cambiar} inputMode="numeric" placeholder="1234 1234 1234 1234" />
      </label>
      <div className="card-fila">
        <label>Caducidad <input name="expiry" value={datos.expiry} onChange={cambiar} inputMode="numeric" placeholder="MM/AA" /></label>
        <label>CVC <input name="cvc" value={datos.cvc} onChange={cambiar} inputMode="numeric" placeholder="123" /></label>
      </div>
      <label>
        Titular de la tarjeta
        <input name="holder" value={datos.holder} onChange={cambiar} />
      </label>
      <p className="card-nota">🔒 Pago simulado: no se guarda ni se envía ningún dato. Prueba con 4242 4242 4242 4242.</p>
    </fieldset>
  )
}

export default CardForm
