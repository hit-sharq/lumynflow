'use client'

import { useEffect, useState } from 'react'

/**
 * Reads the admin flag injected server-side by app/(app)/layout.tsx.
 * The flag comes from the ADMIN_USER_IDS env allowlist — the client never
 * decides admin-ness, it only displays what the server already verified.
 */
export function useIsAdmin(): boolean {
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    const read = () =>
      setIsAdmin(document.getElementById('lumyn-user-context')?.getAttribute('data-is-admin') === 'true')
    read()
    window.addEventListener('lumyn:current-user', read)
    return () => window.removeEventListener('lumyn:current-user', read)
  }, [])

  return isAdmin
}
