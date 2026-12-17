import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'
import { auth } from '@clerk/nextjs/server'
import { isAdminUserId } from '@/lib/admin-ids'

async function requireAdmin() {
  const { userId } = await auth()
  if (!userId) {
    if (process.env.NODE_ENV !== 'production') return null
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

  // Newest records across tenants — a lightweight audit/oversight feed.
  const [recentWorkflows, recentTasks, recentSubmissions, recentCustomers] = await Promise.all([
    prisma.workflow.findMany({ orderBy: { updatedAt: 'desc' }, take: 5, select: { id: true, name: true, status: true, updatedAt: true, ownerId: true } }),
    prisma.task.findMany({ orderBy: { dueDate: 'desc' }, take: 5, select: { id: true, title: true, status: true, assigneeId: true } }),
    prisma.submission.findMany({ orderBy: { submittedAt: 'desc' }, take: 5, select: { id: true, submitterName: true, status: true, submittedAt: true } }),
    prisma.customer.findMany({ orderBy: { lastContact: 'desc' }, take: 5, select: { id: true, name: true, company: true, status: true } }),
  ])

  return NextResponse.json({
    workflows: recentWorkflows,
    tasks: recentTasks,
    submissions: recentSubmissions,
    customers: recentCustomers,
  })
})
