// Dueño: TODOS, usuarios y pedidos de prueba para el login y el perfil (no hay registro). ⚠️ Compartido.
// Lo usan el login (AuthProvider) y el perfil (últimos 5 pedidos).
export const users = [
  {
    id: 1,
    name: 'Ana Martín',
    email: 'ana@relatos.es',
    password: '1234',
    address: 'Calle Ancha 12, 2.º B',
    city: 'León',
    zip: '24003',
    orders: [
      { id: 1043, date: '2026-11-20', bookIds: [1, 3], total: 39.9 },
      { id: 1038, date: '2026-11-02', bookIds: [7], total: 12.95 },
      { id: 1021, date: '2026-10-15', bookIds: [5, 6], total: 37.4 },
      { id: 1007, date: '2026-09-28', bookIds: [10], total: 29.9 },
      { id: 998, date: '2026-09-03', bookIds: [2, 4], total: 31.25 },
    ],
  },
]
