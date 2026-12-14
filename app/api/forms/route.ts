import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

type FieldItem = {
  id: string
  label: string
  type: string
  required: boolean
  options: string[]
}

type FormItem = {
  id: string
  name: string
  description: string
  slug: string
  status: string
  createdAt: string
  fields?: FieldItem[]
}

export async function GET() {
  const forms = await prisma.form.findMany({
    include: { fields: true },
  })
  return NextResponse.json(forms)
}

export async function PUT(request: Request) {
  const body = await request.json()
  const items: FormItem[] = body.items ?? []
  await prisma.formField.deleteMany()
  await prisma.form.deleteMany()
  const forms = items.map((f) => ({
    id: f.id,
    name: f.name,
    description: f.description,
    slug: f.slug,
    status: f.status,
    createdAt: new Date(f.createdAt),
  }))
  if (forms.length > 0) {
    await prisma.form.createMany({ data: forms as any[] })
  }
  const fields = items.flatMap((f) => (f.fields ?? []).map((fl) => ({
    id: fl.id,
    label: fl.label,
    type: fl.type,
    required: fl.required,
    options: fl.options ?? [],
    formId: f.id,
  })))
  if (fields.length > 0) {
    await prisma.formField.createMany({ data: fields as any[] })
  }
  return NextResponse.json({ ok: true })
}
