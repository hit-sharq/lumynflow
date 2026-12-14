import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const notifications = await prisma.notification.findMany()
  return NextResponse.json(notifications)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.notification.deleteMany()
  if (items.length > 0) {
    await prisma.notification.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
