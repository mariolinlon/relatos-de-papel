import { books } from '../../data (Todos, datos de prueba)/books.js'
import { formatPrice } from '../../utils (Todos, funciones comunes)/formatPrice.js'

const titles = new Map(books.map(({ id, title }) => [id, title]))
const dateFormat = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'long',
  timeZone: 'UTC',
})

const Order = ({ order }) => (
  <li className="profile__order">
    <div>
      <strong>Pedido #{order.id}</strong>
      <time dateTime={order.date}>{dateFormat.format(new Date(order.date))}</time>
    </div>
    <span>{order.bookIds.map(id => titles.get(id) ?? `Libro #${id}`).join(' · ')}</span>
    <strong className="profile__total">{formatPrice(order.total)}</strong>
  </li>
)

const RecentOrders = ({ orders = [] }) => {
  // Fechas ISO (AAAA-MM-DD). Ordenamos una copia para conservar la sesión intacta.
  const recent = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .slice(0, 5)

  return (
    <section className="profile__history">
      <h2>Últimos pedidos</h2>
      {recent.length ? (
        <ol className="profile__orders">
          {recent.map(order => <Order key={order.id} order={order} />)}
        </ol>
      ) : (
        <p>Aún no has realizado pedidos.</p>
      )}
    </section>
  )
}

export default RecentOrders
