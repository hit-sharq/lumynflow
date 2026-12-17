import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'

export const GET = withSecureHandler(async (request, { userId, isAdmin }, params: Record<string, string>) => {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
    include: { author: { select: { name: true, email: true } } },
  })
  if (!post) return jsonError('Post not found', 404)
  if (!isAdmin && !post.published) return jsonError('Post not found', 404)
  return NextResponse.json(post)
})

export const PUT = withSecureHandler(async (request, { userId, isAdmin }, params: Record<string, string>) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

  const existing = await prisma.post.findUnique({ where: { id: params.id } })
  if (!existing) return jsonError('Post not found', 404)

  let body: { title?: string; slug?: string; excerpt?: string; content?: string; coverImage?: string; published?: boolean }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  const data: Record<string, unknown> = {}
  if (body.title !== undefined) data.title = body.title
  if (body.slug !== undefined) {
    if (body.slug !== existing.slug) {
      const dup = await prisma.post.findUnique({ where: { slug: body.slug } })
      if (dup) return jsonError('A post with this slug already exists', 409)
    }
    data.slug = body.slug
  }
  if (body.excerpt !== undefined) data.excerpt = body.excerpt
  if (body.content !== undefined) data.content = body.content
  if (body.coverImage !== undefined) data.coverImage = body.coverImage
  if (body.published !== undefined) data.published = body.published

  const post = await prisma.post.update({
    where: { id: params.id },
    data,
    include: { author: { select: { name: true, email: true } } },
  })

  return NextResponse.json(post)
})

export const DELETE = withSecureHandler(async (request, { userId, isAdmin }, params: Record<string, string>) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

  const existing = await prisma.post.findUnique({ where: { id: params.id } })
  if (!existing) return jsonError('Post not found', 404)

  await prisma.post.delete({ where: { id: params.id } })
  return NextResponse.json({ ok: true })
})
