// Dueño: ANALY · Barra de búsqueda por título.
import './SearchBar.css'

const SearchBar = ({ value, onChange }) => (
  <input
    className="search-bar"
    type="search"
    value={value}
    onChange={(event) => onChange(event.target.value)}
    placeholder="Buscar por título..."
    aria-label="Buscar libros por título"
  />
)

export default SearchBar
