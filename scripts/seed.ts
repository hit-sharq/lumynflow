import { PrismaClient } from '@prisma/client'
import {
  seedActivity,
  seedCustomers,
  seedForms,
  seedIntegrations,
  seedMembers,
  seedNotifications,
  seedSubmissions,
  seedTasks,
  seedWorkflows,
  seedWorkspaces,
} from '../lib/data/seed'

const prisma = new PrismaClient()

async function main() {
  await prisma.workflowStep.deleteMany()
  await prisma.workflowExecution.deleteMany()
  await prisma.taskComment.deleteMany()
  await prisma.taskActivity.deleteMany()
  await prisma.formField.deleteMany()
  await prisma.workflow.deleteMany()
  await prisma.task.deleteMany()
  await prisma.form.deleteMany()
  await prisma.submission.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.member.deleteMany()
  await prisma.workspace.deleteMany()
  await prisma.integration.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.activityEvent.deleteMany()

  await prisma.workspace.createMany({ data: seedWorkspaces })
  await prisma.member.createMany({ data: seedMembers })
  await prisma.workspaceMember.createMany({
    data: [
      { workspaceId: 'ws-harbor', userId: 'm1', role: 'owner' },
      { workspaceId: 'ws-brightline', userId: 'm1', role: 'admin' },
      { workspaceId: 'ws-lumyn', userId: 'm1', role: 'owner' },
    ],
  })

  for (const workflow of seedWorkflows) {
    await prisma.workflow.create({
      data: {
        id: workflow.id,
        name: workflow.name,
        description: workflow.description,
        status: workflow.status,
        ownerId: workflow.ownerId,
        updatedAt: new Date(workflow.updatedAt),
        executions: workflow.executions,
        completionRate: workflow.completionRate,
        avgCompletionHours: workflow.avgCompletionHours,
      },
    })
    for (const step of workflow.steps) {
      await prisma.workflowStep.create({
        data: {
          id: step.id,
          type: step.type,
          title: step.title,
          description: step.description,
          assigneeId: step.assigneeId ?? null,
          workflowId: workflow.id,
        },
      })
    }
    for (const execution of workflow.history) {
      await prisma.workflowExecution.create({
        data: {
          id: execution.id,
          subject: execution.subject,
          startedAt: new Date(execution.startedAt),
          durationHours: execution.durationHours ?? null,
          outcome: execution.outcome,
          workflowId: workflow.id,
        },
      })
    }
  }

  for (const task of seedTasks) {
    await prisma.task.create({
      data: {
        id: task.id,
        title: task.title,
        description: task.description,
        assigneeId: task.assigneeId,
        priority: task.priority,
        status: task.status,
        dueDate: new Date(task.dueDate),
      },
    })
    for (const comment of task.comments) {
      await prisma.taskComment.create({
        data: {
          id: comment.id,
          body: comment.body,
          createdAt: new Date(comment.createdAt),
          authorId: comment.authorId,
          taskId: task.id,
        },
      })
    }
    for (const activity of task.activity) {
      await prisma.taskActivity.create({
        data: { id: activity.id, text: activity.text, time: activity.time, taskId: task.id },
      })
    }
  }

  for (const form of seedForms) {
    await prisma.form.create({
      data: {
        id: form.id,
        name: form.name,
        description: form.description,
        slug: form.slug,
        status: form.status,
        createdAt: new Date(form.createdAt),
      },
    })
    for (const field of form.fields) {
      await prisma.formField.create({
        data: {
          id: field.id,
          label: field.label,
          type: field.type,
          required: field.required,
          options: field.options,
          formId: form.id,
        },
      })
    }
  }

  for (const submission of seedSubmissions) {
    await prisma.submission.create({
      data: {
        id: submission.id,
        formId: submission.formId,
        submitterName: submission.submitterName,
        submitterEmail: submission.submitterEmail,
        submittedAt: new Date(submission.submittedAt),
        status: submission.status,
        answers: submission.answers,
      },
    })
  }

  await prisma.customer.createMany({ data: seedCustomers })
  await prisma.notification.createMany({ data: seedNotifications })
  await prisma.integration.createMany({ data: seedIntegrations })
  await prisma.activityEvent.createMany({ data: seedActivity })

  console.log('Seed complete')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
