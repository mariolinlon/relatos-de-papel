// Dueño: MARIO · Custom hook para formularios: guarda lo escrito y dice si está completo. ⚠️ Compartido.
import { useState } from 'react'

export const useFormulario = (inicial, validar) => {
  const [valores, setValores] = useState(inicial)

  const cambiar = (evento) => {
    setValores({ ...valores, [evento.target.name]: evento.target.value })
  }

  const completo = validar(valores)

  return { valores, cambiar, completo }
}
