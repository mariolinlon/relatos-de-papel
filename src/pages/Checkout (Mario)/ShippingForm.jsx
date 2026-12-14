// Dueño: MARIO · Formulario de datos de envío (solo lo usa Checkout)
const ShippingForm = ({ datos, onChange }) => (
  <fieldset className="shipping-form">
    <legend>Datos de envío</legend>
    <label>
      Nombre completo
      <input name="name" value={datos.name} onChange={onChange} />
    </label>
    <label>
      Dirección
      <input name="address" value={datos.address} onChange={onChange} />
    </label>
    <div className="shipping-fila">
      <label>Ciudad <input name="city" value={datos.city} onChange={onChange} /></label>
      <label>Código postal <input name="zip" value={datos.zip} onChange={onChange} /></label>
    </div>
  </fieldset>
)

export default ShippingForm
