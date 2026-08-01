import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext({})

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    localStorage.setItem('theme', theme)

    if (theme === 'dark') {
      root.classList.add('dark-theme')
      root.classList.remove('light-theme')
      document.body.style.background = '#0a0a0a'
      document.body.style.color = '#f5f5f5'
    } else {
      root.classList.add('light-theme')
      root.classList.remove('dark-theme')
      document.body.style.background = '#fafafa'
      document.body.style.color = '#0a0a0a'
    }
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
