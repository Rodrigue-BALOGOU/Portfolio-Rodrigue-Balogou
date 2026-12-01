import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://rodrigue-balogou.github.io/Portfolio-Rodrigue-Balogou';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/cv',
    '/projects/active-directory',
    '/projects/pfsense-architecture',
    '/projects/ad-segmented',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date('2026-11-30'),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }));
}
