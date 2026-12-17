import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

  const items = await prisma.workspace.findMany()
  return NextResponse.json(items)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }) => {
  const denied = requireAdmin({ userId, isAdmin } as any)
  if (denied) return denied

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

  await prisma.workspace.deleteMany()
  if (items.length > 0) {
    await prisma.workspace.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
})
