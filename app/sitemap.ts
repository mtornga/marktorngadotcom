import type { MetadataRoute } from 'next';
import { getAllNotes, getAllPosts, getAllProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/stl-ai`, lastModified: now, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${SITE_URL}/roving-ward`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/county`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${SITE_URL}/posts`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/portfolio`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/resume`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    {
      url: `${SITE_URL}/aitinkerersagentmail`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/aitinkerersreadthisforme`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ];

  const noteRoutes: MetadataRoute.Sitemap = getAllNotes().map((note) => ({
    url: `${SITE_URL}/posts/${note.slug}`,
    lastModified: new Date(note.frontmatter.date || now),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.date || now),
    changeFrequency: 'yearly',
    priority: 0.8,
  }));

  const projectRoutes: MetadataRoute.Sitemap = getAllProjects()
    .filter((p) => p.slug !== 'deeraitrackingresponse')
    .map((project) => ({
      url: `${SITE_URL}/portfolio/${project.slug}`,
      lastModified: new Date(project.frontmatter.date || now),
      changeFrequency: 'yearly',
      priority: 0.65,
    }));

  return [...staticRoutes, ...noteRoutes, ...postRoutes, ...projectRoutes];
}
