# Relatos de Papel · Actividad 1 (Desarrollo Web Full Stack)

SPA en React 19 + React Router 7, creada con Vite. Front-end de la librería online del proyecto transversal.
Entrega: **18 de diciembre de 2026** (Moodle, un único `.7z`).

> Este esqueleto se generó con ayuda de IA (Claude). Hay que mencionarlo en la vídeo-memoria, en el apartado de uso de IA.

## Arrancar en local

```bash
npm install      # descarga las librerías en node_modules (solo la primera vez o si cambia package.json)
npm run dev      # abre la app en http://localhost:5173
```

Usuario de prueba: `ana@relatos.es` / `1234` (en `src/data/users.js`).

## Estructura

```
src/
├── main.jsx                 ⚠️ compartido: monta router + contextos
├── App.jsx                  ⚠️ compartido: mapa de rutas
├── index.css                ⚠️ compartido: paleta y estilos globales
├── context/                 los "cajones" compartidos
│   ├── AuthContext.js  + AuthProvider.jsx    (usuario)  → Persona 1
│   └── CartContext.js  + CartProvider.jsx    (carrito)  → Persona 3
├── data/
│   ├── books.js             catálogo de prueba (10 → ~500 con IA)  → Persona 2
│   └── users.js             usuarios y sus pedidos
├── hooks/                   custom hooks (al menos uno original)
├── components/
│   ├── layout/              Layout, Header, Footer (Persona 1) · ShopLayout (compartido)
│   ├── routing/             PrivateRoute (Persona 1)
│   └── cart/                CartPanel (Persona 3)
└── pages/                   una carpeta por pantalla, cada una con su .jsx y su .css
    ├── Landing/   /                 Persona 1
    ├── Login/     /login            Persona 1
    ├── Home/      /libros           Persona 2
    ├── BookDetail/ /libros/:bookId  Persona 2
    ├── Checkout/  /checkout  🔒     Persona 3
    ├── Profile/   /perfil    🔒     Persona 3
    └── NotFound/  *                 Persona 1
```

Cada archivo dice arriba quién es su dueño y qué falta (`TODO`). Los cuadros con borde discontinuo (`.todo`) marcan lo pendiente: se borran al terminar cada pantalla.

## Reparto (rellenar con nombres)

| | Pantallas | Además |
|---|---|---|
| **Persona 1 · Acceso** — _nombre_ | Landing, Login, 404 | AuthProvider (login/logout), PrivateRoute, Header y Footer |
| **Persona 2 · Catálogo** — _nombre_ | Principal, Ficha de libro | Buscador por título, ~500 libros con IA, tarjeta de libro |
| **Persona 3 · Compra** — _nombre_ | Checkout, Perfil | CartProvider, CartPanel, pago simulado |
| **Todos** | | Estilos con IA, custom hook original, vídeo-memoria |

## Contratos (no cambiarlos sin avisar al grupo)

**Libro** (`src/data/books.js`): `{ id, title, author, isbn, category, price, cover, synopsis, pages, year, rating }`

**Carrito** — `const { items, addToCart, removeFromCart, clearCart, totalItems, totalPrice } = useContext(CartContext)`
- `items`: `[{ book, quantity }]`
- `addToCart(book)` · `removeFromCart(bookId)` · `clearCart()`

**Usuario** — `const { user, login, logout } = useContext(AuthContext)`
- `user`: `null` sin sesión, o el usuario de `users.js` sin la contraseña
- `login(email, password)` devuelve `true` o `false` · `logout()`

Mientras una función no esté hecha, ya existe con ese nombre y no hace nada, así que se puede llamar desde cualquier pantalla sin que se rompa.

## Cómo trabajar sin pisarnos

1. Cada uno en **su rama**: `persona1-acceso`, `persona2-catalogo`, `persona3-compra`.
2. Tocar **solo tus archivos**. Los marcados con ⚠️ (App.jsx, main.jsx, index.css, contextos, data) se cambian solo si el grupo lo acuerda.
3. Para unir tu trabajo: **pull request** a `main`. Otra persona le echa un vistazo antes de aceptarlo.
4. Antes de empezar cada día: traer lo último de `main` (*Fetch/Pull* en GitHub Desktop) y mezclarlo en tu rama.

## Requisitos de la rúbrica (checklist)

- [ ] Mínimo 10 componentes funcionales propios (el esqueleto ya trae 12)
- [ ] `useState`, `useEffect` y `useContext` usados
- [ ] Un custom hook **original** usado en algún componente (en `src/hooks/`)
- [ ] React Router con al menos 4 rutas (hay 7) y rutas protegidas funcionando
- [ ] Las 6 vistas funcionando + carrito visible en principal y ficha
- [ ] IA para estilos y datos de prueba, con prompts guardados para el vídeo
- [ ] Desplegado en Vercel (`vercel.json` ya incluido para que las rutas funcionen al recargar)
- [ ] Vídeo-memoria ≤ 20 min, hablan todos
- [ ] `.7z` con: vídeo (o enlace público en el .txt), `.txt` con la URL de Vercel y el proyecto **sin node_modules**
