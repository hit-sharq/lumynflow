'use client'

import { useEffect } from 'react'
import { Building2, UsersRound, Workflow } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { useAdminStats } from '@/lib/admin-store'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { redirect } from 'next/navigation'
import { useWorkspaces } from '@/lib/store'
import { getInitials } from '@/lib/format'
import { cn } from '@/lib/utils'

const PLAN_CHIP: Record<string, string> = {
  Starter: 'bg-muted text-muted-foreground',
  Growth: 'bg-info/15 text-info-foreground',
  Scale: 'bg-brand/10 text-brand',
}

export default function AdminWorkspacesPage() {
  const isAdmin = useIsAdmin()
  const { stats, error, isLoading } = useAdminStats()
  const { workspaces } = useWorkspaces()

  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Admin"
        title="Workspaces"
        description="Every tenant in the system, with plan and usage overview."
      />

      {error ? (
        <Card elevated>
          <CardContent className="py-10 text-center text-sm text-destructive">You don&apos;t have admin access.</CardContent>
        </Card>
      ) : (
        <div className="dash-stagger grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {workspaces.map((ws) => (
            <Card key={ws.id} elevated className="dash-card-hover dash-enter relative overflow-hidden">
              <div aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-brand/70 to-chart-3/70" />
              <CardHeader className="flex-row items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="dash-avatar size-10 shrink-0 bg-brand/10 text-base text-brand">
                    {getInitials(ws.name)}
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <CardTitle className="truncate">{ws.name}</CardTitle>
                    <p className="truncate text-xs text-muted-foreground">{ws.slug}</p>
                  </div>
                </div>
                <span className={cn('dash-chip shrink-0', PLAN_CHIP[ws.plan] ?? PLAN_CHIP.Starter)}>{ws.plan}</span>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Building2 aria-hidden className="size-3.5" />
                  {ws.timezone}
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-1.5">
                    <Workflow aria-hidden className="size-3.5" />
                    {stats ? `${stats.workflows.total} workflows` : '—'}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <UsersRound aria-hidden className="size-3.5" />
                    {stats ? `${stats.members.total} members` : '—'}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
          {!isLoading && workspaces.length === 0 && (
            <Card><CardContent className="py-8 text-center text-sm text-muted-foreground">No workspaces.</CardContent></Card>
          )}
        </div>
      )}
    </div>
  )
}
