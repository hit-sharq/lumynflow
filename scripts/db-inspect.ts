import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // What identifies "the signed-in user" in the data model
  const members = await prisma.member.findMany({ select: { id: true, name: true, email: true } })
  console.log('MEMBERS:', JSON.stringify(members, null, 1))

  const ws = await prisma.workspace.findMany({ select: { id: true, name: true } })
  const wm = await prisma.workspaceMember.findMany()
  console.log('WORKSPACES:', JSON.stringify(ws))
  console.log('MEMBERSHIPS:', JSON.stringify(wm))

  // Any integration with webhook/sample data
  const integ = await prisma.integration.findMany({ where: { webhookUrl: { not: null } } })
  console.log('INTEGRATIONS WITH WEBHOOK:', integ.length)
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
