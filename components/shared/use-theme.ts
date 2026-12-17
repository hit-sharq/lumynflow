'use client'

import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'lumyn-theme'

function resolveTheme(stored: Theme | null): 'light' | 'dark' {
  if (stored === 'light' || stored === 'dark') return stored
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('system')
  const [resolved, setResolved] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const stored = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? null
    setThemeState(stored ?? 'system')
    setResolved(resolveTheme(stored))

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      const current = (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? null
      if (!current) setResolved(resolveTheme(null))
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const apply = useCallback((next: 'light' | 'dark') => {
    document.documentElement.classList.toggle('dark', next === 'dark')
    setResolved(next)
  }, [])

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next)
      if (next === 'system') {
        localStorage.removeItem(STORAGE_KEY)
        apply(resolveTheme(null))
      } else {
        localStorage.setItem(STORAGE_KEY, next)
        apply(next)
      }
    },
    [apply],
  )

  return { theme, resolved, setTheme }
}
