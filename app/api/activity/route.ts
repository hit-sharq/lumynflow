import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError } from '@/lib/api-handler'

export const GET = withSecureHandler(async () => {
  const items = await prisma.activityEvent.findMany({
    orderBy: { id: 'desc' },
  })
  return NextResponse.json(items)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }) => {
  if (!isAdmin) {
    return jsonError('Forbidden: admin access required', 403)
  }

  let items: any[]
  try {
    const body = await request.json()
    items = body.items
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  if (!Array.isArray(items)) {
    return jsonError('Expected an items array', 400)
  }

  await prisma.activityEvent.deleteMany()
  if (items.length > 0) {
    await prisma.activityEvent.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
})
