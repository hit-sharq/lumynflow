import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'
import { withSecureHandler, jsonError, requireAdmin } from '@/lib/api-handler'
import { createId } from '@/lib/format'

export const GET = withSecureHandler(async (request, { userId, isAdmin }) => {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')
  const publishedOnly = searchParams.get('published') !== 'false'

  if (slug) {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: { author: { select: { name: true, email: true } } },
    })
    if (!post) return jsonError('Post not found', 404)
    // Non-admins can only see published posts
    if (!isAdmin && !post.published) return jsonError('Post not found', 404)
    return NextResponse.json(post)
  }

  const where = isAdmin ? {} : { published: true }
  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: { author: { select: { name: true, email: true } } },
  })
  return NextResponse.json(posts)
})

export const POST = withSecureHandler(async (request, { userId, isAdmin }) => {
  const denied = requireAdmin({ userId, isAdmin })
  if (denied) return denied

  let body: { title: string; slug?: string; excerpt?: string; content?: string; coverImage?: string; published?: boolean }
  try {
    body = await request.json()
  } catch {
    return jsonError('Invalid JSON body', 400)
  }

  if (!body.title) return jsonError('Title is required', 400)

  // Generate slug from title as base, then override if custom slug provided
  let slug: string = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  if (body.slug && body.slug.trim()) {
    slug = body.slug.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
  }

  // Check slug uniqueness
  const existing = await prisma.post.findUnique({ where: { slug } })
  if (existing) return jsonError('A post with this slug already exists', 409)

  const post = await prisma.post.create({
    data: {
      title: body.title,
      slug,
      excerpt: body.excerpt ?? '',
      content: body.content ?? '',
      coverImage: body.coverImage ?? '',
      published: body.published ?? false,
      authorId: userId,
    },
    include: { author: { select: { name: true, email: true } } },
  })

  return NextResponse.json(post, { status: 201 })
})
