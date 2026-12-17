'use client'

import { ArrowRight, CircleCheck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { useCurrentUser } from '@/components/shared/use-current-user'
import { CURRENT_USER_ID } from '@/lib/constants'
import { formatDate, PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/lib/format'
import { useTasks } from '@/lib/store'
import type { Priority, TaskStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

const MAX_VISIBLE_TASKS = 5

const PRIORITY_CLASSES: Record<Priority, string> = {
  urgent: 'bg-destructive/10 text-destructive ring-1 ring-destructive/20',
  high: 'bg-destructive/10 text-destructive ring-1 ring-destructive/15',
  medium: 'bg-warning/15 text-warning-foreground ring-1 ring-warning/25',
  low: 'bg-success/15 text-success-foreground ring-1 ring-success/20',
}

const STATUS_CLASSES: Record<TaskStatus, string> = {
  todo: 'bg-muted text-muted-foreground ring-1 ring-border',
  in_progress: 'bg-info/10 text-info-foreground ring-1 ring-info/25',
  review: 'bg-warning/15 text-warning-foreground ring-1 ring-warning/30',
  done: 'bg-success/10 text-success-foreground ring-1 ring-success/25',
}

const STATUS_CUE: Record<TaskStatus, string> = {
  todo: 'border-muted-foreground/30',
  in_progress: 'border-info/60',
  review: 'border-warning/70',
  done: 'border-success/60',
}

function isOverdue(dueDate: string, status: TaskStatus) {
  return status !== 'done' && new Date(dueDate).getTime() < Date.now()
}

export function MyTasksCard() {
  const { tasks, moveTask } = useTasks()
  const { userId } = useCurrentUser()
  const currentUserId = userId ?? CURRENT_USER_ID
  const [filter, setFilter] = useState<'all' | 'active' | 'overdue'>('all')

  const mine = tasks
    .filter((task) => task.assigneeId === currentUserId && task.status !== 'done')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  const visible = mine.filter((task) => {
    if (filter === 'active') return !isOverdue(task.dueDate, task.status)
    if (filter === 'overdue') return isOverdue(task.dueDate, task.status)
    return true
  })

  const completedCount = tasks.filter(
    (task) => task.assigneeId === currentUserId && task.status === 'done',
  ).length
  const progress = mine.length === 0 ? 0 : Math.round((completedCount / (mine.length + completedCount)) * 100)

  return (
    <Card elevated className="dash-enter dash-card-hover flex h-full flex-col" data-guide="tasks">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle>My tasks</CardTitle>
          <CardDescription>
            {mine.length} open · {completedCount} done
          </CardDescription>
        </div>
        <Link
          href="/tasks"
          className="inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardHeader>

      <div className="flex-1">
        <div className="flex items-center gap-1.5 px-(--card-spacing) pb-2">
          {(['all', 'active', 'overdue'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={cn(
                'dash-chip transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                filter === value
                  ? 'bg-brand/10 text-brand'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {value === 'all' ? 'All' : value === 'active' ? 'Active' : 'Overdue'}
            </button>
          ))}
        </div>

        <CardContent className="flex flex-col gap-1 pt-0">
          {visible.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <CircleCheck className="size-8 text-success" aria-hidden />
              <p className="text-sm font-medium">You are all caught up</p>
              <p className="text-sm text-muted-foreground">
                {filter === 'overdue'
                  ? 'Nothing is overdue. Nice work.'
                  : 'New tasks assigned to you will appear here.'}
              </p>
            </div>
          ) : (
            <ul className="flex flex-col">
              {visible.map((task) => {
                const overdue = isOverdue(task.dueDate, task.status)
                return (
                  <li
                    key={task.id}
                    className="flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/60"
                  >
                    <Checkbox
                      className="mt-0.5 shrink-0"
                      aria-label={`Mark "${task.title}" as done`}
                      checked={false}
                      onCheckedChange={() => moveTask(task.id, 'done', TASK_STATUS_LABELS.done)}
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <Link
                        href="/tasks"
                        className="truncate text-sm leading-snug font-medium outline-none hover:text-brand focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {task.title}
                      </Link>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={cn(
                            'dash-chip border',
                            PRIORITY_CLASSES[task.priority],
                          )}
                        >
                          {PRIORITY_LABELS[task.priority]}
                        </span>
                        <span
                          className={cn('dash-chip border bg-background/40', STATUS_CLASSES[task.status])}
                          style={{ borderColor: STATUS_CUE[task.status] }}
                        >
                          {TASK_STATUS_LABELS[task.status]}
                        </span>
                        <time
                          dateTime={task.dueDate}
                          className={cn(
                            'tabular-nums',
                            overdue ? 'font-medium text-destructive' : 'text-muted-foreground',
                          )}
                        >
                          {overdue ? 'Overdue · ' : 'Due '}
                          {formatDate(task.dueDate)}
                        </time>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </CardContent>
      </div>

      <div className="flex items-center gap-3 border-t border-border/60 px-(--card-spacing) py-3">
        <div className="dash-progress flex-1">
          <span className="bg-success" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">{progress}% done</span>
      </div>
    </Card>
  )
}
