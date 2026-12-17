import { NextResponse } from 'next/server'
import prisma from '@/lib/db/prisma'

const BASE_URL = (process.env.SITE_URL || 'https://lumynflow.co.ke').replace(/\/$/, '')

export const GET = async () => {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: 'desc' },
    take: 50,
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      content: true,
      createdAt: true,
      updatedAt: true,
      author: { select: { name: true, email: true } },
    },
  })

  const items = posts
    .map((post) => {
      const content = post.excerpt ?? post.content.slice(0, 300)
      return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${BASE_URL}/blog/${post.slug}</link>
      <guid isPermaLink="true">${BASE_URL}/blog/${post.slug}</guid>
      <pubDate>${new Date(post.createdAt).toUTCString()}</pubDate>
      <dc:creator><![CDATA[${post.author?.name ?? 'Lumyn Flow'}]]></dc:creator>
      <description><![CDATA[${content}]]></description>
    </item>`
    })
    .join('')

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Lumyn Flow Blog</title>
    <link>${BASE_URL}/blog</link>
    <description>Latest news, guides and updates from Lumyn Flow.</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <language>en</language>
    ${items}
  </channel>
</rss>`

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
