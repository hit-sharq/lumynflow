import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

  const [
    workspaces, workflows, activeWorkflows, tasks, openTasks,
    members, pendingMembers, submissions, newSubmissions, customers, forms,
  ] = await Promise.all([
    prisma.workspace.count(),
    prisma.workflow.count(),
    prisma.workflow.count({ where: { status: 'active' } }),
    prisma.task.count(),
    prisma.task.count({ where: { status: { not: 'done' } } }),
    prisma.member.count(),
    prisma.member.count({ where: { status: 'invited' } }),
    prisma.submission.count(),
    prisma.submission.count({ where: { status: 'new' } }),
    prisma.customer.count(),
    prisma.form.count(),
  ])

  const byRole = await prisma.member.groupBy({ by: ['role'], _count: { role: true } })
  const executions = await prisma.workflowExecution.count()
  const completed = await prisma.workflowExecution.count({ where: { outcome: 'completed' } })

  return NextResponse.json({
    workspaces,
    workflows: { total: workflows, active: activeWorkflows },
    tasks: { total: tasks, open: openTasks },
    members: {
      total: members,
      invited: pendingMembers,
      byRole: Object.fromEntries(byRole.map((r) => [r.role, r._count.role])),
    },
    submissions: { total: submissions, awaitingReview: newSubmissions },
    customers,
    forms,
    executions: { total: executions, completed, rate: executions === 0 ? 0 : Math.round((completed / executions) * 100) },
  })
})
