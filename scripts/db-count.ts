import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const counts: Record<string, number> = {}
  counts.workspaces = await prisma.workspace.count()
  counts.workflows = await prisma.workflow.count()
  counts.tasks = await prisma.task.count()
  counts.members = await prisma.member.count()
  counts.forms = await prisma.form.count()
  counts.submissions = await prisma.submission.count()
  counts.customers = await prisma.customer.count()
  counts.notifications = await prisma.notification.count()
  counts.activity = await prisma.activityEvent.count()
  counts.integrations = await prisma.integration.count()
  console.log(JSON.stringify(counts, null, 2))
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
