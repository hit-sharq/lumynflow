import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const members = await prisma.member.findMany()
  return NextResponse.json(members)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.member.deleteMany()
  if (items.length > 0) {
    await prisma.member.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
