import prisma from '@/lib/db/prisma'

export async function getConnectedSlackWebhook(): Promise<string | null> {
  const integration = await prisma.integration.findFirst({
    where: { id: 'int-slack', connected: true },
  })
  return integration?.webhookUrl ?? null
}

export async function postToSlack(message: string): Promise<boolean> {
  const url = await getConnectedSlackWebhook()
  if (!url) return false
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message }),
    })
    return res.ok
  } catch (error) {
    console.error('[slack] post failed', error)
    return false
  }
}

export async function notifySlackSubmission(opts: {
  submitterName: string
  formName: string
  taskTitle: string
}) {
  return postToSlack(
    `New request in *${opts.formName}*\nRequester: ${opts.submitterName}\nTask: ${opts.taskTitle}\nOpen Lumyn Flow to review.`,
  )
}
