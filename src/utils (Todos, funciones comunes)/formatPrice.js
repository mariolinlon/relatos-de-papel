// Dueño: TODOS, convierte un número en precio en euros: 18.9 → "18,90 €". ⚠️ Compartido.
export const formatPrice = (n) =>
  n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })
