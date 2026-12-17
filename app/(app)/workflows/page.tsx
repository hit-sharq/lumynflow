'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { PageContainer } from '@/components/shared/page-container'
import { PageHeader } from '@/components/shared/page-header'
import { Badge } from '@/components/ui/badge'
import { WORKFLOW_STATUS_LABELS, formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useWorkflows } from '@/lib/store'

export default function WorkflowsPage() {
  const { workflows } = useWorkflows()

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Automations"
        title="Workflows"
        description="Create and manage your automation workflows."
      >
        <Link href="/workflows/new" className={buttonVariants({})}>
          Create workflow
        </Link>
      </PageHeader>

      {workflows.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            No workflows yet. Create your first workflow to automate a process.
          </CardContent>
        </Card>
      ) : (
        <div className="dash-stagger grid gap-4">
          {workflows.map((workflow, index) => (
            <Card
              key={workflow.id}
              elevated
              className="dash-card-hover dash-enter relative overflow-hidden"
              data-delay={(index % 9) + 1}
            >
              <div
                aria-hidden
                className={cn(
                  'absolute inset-y-0 left-0 w-1 bg-linear-to-b',
                  workflow.status === 'active'
                    ? 'from-success/70 to-chart-4/70'
                    : workflow.status === 'paused'
                      ? 'from-warning/70 to-chart-5/70'
                      : 'from-muted-foreground/40 to-muted-foreground/10',
                )}
              />
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle className="truncate">{workflow.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{workflow.description}</p>
                </div>
                <span
                  className={cn(
                    'dash-chip shrink-0',
                    workflow.status === 'active'
                      ? 'bg-success/15 text-success-foreground'
                      : workflow.status === 'paused'
                        ? 'bg-warning/20 text-warning-foreground'
                        : 'bg-muted text-muted-foreground',
                  )}
                >
                  {WORKFLOW_STATUS_LABELS[workflow.status]}
                </span>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="font-semibold tabular-nums text-foreground">{workflow.executions}</span>
                <span>executions</span>
                <span className="font-semibold tabular-nums text-foreground">{workflow.completionRate}%</span>
                <span>complete</span>
                <span className="font-semibold tabular-nums text-foreground">{workflow.steps.length}</span>
                <span>steps</span>
                <span className="ml-auto">Updated {formatDate(workflow.updatedAt)}</span>
                <Link
                  href={`/workflows/${workflow.id}`}
                  className="text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Open
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PageContainer>
  )
}
