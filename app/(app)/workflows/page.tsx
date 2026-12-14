'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { WORKFLOW_STATUS_LABELS, formatDate } from '@/lib/format'
import { useWorkflows } from '@/lib/store'

export default function WorkflowsPage() {
  const { workflows } = useWorkflows()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Workflows</h1>
          <p className="text-sm text-muted-foreground">Create and manage your automation workflows.</p>
        </div>
        <Link
          href="/workflows/new"
          className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/80"
        >
          Create workflow
        </Link>
      </div>

      {workflows.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            No workflows yet. Create your first workflow to automate a process.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {workflows.map((workflow) => (
            <Card key={workflow.id}>
              <CardHeader className="flex-row items-start justify-between gap-4">
                <div className="flex min-w-0 flex-col gap-1">
                  <CardTitle>{workflow.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{workflow.description}</p>
                </div>
                <Badge variant="outline">{WORKFLOW_STATUS_LABELS[workflow.status]}</Badge>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>{workflow.executions} executions</span>
                <span>{workflow.steps.length} steps</span>
                <span>Updated {formatDate(workflow.updatedAt)}</span>
                <Link
                  href={`/workflows/${workflow.id}`}
                  className="ml-auto text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Open
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
