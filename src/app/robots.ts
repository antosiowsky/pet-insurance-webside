import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export const dynamic = 'force-static';

const DISALLOWED_PATHS = ['/wycena/', '/api/', '/placeholdery'];

const SOCIAL_PREVIEW_BOTS = ['facebookexternalhit', 'Facebot', 'Twitterbot', 'LinkedInBot', 'WhatsApp'];

export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) {
    return {
      rules: [
        ...SOCIAL_PREVIEW_BOTS.map((userAgent) => ({
          userAgent,
          allow: '/',
          disallow: DISALLOWED_PATHS,
        })),
        { userAgent: '*', disallow: '/' },
      ],
    };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: DISALLOWED_PATHS }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
