import type { MetadataRoute } from 'next'
import prisma from '@/lib/db/prisma'

const BASE_URL = (process.env.SITE_URL || 'https://lumynflow.co.ke').replace(/\/$/, '')

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, priority: 1, changeFrequency: 'weekly', lastModified: new Date() },
    { url: `${BASE_URL}/pricing`, priority: 0.9, changeFrequency: 'monthly', lastModified: new Date() },
    { url: `${BASE_URL}/sign-up`, priority: 0.8, changeFrequency: 'monthly', lastModified: new Date() },
    { url: `${BASE_URL}/sign-in`, priority: 0.3, changeFrequency: 'yearly', lastModified: new Date() },
    { url: `${BASE_URL}/privacy`, priority: 0.2, changeFrequency: 'yearly', lastModified: new Date() },
    { url: `${BASE_URL}/terms`, priority: 0.2, changeFrequency: 'yearly', lastModified: new Date() },
  ]

  // Public form submission pages — indexed so submitted forms are discoverable
  let formRoutes: MetadataRoute.Sitemap = []
  try {
    const forms = await prisma.form.findMany({
      where: { status: 'open' },
      select: { slug: true, createdAt: true },
    })
    formRoutes = forms.map((form) => ({
      url: `${BASE_URL}/f/${form.slug}`,
      priority: 0.6,
      changeFrequency: 'weekly' as const,
      lastModified: new Date(form.createdAt),
    }))
  } catch {
    // Database not ready yet (e.g., first deploy) — skip dynamic routes
  }

  return [...staticRoutes, ...formRoutes]
}
