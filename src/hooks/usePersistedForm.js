import { useEffect, useRef } from 'react'

// Salva os valores do formulário no localStorage enquanto o usuário digita,
// e restaura automaticamente ao voltar para a página.
export function usePersistedForm(key, watch, setValue) {
  const initialized = useRef(false)

  // Restaura do localStorage na primeira montagem
  useEffect(() => {
    if (initialized.current) return
    try {
      const saved = localStorage.getItem(`form_${key}`)
      if (saved) {
        const values = JSON.parse(saved)
        Object.entries(values).forEach(([field, value]) => {
          if (value !== null && value !== undefined) setValue(field, value)
        })
      }
    } catch {}
    initialized.current = true
  }, [])

  // Salva no localStorage a cada mudança
  useEffect(() => {
    const subscription = watch((values) => {
      try {
        localStorage.setItem(`form_${key}`, JSON.stringify(values))
      } catch {}
    })
    return () => subscription.unsubscribe()
  }, [key, watch])

  const clearSaved = () => {
    try { localStorage.removeItem(`form_${key}`) } catch {}
  }

  return { clearSaved }
}
