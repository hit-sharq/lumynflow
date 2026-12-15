import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'

type CommentItem = {
  id: string
  body: string
  createdAt: string
  authorId: string
}

type ActivityItem = {
  id: string
  text: string
  time: string
}

type TaskItem = {
  id: string
  title: string
  description: string
  assigneeId: string
  priority: string
  status: string
  dueDate: string
  workflowId?: string | null
  comments?: CommentItem[]
  activity?: ActivityItem[]
}

export const GET = withApiHandler(async () => {
  const tasks = await prisma.task.findMany({
    include: { comments: true, activity: true },
  })
  return NextResponse.json(tasks)
})

export const PUT = withApiHandler(async (request: Request) => {
  let body: { items?: TaskItem[] }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const items = body.items ?? []
  if (!Array.isArray(items)) return jsonError('Expected an items array', 400)

  await prisma.taskActivity.deleteMany()
  await prisma.taskComment.deleteMany()
  await prisma.task.deleteMany()

  const tasks = items.map((t) => ({
    id: t.id,
    title: t.title,
    description: t.description,
    assigneeId: t.assigneeId,
    priority: t.priority,
    status: t.status,
    dueDate: new Date(t.dueDate),
    workflowId: t.workflowId ?? null,
  }))
  if (tasks.length > 0) {
    await prisma.task.createMany({ data: tasks as any })
  }

  const comments = items.flatMap((t) =>
    (t.comments ?? []).map((c) => ({
      id: c.id,
      body: c.body,
      createdAt: new Date(c.createdAt),
      authorId: c.authorId,
      taskId: t.id,
    })),
  )
  if (comments.length > 0) {
    await prisma.taskComment.createMany({ data: comments as any })
  }

  const activities = items.flatMap((t) =>
    (t.activity ?? []).map((a) => ({
      id: a.id,
      text: a.text,
      time: a.time,
      taskId: t.id,
    })),
  )
  if (activities.length > 0) {
    await prisma.taskActivity.createMany({ data: activities as any })
  }

  return NextResponse.json({ ok: true })
})
