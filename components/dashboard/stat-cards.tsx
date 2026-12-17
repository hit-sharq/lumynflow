'use client'

import { ArrowUpRight, CircleCheck, FileText, Play, TrendingUp, Workflow, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { useCurrentUser } from '@/components/shared/use-current-user'
import { CURRENT_USER_ID } from '@/lib/constants'
import { useSubmissions, useTasks, useWorkflows } from '@/lib/store'
import { useCountUp } from './use-count-up'
import { cn } from '@/lib/utils'
import { sparklineFromRecords } from '@/lib/format'

type Tone = 'brand' | 'success' | 'warning' | 'info'

const TONE_CLASSES: Record<Tone, string> = {
  brand: 'bg-brand/10 text-brand',
  success: 'bg-success/15 text-success-foreground',
  warning: 'bg-warning/20 text-warning-foreground',
  info: 'bg-info/15 text-info-foreground',
}



function Sparkline({ values, className }: { values: number[]; className?: string }) {
  if (values.length === 0) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max === min ? 1 : max - min

  return (
    <span className={cn('dash-spark', className)} aria-hidden>
      {values.map((value, index) => (
        <span
          key={index}
          style={{
            height: `${Math.max(18, Math.round(((value - min) / span) * 100))}%`,
            opacity: 0.35 + 0.65 * (index + 1) / values.length,
          }}
        />
      ))}
    </span>
  )
}

type StatCardProps = {
  label: string
  value: number
  hint: string
  icon: LucideIcon
  tone: Tone
  spark: number[]
  href: string
  delay?: 1 | 2 | 3 | 4 | 5
}

function StatCard({ label, value, hint, icon: Icon, tone, spark, href, delay }: StatCardProps) {
  const count = useCountUp(value)
  const trendUp = spark[spark.length - 1] >= spark[0]
  const delta = spark[spark.length - 1] - spark[0]

  return (
    <Card elevated className="dash-enter dash-card-hover group relative overflow-hidden" data-delay={delay}>
      <div
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 h-0.5 bg-linear-to-r',
          TONE_ACCENT[tone],
        )}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-current opacity-[0.05] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.1]"
      />
      <CardContent className="flex h-full flex-col gap-3 py-5">
        <div className="flex items-start justify-between gap-2">
          <span
            className={cn(
              'relative flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110',
              TONE_CLASSES[tone],
            )}
          >
            <span aria-hidden className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
            <Icon className="size-5" aria-hidden />
          </span>
          <span
            className={cn(
              'dash-chip tabular-nums',
              trendUp ? 'bg-success/15 text-success-foreground' : 'bg-muted text-muted-foreground',
            )}
          >
            <TrendingUp aria-hidden className={cn('size-3', !trendUp && 'rotate-180')} />
            {delta > 0 ? '+' : ''}
            {delta}
          </span>
          <Link
            href={href}
            aria-label={`View ${label.toLowerCase()}`}
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-muted-foreground opacity-100 transition-opacity focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring sm:absolute sm:right-3 sm:top-3 sm:opacity-0 sm:group-hover:opacity-100"
          >
            View
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-sm leading-snug font-medium text-muted-foreground">{label}</p>
          <div className="flex items-end justify-between gap-2">
            <span className="text-4xl font-semibold tabular-nums leading-none tracking-tight">{count}</span>
            <Sparkline values={spark} className="text-current text-muted-foreground/50" />
          </div>
          <p className="text-xs leading-snug text-muted-foreground">{hint}</p>
        </div>
      </CardContent>
    </Card>
  )
}

const TONE_ACCENT: Record<Tone, string> = {
  brand: 'from-brand/70 to-chart-3/70',
  success: 'from-success/70 to-chart-4/70',
  warning: 'from-warning/70 to-chart-5/70',
  info: 'from-info/70 to-chart-2/70',
}

export function StatCards() {
  const { workflows } = useWorkflows()
  const { tasks } = useTasks()
  const { submissions } = useSubmissions()

  const { userId } = useCurrentUser()
  const currentUserId = userId ?? CURRENT_USER_ID

  const activeWorkflows = workflows.filter((workflow) => workflow.status === 'active').length
  const pendingTasks = tasks.filter((task) => task.status !== 'done').length
  const overdueTasks = tasks.filter(
    (task) => task.status !== 'done' && new Date(task.dueDate).getTime() < Date.now(),
  ).length
  const newSubmissions = submissions.filter((submission) => submission.status === 'new').length
  const mine = tasks.filter(
    (task) => task.assigneeId === currentUserId && task.status !== 'done',
  ).length

  const workflowSpark = sparklineFromRecords(
    workflows.map((w) => ({ date: w.updatedAt })),
  )
  const activeSpark = sparklineFromRecords(
    workflows.filter((w) => w.status === 'active').map((w) => ({ date: w.updatedAt })),
  )
  const tasksSpark = sparklineFromRecords(
    tasks.map((t) => ({ date: t.dueDate })),
  )
  const submissionsSpark = sparklineFromRecords(
    submissions.map((s) => ({ date: s.submittedAt })),
  )

  return (
    <section
      aria-label="Key metrics"
      data-guide="stats"
      className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
    >
      <StatCard
        label="Total workflows"
        value={workflows.length}
        hint={`${activeWorkflows} active · ${mine} on you`}
        icon={Workflow}
        tone="brand"
        spark={workflowSpark}
        href="/workflows"
        delay={1}
      />
      <StatCard
        label="Active workflows"
        value={activeWorkflows}
        hint="Running for your team right now"
        icon={Play}
        tone="success"
        spark={activeSpark}
        href="/workflows"
        delay={2}
      />
      <StatCard
        label="Pending tasks"
        value={pendingTasks}
        hint={`${overdueTasks} overdue · ${pendingTasks - overdueTasks} due soon`}
        icon={CircleCheck}
        tone="warning"
        spark={tasksSpark}
        href="/tasks"
        delay={3}
      />
      <StatCard
        label="Form submissions"
        value={submissions.length}
        hint={`${newSubmissions} need review`}
        icon={FileText}
        tone="info"
        spark={submissionsSpark}
        href="/submissions"
        delay={4}
      />
    </section>
  )
}
