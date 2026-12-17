import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const SEEDED_WORKSPACE_IDS = ['ws-harbor', 'ws-brightline', 'ws-lumyn']
const SEEDED_MEMBER_IDS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7']
const SEEDED_FORM_IDS = ['fm-leave', 'fm-expense', 'fm-intake']

async function main() {
  console.log('Clearing seeded data...')

  // Child records first (FK dependencies)
  await prisma.taskComment.deleteMany({
    where: { OR: [{ authorId: { in: SEEDED_MEMBER_IDS } }, { taskId: { in: SEEDED_MEMBER_IDS } }] },
  })
  await prisma.taskActivity.deleteMany({
    where: { taskId: { in: SEEDED_MEMBER_IDS } },
  })

  await prisma.formField.deleteMany({
    where: { formId: { in: SEEDED_FORM_IDS } },
  })
  await prisma.submission.deleteMany({
    where: { formId: { in: SEEDED_FORM_IDS } },
  })
  await prisma.form.deleteMany({
    where: { id: { in: SEEDED_FORM_IDS } },
  })

  await prisma.workflowStep.deleteMany({
    where: { workflow: { ownerId: { in: SEEDED_MEMBER_IDS } } },
  })
  await prisma.workflowExecution.deleteMany({
    where: { workflow: { ownerId: { in: SEEDED_MEMBER_IDS } } },
  })
  await prisma.workflow.deleteMany({
    where: { ownerId: { in: SEEDED_MEMBER_IDS } },
  })

  await prisma.task.deleteMany({
    where: { assigneeId: { in: SEEDED_MEMBER_IDS } },
  })

  await prisma.customer.deleteMany({
    where: { ownerId: { in: SEEDED_MEMBER_IDS } },
  })

  await prisma.notification.deleteMany()
  await prisma.activityEvent.deleteMany()
  await prisma.integration.deleteMany()

  // Workspace-scoped records
  await prisma.workspaceMember.deleteMany({
    where: { workspaceId: { in: SEEDED_WORKSPACE_IDS } },
  })
  await prisma.subscription.deleteMany({
    where: { workspaceId: { in: SEEDED_WORKSPACE_IDS } },
  })

  // Seeded workspaces & members
  await prisma.workspace.deleteMany({
    where: { id: { in: SEEDED_WORKSPACE_IDS } },
  })
  await prisma.member.deleteMany({
    where: { id: { in: SEEDED_MEMBER_IDS } },
  })

  console.log('Seeded data cleared.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
