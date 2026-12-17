import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError } from '@/lib/api-handler'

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

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const url = new URL(request.url)
  const slug = url.searchParams.get('slug')

  // Public form lookup by slug (used by form submissions) — no auth required for this path
  if (slug) {
    const form = await prisma.form.findFirst({
      where: { slug, status: 'open' },
      include: { fields: true },
    })
    if (!form) return jsonError('Form not found', 404)
    return NextResponse.json(form)
  }

  // All other form access requires auth (already enforced by withSecureHandler)
  const forms = await prisma.form.findMany({
    include: { fields: true },
  })
  return NextResponse.json(forms)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }) => {
  if (!isAdmin) {
    return jsonError('Forbidden: admin access required', 403)
  }

  let body: { items?: FormItem[] }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const items = body.items ?? []
  if (!Array.isArray(items)) return jsonError('Expected an items array', 400)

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
    await prisma.form.createMany({ data: forms })
  }

  const fields = items.flatMap((f: any) =>
    (f.fields ?? []).map((fl: any) => ({
      id: fl.id,
      label: fl.label,
      type: fl.type as any,
      required: fl.required,
      options: fl.options ?? [],
      formId: f.id,
    })),
  )
  if (fields.length > 0) {
    await prisma.formField.createMany({ data: fields as any })
  }

  return NextResponse.json({ ok: true })
})
