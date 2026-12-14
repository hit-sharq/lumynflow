import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const customers = await prisma.customer.findMany()
  return NextResponse.json(customers)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.customer.deleteMany()
  if (items.length > 0) {
    await prisma.customer.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
