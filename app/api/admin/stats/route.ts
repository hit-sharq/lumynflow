import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'
import { auth } from '@clerk/nextjs/server'
import { isAdminUserId } from '@/lib/admin-ids'

/**
 * Admin metrics. Access is granted only to Clerk user ids listed in the
 * ADMIN_USER_IDS env allowlist. Everyone else — including workspace owners —
 * gets 403. Dev-without-auth passes so the UI can be built.
 */
async function requireAdmin() {
  const { userId } = await auth()
  if (!userId) {
    if (process.env.NODE_ENV !== 'production') return null // dev bypass
    return jsonError('Unauthorized', 401)
  }
  if (!isAdminUserId(userId)) {
    return jsonError('Forbidden — not an admin', 403)
  }
  return null
}

export const GET = withApiHandler(async () => {
  const denied = await requireAdmin()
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
