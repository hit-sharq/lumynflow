import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'

type StepItem = {
  id: string
  type: string
  title: string
  description: string
  assigneeId?: string | null
}

type ExecutionItem = {
  id: string
  subject: string
  startedAt: string
  durationHours?: number | null
  outcome: string
}

type WorkflowItem = {
  id: string
  name: string
  description: string
  status: string
  ownerId: string
  updatedAt: string
  executions: number
  completionRate: number
  avgCompletionHours: number
  steps?: StepItem[]
  history?: ExecutionItem[]
}

export const GET = withApiHandler(async () => {
  const workflows = await prisma.workflow.findMany({
    include: { steps: true, history: true },
  })
  return NextResponse.json(workflows)
})

export const PUT = withApiHandler(async (request: Request) => {
  let body: { items?: WorkflowItem[] }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const items = body.items ?? []
  if (!Array.isArray(items)) return jsonError('Expected an items array', 400)

  await prisma.workflowExecution.deleteMany()
  await prisma.workflowStep.deleteMany()
  await prisma.workflow.deleteMany()

  const workflows = items.map((w) => ({
    id: w.id,
    name: w.name,
    description: w.description,
    status: w.status,
    ownerId: w.ownerId,
    updatedAt: new Date(w.updatedAt),
    executions: w.executions ?? 0,
    completionRate: w.completionRate ?? 0,
    avgCompletionHours: w.avgCompletionHours ?? 0,
  }))
  if (workflows.length > 0) {
    await prisma.workflow.createMany({ data: workflows as any })
  }

  const steps = items.flatMap((w) =>
    (w.steps ?? []).map((s) => ({
      id: s.id,
      type: s.type,
      title: s.title,
      description: s.description,
      assigneeId: s.assigneeId ?? null,
      workflowId: w.id,
    })),
  )
  if (steps.length > 0) {
    await prisma.workflowStep.createMany({ data: steps as any })
  }

  const executions = items.flatMap((w) =>
    (w.history ?? []).map((h) => ({
      id: h.id,
      subject: h.subject,
      startedAt: new Date(h.startedAt),
      durationHours: h.durationHours ?? null,
      outcome: h.outcome,
      workflowId: w.id,
    })),
  )
  if (executions.length > 0) {
    await prisma.workflowExecution.createMany({ data: executions as any })
  }

  return NextResponse.json({ ok: true })
})
