'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Clock, GitBranch, ListChecks, Play, PauseCircle, Archive, Timer, TrendingUp, UserRound } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/page-header'
import { WORKFLOW_STATUS_LABELS, formatDate, formatHours } from '@/lib/format'
import { useWorkflows, useMembers } from '@/lib/store'
import type { WorkflowStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const STATUS_CHIP: Record<WorkflowStatus, string> = {
  active: 'bg-success/15 text-success-foreground',
  draft: 'bg-muted text-muted-foreground',
  paused: 'bg-warning/25 text-warning-foreground',
  archived: 'bg-muted text-muted-foreground',
}

const STATUS_ICON: Record<WorkflowStatus, typeof Play> = {
  active: Play,
  draft: GitBranch,
  paused: PauseCircle,
  archived: Archive,
}

const STEP_META: Record<string, { icon: typeof Play; tone: string }> = {
  trigger: { icon: Play, tone: 'bg-brand/10 text-brand' },
  action: { icon: CheckCircle2, tone: 'bg-info/15 text-info-foreground' },
  approval: { icon: UserRound, tone: 'bg-warning/20 text-warning-foreground' },
  condition: { icon: GitBranch, tone: 'bg-chart-4/15 text-chart-4' },
}

const STATUS_ACTIONS: { status: WorkflowStatus; icon: typeof Play; hint: string }[] = [
  { status: 'draft', icon: GitBranch, hint: 'Still being built' },
  { status: 'active', icon: Play, hint: 'Running for your team' },
  { status: 'paused', icon: PauseCircle, hint: 'Temporarily stopped' },
  { status: 'archived', icon: Archive, hint: 'Read-only record' },
]

export default function WorkflowDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { workflows, setWorkflowStatus } = useWorkflows()
  const { members } = useMembers()
  const workflow = workflows.find((w) => w.id === id)

  if (!workflow) return null

  const owner = members.find((m) => m.id === workflow.ownerId)
  const inProgress = workflow.history.filter((h) => h.outcome === 'in_progress').length

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/workflows"
        className="inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft aria-hidden className="size-4" />
        All workflows
      </Link>

      <PageHeader eyebrow={WORKFLOW_STATUS_LABELS[workflow.status]} title={workflow.name} description={workflow.description}>
        <span className={cn('dash-chip', STATUS_CHIP[workflow.status])}>
          {(() => { const Icon = STATUS_ICON[workflow.status]; return <Icon aria-hidden className="size-3.5" /> })()}
          {WORKFLOW_STATUS_LABELS[workflow.status]}
        </span>
      </PageHeader>

      {/* Stat strip */}
      <div className="dash-stagger grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[
          { label: 'Executions', value: workflow.executions.toLocaleString(), icon: TrendingUp, tone: 'bg-brand/10 text-brand' },
          { label: 'Completion rate', value: `${workflow.completionRate}%`, icon: CheckCircle2, tone: 'bg-success/15 text-success-foreground' },
          { label: 'Avg completion', value: formatHours(workflow.avgCompletionHours), icon: Timer, tone: 'bg-info/15 text-info-foreground' },
          { label: 'Running now', value: inProgress, icon: Clock, tone: 'bg-warning/20 text-warning-foreground' },
        ].map((stat) => (
          <Card key={stat.label} elevated className="dash-card-hover dash-enter relative overflow-hidden">
            <div aria-hidden className={cn('absolute inset-x-0 top-0 h-0.5 bg-linear-to-r', stat.tone.includes('success') ? 'from-success/70 to-chart-4/70' : stat.tone.includes('warning') ? 'from-warning/70 to-chart-5/70' : stat.tone.includes('info') ? 'from-info/70 to-chart-2/70' : 'from-brand/70 to-chart-3/70')} />
            <CardContent className="flex items-center gap-3 py-4">
              <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-xl', stat.tone)}>
                <stat.icon aria-hidden className="size-4.5" />
              </span>
              <div className="flex min-w-0 flex-col">
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-semibold tabular-nums leading-tight">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="flex min-w-0 flex-col gap-6">
          {/* Steps as a connected timeline */}
          <Card elevated className="dash-enter overflow-hidden">
            <CardHeader className="flex-row items-center justify-between gap-3">
              <CardTitle className="flex items-center gap-2">
                <ListChecks aria-hidden className="size-4.5 text-brand" />
                Flow steps
              </CardTitle>
              <span className="dash-chip bg-muted text-muted-foreground">{workflow.steps.length} steps</span>
            </CardHeader>
            <CardContent>
              {workflow.steps.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No steps defined.</p>
              ) : (
                <ol className="relative flex flex-col">
                  {workflow.steps.map((step, index) => {
                    const approver = step.assigneeId ? members.find((m) => m.id === step.assigneeId) : null
                    const meta = STEP_META[step.type] ?? STEP_META.action
                    const Icon = meta.icon
                    const last = index === workflow.steps.length - 1
                    return (
                      <li key={step.id} className="group relative flex gap-4 pb-1 last:pb-0">
                        <div className="flex shrink-0 flex-col items-center">
                          <span
                            className={cn(
                              'relative z-10 flex size-10 items-center justify-center rounded-xl ring-4 ring-card transition-transform group-hover:scale-105',
                              meta.tone,
                            )}
                          >
                            <Icon aria-hidden className="size-4.5" />
                          </span>
                          {!last && <span aria-hidden className="w-px flex-1 bg-linear-to-b from-border to-border/40" />}
                        </div>
                        <div className={cn('flex min-w-0 flex-1 flex-col gap-1 pb-5', last && 'pb-1')}>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium">{step.title}</span>
                            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                              {step.type}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                          {approver && (
                            <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                              <UserRound aria-hidden className="size-3" />
                              {approver.name}
                            </p>
                          )}
                        </div>
                        <span aria-hidden className="mt-2 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground/50">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </li>
                    )
                  })}
                </ol>
              )}
            </CardContent>
          </Card>

          {/* Execution history */}
          <Card elevated className="dash-enter overflow-hidden">
            <CardHeader className="flex-row items-center justify-between gap-3">
              <CardTitle className="flex items-center gap-2">
                <Clock aria-hidden className="size-4.5 text-brand" />
                Execution history
              </CardTitle>
              <span className="dash-chip bg-muted text-muted-foreground">{workflow.history.length} runs</span>
            </CardHeader>
            <CardContent>
              {workflow.history.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No executions yet.</p>
              ) : (
                <ul className="dash-stagger flex flex-col gap-2">
                  {workflow.history.map((execution) => {
                    const done = execution.outcome === 'completed'
                    const running = execution.outcome === 'in_progress'
                    return (
                      <li
                        key={execution.id}
                        className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/50 px-3 py-2.5 transition-colors hover:bg-muted/50"
                      >
                        <span
                          aria-hidden
                          className={cn(
                            'size-2 shrink-0 rounded-full',
                            done ? 'bg-success' : running ? 'bg-warning dash-pulse' : 'bg-destructive',
                          )}
                        />
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="truncate text-sm font-medium">{execution.subject}</span>
                          <span className="text-xs text-muted-foreground">Started {formatDate(execution.startedAt)}</span>
                        </div>
                        {execution.durationHours && (
                          <span className="dash-chip shrink-0 bg-muted text-muted-foreground tabular-nums">
                            {formatHours(execution.durationHours)}
                          </span>
                        )}
                        <span
                          className={cn(
                            'dash-chip shrink-0',
                            done ? 'bg-success/15 text-success-foreground' : running ? 'bg-warning/20 text-warning-foreground' : 'bg-destructive/15 text-destructive',
                          )}
                        >
                          {execution.outcome.replace('_', ' ')}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Side rail */}
        <aside aria-label="Workflow controls" className="flex flex-col gap-4">
          <Card elevated className="dash-enter">
            <CardHeader>
              <CardTitle>Status</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {STATUS_ACTIONS.map((action) => {
                const active = workflow.status === action.status
                const Icon = action.icon
                return (
                  <button
                    key={action.status}
                    onClick={() => setWorkflowStatus(workflow.id, action.status)}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left outline-none transition-all focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px',
                      active
                        ? 'border-transparent bg-linear-to-r from-brand to-chart-3 text-brand-foreground shadow-md shadow-brand/20'
                        : 'border-border bg-card hover:border-brand/40 hover:bg-muted',
                    )}
                  >
                    <Icon aria-hidden className={cn('size-4 shrink-0', active ? 'text-brand-foreground' : 'text-muted-foreground')} />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-medium">{WORKFLOW_STATUS_LABELS[action.status]}</span>
                      <span className={cn('truncate text-xs', active ? 'text-brand-foreground/70' : 'text-muted-foreground')}>
                        {action.hint}
                      </span>
                    </span>
                  </button>
                )
              })}
            </CardContent>
          </Card>

          <Card elevated className="dash-enter relative overflow-hidden">
            <div aria-hidden className="dash-glow absolute -right-6 -top-6 size-24 bg-brand/25" />
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="dash-avatar size-9 bg-brand/10 text-brand">
                  {owner ? owner.name.split(' ').map((p) => p[0]).slice(0, 2).join('') : '?'}
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{owner?.name ?? workflow.ownerId}</span>
                  <span className="text-xs text-muted-foreground">Owner</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
                <span>Last updated</span>
                <span className="font-medium text-foreground">{formatDate(workflow.updatedAt)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Description</span>
                <span className="sr-only">{workflow.description}</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{workflow.description}</p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}
