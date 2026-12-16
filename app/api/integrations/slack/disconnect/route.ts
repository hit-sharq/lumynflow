import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'

export const runtime = 'nodejs'

export const POST = withApiHandler(async () => {
  const { userId } = await auth()
  if (!userId) return jsonError('You must be signed in.', 401)

  await prisma.integration.update({
    where: { id: 'int-slack' },
    data: { connected: false, webhookUrl: null },
  })

  return NextResponse.json({ connected: false })
})
