'use client'

import { CURRENT_USER_ID } from '@/lib/constants'
import { useMembers } from '@/lib/store'

export function DashboardHeader() {
  const { members } = useMembers()
  const firstName = members.find((member) => member.id === CURRENT_USER_ID)?.name.split(' ')[0] ?? 'there'

  return (
    <header className="flex flex-col gap-1">
      <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Welcome back, {firstName}!</h1>
      <p className="text-sm text-muted-foreground sm:text-base">Here&apos;s what&apos;s happening with your workflows today.</p>
    </header>
  )
}
