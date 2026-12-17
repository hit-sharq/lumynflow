import prisma from '@/lib/db/prisma'
import { randomBytes } from 'crypto'

export async function provisionUser(opts: {
  clerkUserId: string
  email: string
  fullName?: string
}) {
  const { clerkUserId, email, fullName } = opts

  const existing = await prisma.member.findUnique({ where: { email } })
  if (existing) {
    return { ok: true, existing: true, memberId: existing.id }
  }

  const displayName = fullName || email.split('@')[0]
  const firstName = displayName.split(' ')[0]
  const workspaceId = `ws-${randomBytes(6).toString('hex')}`

  const [workspace, member] = await prisma.$transaction([
    prisma.workspace.create({
      data: {
        id: workspaceId,
        name: `${firstName}'s Workspace`,
        slug: `${firstName.toLowerCase()}-workspace-${randomBytes(2).toString('hex')}`,
        timezone: 'UTC',
        plan: 'Starter',
      },
    }),
    prisma.member.create({
      data: {
        id: clerkUserId,
        name: displayName,
        email,
        title: 'Owner',
        role: 'owner',
        status: 'active',
      },
    }),
    prisma.workspaceMember.create({
      data: { workspaceId, userId: clerkUserId, role: 'owner' },
    }),
    prisma.integration.createMany({
      data: [
        { id: `int-slack-${randomBytes(3).toString('hex')}`, name: 'Slack', category: 'Communication', description: 'Post approvals and updates to channels.' },
        { id: `int-gmail-${randomBytes(3).toString('hex')}`, name: 'Gmail', category: 'Email', description: 'Send notifications from your own address.' },
        { id: `int-sheets-${randomBytes(3).toString('hex')}`, name: 'Google Sheets', category: 'Data', description: 'Export executions to spreadsheets.' },
      ],
    }),
  ])

  return { ok: true, workspaceId: workspace.id, memberId: member.id, name: member.name }
}
