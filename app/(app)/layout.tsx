import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { isAdminUserId } from '@/lib/admin-ids'
import { AppShell } from '@/components/app-shell/app-shell'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')
  const isAdmin = isAdminUserId(userId)

  return (
    <AppShell>
      <span id="lumyn-user-context" data-user-id={userId} data-is-admin={isAdmin ? 'true' : 'false'} hidden />
      {children}
    </AppShell>
  )
}
