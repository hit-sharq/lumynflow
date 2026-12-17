'use client'

import { ArrowRight, ChevronRight, Workflow, Play, Pause, Archive } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, WORKFLOW_STATUS_LABELS } from '@/lib/format'
import { useWorkflows } from '@/lib/store'
import type { WorkflowStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const MAX_VISIBLE_WORKFLOWS = 4

const STATUS_CLASSES: Record<WorkflowStatus, string> = {
  active: 'bg-success/15 text-success-foreground',
  draft: 'bg-muted text-muted-foreground',
  paused: 'bg-warning/20 text-warning-foreground',
  archived: 'bg-muted text-muted-foreground',
}

const STATUS_ICON: Record<WorkflowStatus, typeof Play> = {
  active: Play,
  draft: Workflow,
  paused: Pause,
  archived: Archive,
}

export function RecentWorkflowsCard() {
  const { workflows } = useWorkflows()
  const recent = [...workflows]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, MAX_VISIBLE_WORKFLOWS)

  return (
    <Card elevated className="dash-enter dash-card-hover flex h-full flex-col" data-guide="workflows">
      <CardHeader className="flex-row items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle>Recent workflows</CardTitle>
          <CardDescription>Latest updates across your automations</CardDescription>
        </div>
        <Link
          href="/workflows"
          className="inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardHeader>

      <CardContent className="flex-1">
        {recent.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <Workflow className="size-8 text-muted-foreground" aria-hidden />
            <p className="text-sm font-medium">No workflows yet</p>
            <p className="text-sm text-muted-foreground">Create your first workflow to automate a process.</p>
          </div>
        ) : (
          <ul className="flex flex-col">
            {recent.map((workflow) => {
              const Icon = STATUS_ICON[workflow.status]
              return (
                <li key={workflow.id}>
                  <Link
                    href={`/workflows/${workflow.id}`}
                    className="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-lg',
                        workflow.status === 'active'
                          ? 'bg-success/10 text-success-foreground'
                          : 'bg-accent text-accent-foreground',
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="flex min-w-0 flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-medium group-hover:text-brand">
                          {workflow.name}
                        </span>
                        <span
                          className={cn(
                            'dash-chip',
                            STATUS_CLASSES[workflow.status],
                          )}
                        >
                          {WORKFLOW_STATUS_LABELS[workflow.status]}
                        </span>
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {workflow.executions} executions · {workflow.completionRate}% complete · Updated{' '}
                        {formatDate(workflow.updatedAt)}
                      </span>
                    </div>
                    <ChevronRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
