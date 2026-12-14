'use client'

import { CircleCheck, FileText, Play, Workflow, type LucideIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useSubmissions, useTasks, useWorkflows } from '@/lib/store'
import { cn } from '@/lib/utils'

type Tone = 'brand' | 'success' | 'warning' | 'info'

const TONE_CLASSES: Record<Tone, string> = {
  brand: 'bg-brand text-brand-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
  info: 'bg-info text-info-foreground',
}

type StatCardProps = {
  label: string
  value: number
  hint: string
  icon: LucideIcon
  tone: Tone
}

function StatCard({ label, value, hint, icon: Icon, tone }: StatCardProps) {
  return (
    <Card size="sm">
      <CardContent className="flex items-center gap-4">
        <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-full', TONE_CLASSES[tone])}>
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col">
          <p className="text-sm leading-snug text-muted-foreground text-balance">{label}</p>
          <span className="text-2xl font-semibold tabular-nums tracking-tight">{value}</span>
          <span className="text-xs text-muted-foreground text-pretty">{hint}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export function StatCards() {
  const { workflows } = useWorkflows()
  const { tasks } = useTasks()
  const { submissions } = useSubmissions()

  const activeWorkflows = workflows.filter((workflow) => workflow.status === 'active').length
  const pendingTasks = tasks.filter((task) => task.status !== 'done').length
  const overdueTasks = tasks.filter((task) => task.status !== 'done' && task.dueDate < '2026-12-11').length
  const newSubmissions = submissions.filter((submission) => submission.status === 'new').length

  return (
    <section aria-label="Key metrics" className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <StatCard label="Total workflows" value={workflows.length} hint={`${activeWorkflows} active`} icon={Workflow} tone="brand" />
      <StatCard label="Active workflows" value={activeWorkflows} hint="Running for your team" icon={Play} tone="success" />
      <StatCard label="Pending tasks" value={pendingTasks} hint={`${overdueTasks} overdue`} icon={CircleCheck} tone="warning" />
      <StatCard label="Form submissions" value={submissions.length} hint={`${newSubmissions} new`} icon={FileText} tone="info" />
    </section>
  )
}
