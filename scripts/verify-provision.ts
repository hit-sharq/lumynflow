import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const ws = await prisma.workspace.findUnique({ where: { id: 'ws-e43ccfda58f2' }, include: { members: true } })
  console.log(JSON.stringify(ws, null, 1))
  // clean up the test tenant
  await prisma.workspaceMember.deleteMany({ where: { userId: 'user_test987' } })
  await prisma.member.delete({ where: { id: 'user_test987' } })
  await prisma.workspace.delete({ where: { id: 'ws-e43ccfda58f2' } })
  console.log('CLEANED UP')
}
main().catch((e) => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
