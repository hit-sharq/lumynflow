'use client'

import { useEffect } from 'react'

export function ThemeApplier() {
  useEffect(() => {
    try {
      const stored = localStorage.getItem('lumyn-theme')
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      const dark = stored === 'dark' || (stored === null && systemDark)
      document.documentElement.classList.toggle('dark', dark)
    } catch {}
  }, [])

  return null
}
