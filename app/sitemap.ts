import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/metadata';

const routes = [
  '',
  '/about',
  '/consulting',
  '/privacy-policy',
  '/terms-and-conditions',
  '/websites',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: 'yearly',
    priority: 0.7,
  }));
}
