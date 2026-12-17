import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import prisma from '@/lib/db/prisma'
import { formatDate } from '@/lib/format'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug },
    select: { id: true, title: true, slug: true, excerpt: true, coverImage: true, createdAt: true, author: { select: { name: true } } },
  })

  if (!post) return { title: 'Not found' }

  return {
    title: `${post.title} | Lumyn Flow`,
    description: post.excerpt ?? `Read "${post.title}" on the Lumyn Flow blog.`,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt ?? undefined,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await prisma.post.findUnique({
    where: { slug },
    include: { author: { select: { name: true, email: true } } },
  })

  if (!post || !post.published) {
    notFound()
  }

  return (
    <main id="main-content" className="flex min-h-svh flex-col bg-background">
      <div className="px-4 pt-16 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-2xl">
          {post.coverImage && (
            <div className="mb-6 h-48 overflow-hidden rounded-xl">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          )}
          <time className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {formatDate(post.createdAt.toISOString())}
          </time>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mx-auto mt-3 max-w-xl text-lg text-muted-foreground">
              {post.excerpt}
            </p>
          )}
          <div className="mt-8 prose prose-lg max-w-none">
            <div
              className="prose-content"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
          <div className="mt-12 pt-8 border-t border-border/50 flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>By {post.author.name}</span>
            </div>
            <a href="/blog" className="text-sm text-brand hover:underline">
              ← Back to blog
            </a>
          </div>
        </article>
      </div>
    </main>
  )
}
