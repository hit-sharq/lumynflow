import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'

export const runtime = 'nodejs'

// Connect Slack by storing an Incoming Webhook URL.
export const POST = withApiHandler(async (request: Request) => {
  const { userId } = await auth()
  if (!userId) return jsonError('You must be signed in.', 401)

  let body: { webhookUrl?: string }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const webhookUrl = body?.webhookUrl?.trim()
  if (!webhookUrl || !/^https:\/\/hooks\.slack\.com\//.test(webhookUrl)) {
    return jsonError('A valid Slack incoming webhook URL (https://hooks.slack.com/...) is required.', 400)
  }

  const integration = await prisma.integration.update({
    where: { id: 'int-slack' },
    data: { connected: true, webhookUrl },
  })

  return NextResponse.json({ connected: true, id: integration.id })
})

export const GET = withApiHandler(async () => {
  const integration = await prisma.integration.findUnique({ where: { id: 'int-slack' } })
  return NextResponse.json({
    connected: integration?.connected ?? false,
    // Never return the secret webhook URL to the client.
    hasWebhook: Boolean(integration?.webhookUrl),
  })
})
