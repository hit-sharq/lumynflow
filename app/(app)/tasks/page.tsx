'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useTasks } from '@/lib/store'
import { useMembers } from '@/lib/store'
import { PRIORITY_LABELS, TASK_STATUS_LABELS, formatDate } from '@/lib/format'
import type { Priority, Task, TaskStatus } from '@/lib/types'

const NEXT_STATUS: Partial<Record<TaskStatus, TaskStatus>> = {
  todo: 'in_progress',
  in_progress: 'review',
  review: 'done',
}

function TaskCard({ task }: { task: Task }) {
  const { addComment, moveTask } = useTasks()
  const { members } = useMembers()
  const [comment, setComment] = useState('')
  const assignee = members.find((m) => m.id === task.assigneeId)
  const next = NEXT_STATUS[task.status]

  const submitComment = (event: React.FormEvent) => {
    event.preventDefault()
    if (!comment.trim()) return
    addComment(task.id, comment.trim())
    setComment('')
  }

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <CardTitle>{task.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{task.description}</p>
        </div>
        <Badge variant="outline">{TASK_STATUS_LABELS[task.status]}</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span>Assignee: {assignee?.name ?? task.assigneeId}</span>
          <span>Priority: {PRIORITY_LABELS[task.priority]}</span>
          <span>Due {formatDate(task.dueDate)}</span>
          {task.workflowId && <span>Workflow: {task.workflowId}</span>}
        </div>
        {task.comments.length > 0 && (
          <ul className="flex flex-col gap-2">
            {task.comments.map((comment) => (
              <li key={comment.id} className="rounded-lg bg-muted p-3 text-sm">
                <p className="font-medium">{comment.authorId}</p>
                <p>{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={submitComment} className="flex gap-2">
          <Input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a comment..." aria-label="Add a comment" />
          <Button type="submit">Add</Button>
        </form>
        {next && (
          <Button variant="outline" onClick={() => moveTask(task.id, next, TASK_STATUS_LABELS[next])}>
            Move to {TASK_STATUS_LABELS[next]}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

export default function TasksPage() {
  const { tasks, createTask } = useTasks()
  const { members } = useMembers()
  const [title, setTitle] = useState('')
  const [assigneeId, setAssigneeId] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleCreate = (event: React.FormEvent) => {
    event.preventDefault()
    if (!title.trim()) return
    if (!assigneeId) {
      setError('Choose an assignee.')
      return
    }
    createTask({
      title: title.trim(),
      description: '',
      assigneeId,
      priority,
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    })
    setTitle('')
    setAssigneeId('')
    setDueDate('')
    setPriority('medium')
    setError(null)
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Tasks</h1>
        <p className="text-sm text-muted-foreground">Track and move tasks through their workflow.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New task</CardTitle>
          <CardDescription>Assign a task to a teammate.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="task-title">Title</Label>
              <Input
                id="task-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Review Q4 leave requests"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="task-assignee">Assignee</Label>
              <select
                id="task-assignee"
                value={assigneeId}
                onChange={(event) => setAssigneeId(event.target.value)}
                className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                required
              >
                <option value="">Select a member…</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="task-priority">Priority</Label>
              <select
                id="task-priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value as Priority)}
                className="h-9 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="task-due">Due date</Label>
              <Input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
              />
            </div>
            <div className="flex items-end gap-2 sm:col-span-2">
              <Button type="submit">Create task</Button>
              {error && <span role="alert" className="text-sm text-destructive">{error}</span>}
            </div>
          </form>
        </CardContent>
      </Card>

      {tasks.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">No tasks yet.</CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  )
}
