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

export function inviteEmail(opts: {
  to: string
  inviterName: string
  workspaceName: string
  role: string
  acceptUrl: string
}) {
  const brandColor = '#2563eb'
  const siteUrl = process.env.SITE_URL ?? process.env.APP_URL ?? 'https://lumynflow.app'
  const logoUrl = `${siteUrl}/opengraph-image.jpg`

  return {
    to: opts.to,
    subject: `You've been invited to ${opts.workspaceName} on Lumyn Flow`,
    text: `Hi,\n\n${opts.inviterName} invited you to join ${opts.workspaceName} on Lumyn Flow as a ${opts.role}.\n\nAccept your invitation: ${opts.acceptUrl}\n\nOpen Lumyn Flow to get started.`,
    html: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
  </head>
  <body style="margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;line-height:1.6;color:#1f2937;background:#f3f4f6;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f4f6;">
      <tr>
        <td align="center" style="padding:40px 20px;">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1),0 2px 4px -1px rgba(0,0,0,0.06);">
            <!-- Header -->
            <tr>
              <td align="center" style="background:#2563eb;padding:32px 24px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center">
                      <a href="${siteUrl}" style="text-decoration:none;">
                        <span style="font-size:24px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">Lumyn Flow</span>
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <!-- Body -->
            <tr>
              <td style="padding:40px 32px;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="font-size:20px;font-weight:700;color:#111827;padding-bottom:12px;">You're invited to ${opts.workspaceName}</td>
                  </tr>
                  <tr>
                    <td style="font-size:16px;color:#4b5563;padding-bottom:24px;">
                      ${opts.inviterName} invited you to join their workspace on Lumyn Flow as a <strong>${opts.role}</strong>.
                    </td>
                  </tr>
                  <tr>
                    <td align="center" style="padding:24px 0;">
                      <a href="${opts.acceptUrl}" style="display:inline-block;background:${brandColor};color:#ffffff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 32px;border-radius:8px;border:none;">
                        Accept Invitation
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="font-size:14px;color:#6b7280;padding-top:24px;border-top:1px solid #e5e7eb;">
                      If the button doesn't work, copy and paste this link into your browser:<br>
                      <a href="${opts.acceptUrl}" style="color:${brandColor};text-decoration:none;word-break:break-all;">${opts.acceptUrl}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td align="center" style="padding:24px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td align="center" style="font-size:12px;color:#9ca3af;padding-bottom:12px;">
                      Lumyn Flow &middot; ${siteUrl}
                    </td>
                  </tr>
                  <tr>
                    <td align="center" style="font-size:11px;color:#9ca3af;">
                      You received this because ${opts.inviterName} invited you to join ${opts.workspaceName}.<br>
                      If you weren't expecting this, you can safely ignore this email.
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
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
