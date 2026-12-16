import type { MetadataRoute } from 'next'

const BASE_URL = (process.env.SITE_URL || 'https://lumynflow.co.ke').replace(/\/$/, '')

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, priority: 1, changeFrequency: 'weekly', lastModified: new Date() },
    { url: `${BASE_URL}/pricing`, priority: 0.9, changeFrequency: 'monthly', lastModified: new Date() },
    { url: `${BASE_URL}/sign-up`, priority: 0.8, changeFrequency: 'monthly', lastModified: new Date() },
    { url: `${BASE_URL}/sign-in`, priority: 0.3, changeFrequency: 'yearly', lastModified: new Date() },
    { url: `${BASE_URL}/privacy`, priority: 0.2, changeFrequency: 'yearly', lastModified: new Date() },
    { url: `${BASE_URL}/terms`, priority: 0.2, changeFrequency: 'yearly', lastModified: new Date() },
  ]

  return staticRoutes
}
