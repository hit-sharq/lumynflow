import type { MetadataRoute } from 'next'

const BASE_URL = (process.env.SITE_URL || 'https://lumynflow.co.ke').replace(/\/$/, '')

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Keep authenticated app surfaces out of search engines.
        disallow: [
          '/dashboard',
          '/workflows',
          '/tasks',
          '/forms',
          '/submissions',
          '/customers',
          '/team',
          '/analytics',
          '/integrations',
          '/settings',
          '/billing',
          '/ai-assistant',
          '/templates',
          '/help',
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}
