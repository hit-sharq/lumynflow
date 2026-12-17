import { PrismaClient } from '@prisma/client'
import { randomBytes } from 'crypto'

/**
 * Provisions a brand-new tenant for a just-signed-up Clerk user:
 *   - one workspace named after them ("Acme's Workspace")
 *   - one Member record carrying their Clerk id, name and email
 *   - NO demo workflows, tasks, customers, forms etc. — they start clean
 *
 * Call this from the Clerk webhook (user.created) or after sign-up.
 * Usage: npx tsx scripts/provision-user.ts <clerkUserId> <email> [fullName]
 */
const prisma = new PrismaClient()

async function main() {
  const [userId, email, fullNameArg] = process.argv.slice(2)
  if (!userId || !email) {
    console.error('Usage: npx tsx scripts/provision-user.ts <clerkUserId> <email> [fullName]')
    process.exit(1)
  }

  const existing = await prisma.member.findUnique({ where: { email } })
  if (existing) {
    console.log(JSON.stringify({ ok: true, existing: true, memberId: existing.id }))
    return
  }

  const displayName = fullNameArg || email.split('@')[0]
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
        id: userId,
        name: displayName,
        email,
        title: 'Owner',
        role: 'owner',
        status: 'active',
      },
    }),
    prisma.workspaceMember.create({
      data: { workspaceId, userId, role: 'owner' },
    }),
    prisma.integration.createMany({
      data: [
        { id: `int-slack-${randomBytes(3).toString('hex')}`, name: 'Slack', category: 'Communication', description: 'Post approvals and updates to channels.' },
        { id: `int-gmail-${randomBytes(3).toString('hex')}`, name: 'Gmail', category: 'Email', description: 'Send notifications from your own address.' },
        { id: `int-sheets-${randomBytes(3).toString('hex')}`, name: 'Google Sheets', category: 'Data', description: 'Export executions to spreadsheets.' },
      ],
    }),
  ])

  console.log(JSON.stringify({ ok: true, workspaceId: workspace.id, memberId: member.id, name: member.name }))
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
