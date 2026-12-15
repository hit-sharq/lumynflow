import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withApiHandler, jsonError } from '@/lib/api-handler'

export const GET = withApiHandler(async () => {
  const items = await prisma.activityEvent.findMany()
  return NextResponse.json(items)
})

export const PUT = withApiHandler(async (request: Request) => {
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
