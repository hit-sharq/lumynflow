import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const url = new URL(request.url)
  const formId = url.searchParams.get('formId')

  const where = isAdmin
    ? {}
    : formId
      ? { formId }
      : {}

  const items = await prisma.submission.findMany({
    where: where as any,
    orderBy: { submittedAt: 'desc' },
  })
  return NextResponse.json(items)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }) => {
  if (!isAdmin) {
    return jsonError('Forbidden: admin access required', 403)
  }

  let items: any[]
  try {
    const body = await request.json()
    items = body.items
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  if (!Array.isArray(items)) {
    return jsonError('Expected an items array', 400)
  }

  await prisma.submission.deleteMany()
  if (items.length > 0) {
    await prisma.submission.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
})

export const POST = async (request: Request) => {
  // Public endpoint for form submissions — no auth required
  try {
    const body = await request.json()
    const { formId, submitterName, submitterEmail, answers } = body ?? {}

    if (!formId || !submitterName || !answers) {
      return jsonError('formId, submitterName and answers are required.', 400)
    }

    const submission = await prisma.submission.create({
      data: {
        id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        formId,
        submitterName: String(submitterName),
        submitterEmail: submitterEmail ? String(submitterEmail) : '',
        submittedAt: new Date(),
        status: 'new',
        answers: answers as any,
      },
    })

    // Auto-create an assigned task so work doesn't get lost
    const assignee = await prisma.member.findFirst({ where: { status: 'active' } })
    if (assignee) {
      await prisma.task.create({
        data: {
          id: `tk_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          title: `New submission: ${String(submitterName).slice(0, 80)}`,
          description: `From form ${formId}. Submitted by ${submitterName}${
            submitterEmail ? ` <${submitterEmail}>` : ''
          }.`,
          assigneeId: assignee.id,
          priority: 'medium',
          status: 'todo',
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
      })

      const { sendEmail, submissionAssignedEmails } = await import('@/lib/email')
      const emails = submissionAssignedEmails({
        submitterName: String(submitterName),
        submitterEmail: String(submitterEmail ?? ''),
        formName: formId,
        assigneeName: assignee.name,
        assigneeEmail: (assignee as any).email ?? '',
        taskTitle: `New submission: ${String(submitterName).slice(0, 80)}`,
      })
      if (emails.assignee.to) void sendEmail(emails.assignee)
      if (emails.submitter.to) void sendEmail(emails.submitter)

      void import('@/lib/integrations')
        .then((m) =>
          m.notifySlackSubmission({
            submitterName: String(submitterName),
            formName: formId,
            taskTitle: `New submission: ${String(submitterName).slice(0, 80)}`,
          }),
        )
    }

    return NextResponse.json(submission, { status: 201 })
  } catch (error) {
    console.error('[api/submissions POST]', error)
    return jsonError('Something went wrong on our end. Please try again.', 500)
  }
}

function jsonError(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status })
}
