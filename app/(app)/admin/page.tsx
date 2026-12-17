'use client'

import { useEffect } from 'react'
import { Activity, Building2, CheckCircle2, FileText, GitBranch, ListChecks, Mail, UsersRound } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { useIsAdmin } from '@/components/shared/use-is-admin'
import { redirect } from 'next/navigation'
import { useAdminStats, useAdminRecent } from '@/lib/admin-store'
import { ROLE_LABELS } from '@/lib/format'
import { cn } from '@/lib/utils'

function StatTile({ label, value, sub, icon: Icon, tone }: { label: string; value: string | number; sub?: string; icon: typeof Activity; tone: string }) {
  return (
    <Card elevated className="dash-card-hover dash-enter relative overflow-hidden">
      <div aria-hidden className={cn('absolute inset-x-0 top-0 h-0.5 bg-linear-to-r', tone)} />
      <CardContent className="flex items-center gap-3 py-4">
        <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-xl', tone.replace('from-', 'bg-').split(' ')[0].replace('/70', '/10'))}>
          <Icon aria-hidden className="size-4.5" />
        </span>
        <div className="flex min-w-0 flex-col">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="text-xl font-semibold tabular-nums leading-tight">{value}</p>
          {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminOverviewPage() {
  const isAdmin = useIsAdmin()
  const { stats, isLoading, error } = useAdminStats()
  const { recent } = useAdminRecent()

  // Non-admins land on the dashboard — the tab is never shown to them and the
  // API behind this page 403s anyway.
  useEffect(() => {
    if (!isAdmin) redirect('/dashboard')
  }, [isAdmin])

  if (error) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <PageHeader eyebrow="Admin" title="Admin overview" description="System-wide workspace statistics." />
        <Card elevated className="mt-6">
          <CardContent className="py-10 text-center text-sm text-destructive">
            You don&apos;t have admin access to this area.
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Admin"
        title="Admin overview"
        description="Cross-workspace metrics and recent system activity."
      />

      {/* Metric tiles */}
      <div className="dash-stagger grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Workspaces" value={stats?.workspaces ?? '—'} icon={Building2} tone="from-brand/70 to-chart-3/70" />
        <StatTile label="Members" value={stats?.members.total ?? '—'} sub={stats ? `${stats.members.invited} invited` : undefined} icon={UsersRound} tone="from-info/70 to-chart-2/70" />
        <StatTile label="Workflows" value={stats?.workflows.total ?? '—'} sub={stats ? `${stats.workflows.active} active` : undefined} icon={GitBranch} tone="from-success/70 to-chart-4/70" />
        <StatTile label="Executions" value={stats?.executions.total ?? '—'} sub={stats ? `${stats.executions.rate}% completed` : undefined} icon={Activity} tone="from-warning/70 to-chart-5/70" />
      </div>
      <div className="dash-stagger grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatTile label="Open tasks" value={stats?.tasks.open ?? '—'} sub={stats ? `of ${stats.tasks.total} total` : undefined} icon={ListChecks} tone="from-brand/70 to-chart-3/70" />
        <StatTile label="Submissions" value={stats?.submissions.total ?? '—'} sub={stats ? `${stats.submissions.awaitingReview} awaiting review` : undefined} icon={Mail} tone="from-info/70 to-chart-2/70" />
        <StatTile label="Customers" value={stats?.customers ?? '—'} icon={UsersRound} tone="from-success/70 to-chart-4/70" />
        <StatTile label="Forms" value={stats?.forms ?? '—'} icon={FileText} tone="from-warning/70 to-chart-5/70" />
      </div>

      {/* Role distribution + recent activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card elevated className="dash-enter">
          <CardHeader>
            <CardTitle>Members by role</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {stats
              ? Object.entries(stats.members.byRole).map(([role, count]) => (
                <div key={role} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 text-sm text-muted-foreground">{ROLE_LABELS[role as keyof typeof ROLE_LABELS] ?? role}</span>
                  <div className="dash-progress flex-1">
                    <span className="bg-linear-to-r from-brand to-chart-3" style={{ width: `${Math.round((count / stats.members.total) * 100)}%` }} />
                  </div>
                  <span className="w-8 shrink-0 text-right text-sm font-semibold tabular-nums">{count}</span>
                </div>
              ))
              : <p className="text-sm text-muted-foreground">Loading…</p>}
          </CardContent>
        </Card>

        <Card elevated className="dash-enter">
          <CardHeader>
            <CardTitle>Latest records</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-1.5 text-sm">
            {recent?.workflows.slice(0, 2).map((w) => (
              <Link key={w.id} href={`/workflows/${w.id}`} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
                <GitBranch aria-hidden className="size-4 shrink-0 text-brand" />
                <span className="truncate font-medium">Workflow: {w.name}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{w.status}</span>
              </Link>
            ))}
            {recent?.submissions.slice(0, 2).map((s) => (
              <div key={s.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
                <Mail aria-hidden className="size-4 shrink-0 text-info" />
                <span className="truncate font-medium">Submission: {s.submitterName}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{s.status}</span>
              </div>
            ))}
            {recent?.customers.slice(0, 2).map((c) => (
              <div key={c.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
                <UsersRound aria-hidden className="size-4 shrink-0 text-success" />
                <span className="truncate font-medium">Customer: {c.name} · {c.company}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{c.status}</span>
              </div>
            ))}
            {recent?.tasks.slice(0, 2).map((t) => (
              <div key={t.id} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
                <ListChecks aria-hidden className="size-4 shrink-0 text-warning" />
                <span className="truncate font-medium">Task: {t.title}</span>
                <span className="ml-auto shrink-0 text-xs text-muted-foreground">{t.status}</span>
              </div>
            ))}
            {recent && <CheckCircle2 className="hidden" aria-hidden />}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
