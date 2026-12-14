import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const events = await prisma.activityEvent.findMany()
  return NextResponse.json(events)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.activityEvent.deleteMany()
  if (items.length > 0) {
    await prisma.activityEvent.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
