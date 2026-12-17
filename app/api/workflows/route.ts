import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const where = isAdmin ? {} : { ownerId: userId }
  const items = await prisma.workflow.findMany({
    where,
    include: { steps: true, history: true },
  })
  return NextResponse.json(items)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }) => {
  if (!isAdmin) {
    return jsonError('Forbidden: admin access required', 403)
  }

  let body: { items?: any[] }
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
    await prisma.workflow.createMany({ data: workflows })
  }

  const steps = items.flatMap((w: any) =>
    (w.steps ?? []).map((s: any) => ({
      id: s.id,
      type: s.type as any,
      title: s.title,
      description: s.description,
      assigneeId: s.assigneeId ?? null,
      workflowId: w.id,
    })),
  )
  if (steps.length > 0) {
    await prisma.workflowStep.createMany({ data: steps as any })
  }

  const executions = items.flatMap((w: any) =>
    (w.history ?? []).map((h: any) => ({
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
