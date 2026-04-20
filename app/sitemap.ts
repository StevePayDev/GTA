import type { MetadataRoute } from 'next';
import { getAllEntities } from '@/lib/data/repository';
import { entityHref } from '@/lib/utils';

const SITE = 'https://gta6atlas.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, priority: 1.0, changeFrequency: 'daily' },
    { url: `${SITE}/map`, priority: 0.9, changeFrequency: 'daily' },
    { url: `${SITE}/locations`, priority: 0.8, changeFrequency: 'daily' },
    { url: `${SITE}/vehicles`, priority: 0.8, changeFrequency: 'daily' },
    { url: `${SITE}/weapons`, priority: 0.8, changeFrequency: 'daily' },
    { url: `${SITE}/characters`, priority: 0.8, changeFrequency: 'daily' },
    { url: `${SITE}/activities`, priority: 0.8, changeFrequency: 'daily' },
  ];

  const entityRoutes: MetadataRoute.Sitemap = getAllEntities().map((e) => ({
    url: `${SITE}${entityHref(e.type, e.slug)}`,
    lastModified: e.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...entityRoutes];
}
