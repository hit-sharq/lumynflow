'use client'

import { useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { WORKFLOW_STATUS_LABELS, formatDate, formatHours } from '@/lib/format'
import { useWorkflows, useMembers } from '@/lib/store'
import type { WorkflowStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const STATUS_CLASSES: Record<WorkflowStatus, string> = {
  active: 'bg-success/15 text-success-foreground',
  draft: 'bg-muted text-muted-foreground',
  paused: 'bg-warning/25 text-warning-foreground',
  archived: 'bg-muted text-muted-foreground',
}

export default function WorkflowDetailPage() {
  const params = useParams()
  const id = params.id as string
  const { workflows, setWorkflowStatus } = useWorkflows()
  const { members } = useMembers()
  const workflow = workflows.find((w) => w.id === id)

  if (!workflow) return null

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{workflow.name}</h1>
          <p className="text-sm text-muted-foreground sm:text-base">{workflow.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="capitalize">
            {WORKFLOW_STATUS_LABELS[workflow.status]}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Steps</CardTitle>
            </CardHeader>
            <CardContent>
              {workflow.steps.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No steps defined.</p>
              ) : (
                <ol className="flex flex-col gap-3">
                  {workflow.steps.map((step, index) => {
                    const approver = step.assigneeId ? members.find((m) => m.id === step.assigneeId) : null
                    return (
                      <li key={step.id} className="flex gap-4">
                        <div className="flex shrink-0 flex-col items-center">
                          <span className="flex size-8 items-center justify-center rounded-full bg-accent text-accent-foreground font-medium">
                            {index + 1}
                          </span>
                          {index < workflow.steps.length - 1 && <span className="h-8 w-px bg-border" />}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{step.title}</span>
                            <Badge variant="secondary">{step.type}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                          {approver && (
                            <p className="text-xs text-muted-foreground">Approver: {approver.name}</p>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Execution history</CardTitle>
            </CardHeader>
            <CardContent>
              {workflow.history.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No executions yet.</p>
              ) : (
                <ul className="flex flex-col divide-y divide-border">
                  {workflow.history.map((execution) => (
                    <li key={execution.id} className="flex items-center justify-between py-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="truncate text-sm font-medium">{execution.subject}</span>
                        <span className="text-xs text-muted-foreground">Started {formatDate(execution.startedAt)}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {execution.durationHours && <span className="text-xs text-muted-foreground">{formatHours(execution.durationHours)}</span>}
                        <Badge variant={execution.outcome === 'completed' ? 'default' : execution.outcome === 'in_progress' ? 'secondary' : 'destructive'}>
                          {execution.outcome.replace('_', ' ')}
                        </Badge>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Stats</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-muted-foreground">Executions</p>
                  <p className="text-2xl font-semibold">{workflow.executions}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Completion rate</p>
                  <p className="text-2xl font-semibold">{workflow.completionRate}%</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-muted-foreground">Avg completion</p>
                  <p className="text-2xl font-semibold">{formatHours(workflow.avgCompletionHours)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Steps</p>
                  <p className="text-2xl font-semibold">{workflow.steps.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change status</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {(['draft', 'active', 'paused', 'archived'] as WorkflowStatus[]).map((status) => (
                <button
                  key={status}
                  onClick={() => setWorkflowStatus(workflow.id, status)}
                  className={cn(
                    'w-full rounded-lg border px-3 py-2 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    workflow.status === status
                      ? 'border-transparent bg-brand text-brand-foreground'
                      : 'border-border bg-card hover:bg-muted',
                  )}
                >
                  {WORKFLOW_STATUS_LABELS[status]}
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Meta</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
              <p>Updated {formatDate(workflow.updatedAt)}</p>
              <p>Owner: {members.find((m) => m.id === workflow.ownerId)?.name ?? workflow.ownerId}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
