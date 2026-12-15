# Relatos de Papel · Actividad 1 (Desarrollo Web Full Stack)

SPA en React 19 + React Router 7, creada con Vite. Front-end de la librería online del proyecto transversal.
Entrega: **18 de diciembre de 2026** (Moodle, un único `.7z`).

**App publicada:** https://relatos-de-papel16.vercel.app/ (se actualiza sola con cada push a `main`)

> Este esqueleto se generó con ayuda de IA (Claude). Hay que mencionarlo en la vídeo-memoria, en el apartado de uso de IA.

## Arrancar en local

```bash
npm install      # descarga las librerías en node_modules (solo la primera vez o si cambia package.json)
npm run dev      # abre la app en http://localhost:5173
```

Usuario de prueba: `ana@relatos.es` / `1234` (en `src/data/users.js`).

## Estructura

```
scripts/
└── generar-libros.mjs       genera los 500 libros (node scripts/generar-libros.mjs)
src/
├── main.jsx                 ⚠️ compartido: monta router + contextos
├── App.jsx                  ⚠️ compartido: mapa de rutas
├── index.css                ⚠️ compartido: paleta y estilos globales
├── context (Todos, carrito y usuario)/         los "cajones" compartidos
│   ├── AuthContext.js  + AuthProvider.jsx    (usuario)  → Persona 1
│   └── CartContext.js  + CartProvider.jsx    (carrito)  → IA (Claude)
├── data (Todos, datos de prueba)/
│   ├── books.js             500 libros GENERADOS con IA (scripts/generar-libros.mjs) → no editar a mano
│   └── users.js             usuarios y sus pedidos
├── hooks (Todos, custom hooks)/           custom hooks (al menos uno original)
├── utils (Todos, funciones comunes)/  formatPrice (precio en €) · generarPortada (portada SVG de cada libro)
├── components/
│   ├── layout (Persona 1)/  Layout, Header, Footer (Persona 1) · ShopLayout (compartido)
│   ├── routing (Persona 1)/ PrivateRoute (Persona 1)
│   └── cart (IA)/           CartPanel (IA)
└── pages/                   una carpeta por pantalla, cada una con su .jsx y su .css
                             (el nombre de la carpeta lleva entre paréntesis quién la toca)
    ├── Landing (IA)/       /                IA (Claude)
    ├── Login (Gabriel)/    /login           Gabriel
    ├── Home (Analy)/       /libros          Analy
    ├── BookDetail (Arnau)/ /libros/:bookId  Arnau
    ├── Checkout (Mario)/   /checkout  🔒    Mario
    ├── Profile (Alvaro)/   /perfil    🔒    Álvaro
    └── NotFound (IA)/      *                IA (Claude)
```

Cada carpeta lleva entre paréntesis quién la toca y cada archivo lo dice también en su primera línea y qué falta (`TODO`). Los cuadros con borde discontinuo (`.todo`) marcan lo pendiente: se borran al terminar cada pantalla.

## Reparto (5 personas + IA)

| Quién | Pantalla | Además (por decidir en grupo) |
|---|---|---|
| **Mario** | Checkout (`/checkout`) | Subir el repo y conectar Vercel ✓ |
| **Arnau** | Ficha de libro (`/libros/:bookId`) | |
| **Analy** | Página principal (`/libros`) | |
| **Gabriel** | Login (`/login`) | |
| **Álvaro** | Perfil (`/perfil`) | |
| **IA (Claude)** | Landing (`/`) y 404 | Carrito, 500 libros y portadas procedurales · declararlo en la vídeo-memoria |

Piezas compartidas sin dueño todavía: carrito (`CartProvider` + `CartPanel`), login (`AuthProvider` + `PrivateRoute`),
cabecera y pie, ~500 libros con IA, custom hook original. **Todos:** estilos con IA y vídeo-memoria.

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

## Uso de IA: catálogo y portadas

- **500 libros** (`books.js`) generados por `scripts/generar-libros.mjs` (escrito con Claude). Usa una semilla fija, así que siempre salen los mismos: 103 autores con 2–12 libros cada uno, 12 categorías, títulos y sinopsis coherentes con su categoría, ISBN únicos y válidos. Los 10 libros originales (ids 1–10) se mantienen para no romper los pedidos de prueba.
- **Portadas procedurales** (`generarPortada.js`): cada portada es un SVG generado a partir del libro. El **autor** es la semilla del estilo de colección (dirección de las formas, forma favorita, posición del título); el **título** decide qué formas aparecen, cuántas y dónde; la **categoría** da la paleta de colores.
- **Estilos del Checkout** (`Checkout.css`), generados con Claude a partir de este prompt: *«Dale estilo a la pantalla de Checkout de una librería en React usando solo las variables CSS de index.css, para que funcione en modo claro y oscuro: formulario a la izquierda y resumen del pedido a la derecha, fijo al hacer scroll; en el móvil, una sola columna con el resumen arriba. En el resumen, miniatura de la portada, cantidad y subtotal de cada libro, y el total destacado. Botón de pagar a todo el ancho.»*
