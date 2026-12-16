'use client'

import { ArrowRight, Crown } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useWorkflows, useWorkspaces } from '@/lib/store'

const WORKFLOW_LIMIT = 20

export function PlanCard() {
  const { workspace } = useWorkspaces()
  const { workflows } = useWorkflows()
  const used = Math.min(workflows.length, WORKFLOW_LIMIT)
  const usagePercent = Math.round((used / WORKFLOW_LIMIT) * 100)

  if (!workspace) return null

  return (
    <Card elevated className="dash-enter dash-card-hover overflow-hidden">
      <div
        aria-hidden
        className="h-1 w-full bg-linear-to-r from-brand via-chart-3 to-chart-4"
      />
      <CardHeader>
<div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <CardTitle>Your plan</CardTitle>
          <CardDescription>
            {workspace.plan} plan · {workspace.timezone}
          </CardDescription>
        </div>
        <span className="dash-chip shrink-0 bg-warning/15 text-warning-foreground">{workspace.plan}</span>
      </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-warning/15 text-warning-foreground">
            <Crown className="size-5" aria-hidden />
          </span>
          <div className="flex min-w-0 flex-col">
            <p className="text-sm font-semibold">{workspace.plan}</p>
            <p className="truncate text-xs text-muted-foreground">{workspace.name}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div
            className="dash-progress"
            role="progressbar"
            aria-label="Workflows used"
            aria-valuemin={0}
            aria-valuemax={WORKFLOW_LIMIT}
            aria-valuenow={used}
          >
            <span
              className="bg-linear-to-r from-brand to-chart-3"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {used} / {WORKFLOW_LIMIT} workflows
            </span>
            <span className="font-mono tabular-nums">{usagePercent}%</span>
          </div>
        </div>

        <Link
          href="/billing"
          className="inline-flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          Manage billing
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardContent>
    </Card>
  )
}
