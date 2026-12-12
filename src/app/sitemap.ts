import type { MetadataRoute } from 'next';
import { projects } from '@/lib/data';

const BASE_URL = 'https://nx-profiler-nine.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/portafolio`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/nosotros`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cronograma`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/portafolio/${project.id}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: project.category === 'solucion' ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
