'use client'

import { ArrowRight, CircleCheck } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { CURRENT_USER_ID } from '@/lib/constants'
import { formatDate, PRIORITY_LABELS, TASK_STATUS_LABELS } from '@/lib/format'
import { useTasks } from '@/lib/store'
import type { Priority } from '@/lib/types'
import { cn } from '@/lib/utils'

const MAX_VISIBLE_TASKS = 5

const PRIORITY_CLASSES: Record<Priority, string> = {
  urgent: 'bg-destructive/10 text-destructive',
  high: 'bg-destructive/10 text-destructive',
  medium: 'bg-warning/25 text-warning-foreground',
  low: 'bg-success/15 text-success-foreground',
}

export function MyTasksCard() {
  const { tasks, moveTask } = useTasks()
  const myTasks = tasks
    .filter((task) => task.assigneeId === CURRENT_USER_ID && task.status !== 'done')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, MAX_VISIBLE_TASKS)

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle>My tasks</CardTitle>
        <Link
          href="/tasks"
          className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-brand outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          View all
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </CardHeader>
      <CardContent>
        {myTasks.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <CircleCheck className="size-8 text-success" aria-hidden />
            <p className="text-sm font-medium">You are all caught up</p>
            <p className="text-sm text-muted-foreground">New tasks assigned to you will appear here.</p>
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {myTasks.map((task) => (
              <li key={task.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <Checkbox
                  className="mt-0.5"
                  aria-label={`Mark "${task.title}" as done`}
                  checked={false}
                  onCheckedChange={() => moveTask(task.id, 'done', TASK_STATUS_LABELS.done)}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className="text-sm leading-snug font-medium">{task.title}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className={cn('rounded-full px-2 py-0.5 font-medium', PRIORITY_CLASSES[task.priority])}>
                      {PRIORITY_LABELS[task.priority]}
                    </span>
                    <time dateTime={task.dueDate}>Due {formatDate(task.dueDate)}</time>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
