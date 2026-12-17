import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError } from '@/lib/api-handler'

export const runtime = 'nodejs'

export const POST = withSecureHandler(async (request, { userId }) => {
  await prisma.integration.update({
    where: { id: 'int-slack' },
    data: { connected: false, webhookUrl: null },
  })

  return NextResponse.json({ connected: false })
})
