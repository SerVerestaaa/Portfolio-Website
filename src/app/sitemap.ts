import { MetadataRoute } from 'next';
import { projectsData } from '@/data/projectsData';
import { notesData } from '@/data/notesData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jccamacho-cpe.vercel.app';

  const routes = [
    '',
    '/projects',
    '/about',
    '/skills',
    '/experience',
    '/education',
    '/resume',
    '/contact',
    '/notes',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const noteRoutes = notesData.map((note) => ({
    url: `${baseUrl}/notes/${note.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...projectRoutes, ...noteRoutes];
}
