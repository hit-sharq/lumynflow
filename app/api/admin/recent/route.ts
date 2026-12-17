import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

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
