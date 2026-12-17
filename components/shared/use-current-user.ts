'use client'

import { useEffect, useState } from 'react'
import { useMembers } from '@/lib/store'

/**
 * Resolves the signed-in user's identity.
 *
 * When Clerk is active the real user id arrives from the session; this hook
 * reads it from the document (set server-side per request via the user menu /
 * layout data) or falls back to matching the Clerk session email against the
 * Member records.
 *
 * Until Clerk is wired end-to-end in dev, it falls back to the first member so
 * the UI remains functional — callers must handle `userId` being null.
 */
const CLERK_USER_EVENT = 'lumyn:current-user'

export function useCurrentUser(): { userId: string | null; member: { id: string; name: string; email: string } | null } {
  const { members } = useMembers()
  const [clerkUserId, setClerkUserId] = useState<string | null>(null)

  useEffect(() => {
    // Read the id injected by the server layout (see app/(app)/layout.tsx).
    const el = document.getElementById('lumyn-user-context')
    const id = el?.getAttribute('data-user-id') ?? null
    setClerkUserId(id && id !== 'dev-fallback' ? id : null)

    const handler = () => {
      const el = document.getElementById('lumyn-user-context')
      setClerkUserId(el?.getAttribute('data-user-id') ?? null)
    }
    window.addEventListener(CLERK_USER_EVENT, handler)
    return () => window.removeEventListener(CLERK_USER_EVENT, handler)
  }, [])

  if (clerkUserId) {
    const member = members.find((m) => m.id === clerkUserId) ?? null
    return { userId: clerkUserId, member }
  }

  // Dev fallback: no signed-in Clerk user — use the seeded "you" (m1).
  const fallback = members.find((m) => m.id === 'm1') ?? members[0] ?? null
  return { userId: fallback?.id ?? null, member: fallback }
}
