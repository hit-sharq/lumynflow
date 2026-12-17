import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'
import { sendEmail, inviteEmail } from '@/lib/email'
import { createId } from '@/lib/format'

export const POST = withSecureHandler(async (request, { userId, isAdmin }) => {
  // Allow global admins OR workspace owners/admins to invite
  let canInvite = isAdmin
  if (!canInvite) {
    // Check if user is owner/admin of any workspace
    const membership = await prisma.workspaceMember.findFirst({
      where: { userId, role: { in: ['owner', 'admin'] } },
      select: { workspaceId: true },
    })
    canInvite = !!membership
  }

  if (!canInvite) {
    return jsonError('Forbidden: workspace admin access required', 403)
  }

  let body: { email: string; role: string; workspaceName?: string; inviterName?: string }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const { email, role, workspaceName = 'your workspace', inviterName = 'A teammate' } = body

  if (!email || !role) {
    return jsonError('Email and role are required', 400)
  }

  const existing = await prisma.member.findUnique({ where: { email } })
  if (existing) {
    return jsonError('A member with this email already exists', 409)
  }

  const id = createId('m')
  const member = await prisma.member.create({
    data: {
      id,
      name: email.split('@')[0],
      email,
      title: 'Invited member',
      role: role as any,
      status: 'invited',
    },
  })

  const acceptUrl = `${process.env.APP_URL ?? process.env.SITE_URL ?? 'http://localhost:3000'}/team?invite=${id}`
  await sendEmail(inviteEmail({ to: email, inviterName, workspaceName, role, acceptUrl }))

  return NextResponse.json({ ok: true, member })
})
