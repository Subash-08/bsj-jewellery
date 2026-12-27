import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/seo.config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/admin/login'],
        disallow: ['/checkout', '/account', '/admin', '/api/'],
      },
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot'],
        allow: ['/', '/admin/login'],
        disallow: ['/checkout', '/account', '/admin', '/api/'],
      },
    ],
    sitemap: `${SITE.domain}/sitemap.xml`,
    host: SITE.domain,
  }
}
