import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

export async function GET() {
  const workspaces = await prisma.workspace.findMany()
  return NextResponse.json(workspaces)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items = body.items as any[]
  await prisma.workspace.deleteMany()
  if (items.length > 0) {
    await prisma.workspace.createMany({ data: items })
  }
  return NextResponse.json({ ok: true })
}
