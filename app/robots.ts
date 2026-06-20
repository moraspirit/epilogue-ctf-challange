import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      disallow: ['/internal-logs', '/portal-x7-admin', '/archive-backup', '/system-health'],
    },
    // In a real app we'd use the actual domain
    sitemap: 'https://epilogue26-ctf.local/sitemap.xml',
  }
}
