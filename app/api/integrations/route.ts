import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const integrations = await prisma.integration.findMany()
  return NextResponse.json(integrations)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.integration.deleteMany()
  if (items.length > 0) {
    await prisma.integration.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
