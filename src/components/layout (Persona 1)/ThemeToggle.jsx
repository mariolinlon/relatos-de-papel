// Dueño: TODOS · Botón de la cabecera para cambiar entre modo claro y oscuro
import { useEffect, useState } from 'react'

const temaInicial = () => {
  const guardado = localStorage.getItem('theme')
  if (guardado) return guardado
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const ThemeToggle = () => {
  const [theme, setTheme] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const esOscuro = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(esOscuro ? 'light' : 'dark')}
    >
      {esOscuro ? '☀ Modo claro' : '☾ Modo oscuro'}
    </button>
  )
}

export default ThemeToggle
