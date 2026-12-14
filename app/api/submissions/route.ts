import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const submissions = await prisma.submission.findMany()
  return NextResponse.json(submissions)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.submission.deleteMany()
  if (items.length > 0) {
    await prisma.submission.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
