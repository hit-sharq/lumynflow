import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import prisma from '@/lib/db/prisma'
import { formatDate } from '@/lib/format'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog | Lumyn Flow',
  description:
    'Latest news, guides and updates from Lumyn Flow — workflow automation, business operations and team productivity.',
  alternates: { canonical: '/blog' },
  other: {
    'feed:rss': '/feed/rss',
  },
}

export default async function BlogPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
      createdAt: true,
      author: { select: { name: true } },
    },
  })

  return (
    <main id="main-content" className="flex min-h-svh flex-col bg-background">
      <div className="px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-primary">News & stories</p>
          <h1 className="mt-1 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            The Lumyn Flow blog
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-pretty text-muted-foreground">
            Product updates, automation guides and stories from teams using Lumyn Flow
            to run their operations.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {posts.length > 0 ? (
              posts.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-xl border border-border/50 bg-card p-6 hover:border-brand/50 transition-colors"
                >
                  {post.coverImage && (
                    <div className="mb-4 h-32 overflow-hidden rounded-lg">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <time className="text-xs text-muted-foreground">
                    {formatDate(post.createdAt.toISOString())}
                  </time>
                  <h2 className="mt-2 text-xl font-semibold group-hover:text-brand">
                    <a href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </a>
                  </h2>
                  {post.excerpt && (
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <span>By {post.author.name}</span>
                    <span>·</span>
                    <span>Read post</span>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-3 py-16 text-center text-muted-foreground">
                No posts yet. Stay tuned for updates.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
