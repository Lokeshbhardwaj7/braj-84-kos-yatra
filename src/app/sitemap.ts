import { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { PLACE_GUIDES } from '@/data/places';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/route', '/about', '/book', '/policies'].map((r) => ({
    url: `${SITE.url}${r}`,
    lastModified: new Date(),
    changeFrequency: (r === '' || r === '/book' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
    priority: r === '' ? 1 : r === '/route' || r === '/book' ? 0.9 : 0.75,
  }));

  const placeRoutes = PLACE_GUIDES.map((p) => ({
    url: `${SITE.url}/places/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...placeRoutes];
}
