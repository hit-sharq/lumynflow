import nodemailer from 'nodemailer'

export function isEmailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER)
}

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === 'true', // true for 465
  auth:
    process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
})

export type EmailInput = {
  to: string
  subject: string
  text: string
  html?: string
}

export async function sendEmail({ to, subject, text, html }: EmailInput): Promise<boolean> {
  if (!isEmailConfigured() || !to) return false
  try {
    const from = process.env.SMTP_FROM ?? process.env.SMTP_USER ?? 'no-reply@lumynflow.app'
    await transport.sendMail({ from, to, subject, text, html })
    return true
  } catch (error) {
    console.error('[email] send failed', error)
    return false
  }
}

export function submissionAssignedEmails(opts: {
  submitterName: string
  submitterEmail: string
  formName: string
  assigneeName: string
  assigneeEmail: string
  taskTitle: string
}) {
  return {
    assignee: {
      to: opts.assigneeEmail,
      subject: `New task: ${opts.taskTitle}`,
      text: `Hi ${opts.assigneeName},\n\nA new request came in via "${opts.formName}" from ${opts.submitterName}.\n\nTask: ${opts.taskTitle}\n\nOpen Lumyn Flow to review it.`,
    },
    submitter: {
      to: opts.submitterEmail,
      subject: `We received your ${opts.formName}`,
      text: `Hi ${opts.submitterName},\n\nThanks — your request to "${opts.formName}" was received and assigned to ${opts.assigneeName}.\n\nOpen Lumyn Flow for updates.`,
    },
  }
}
