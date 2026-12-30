import type { MetadataRoute } from 'next';
import { articles } from '@/lib/articles';
import { industries } from '@/lib/industries';

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  if (!configuredOrigin) return [];

  const publicPages = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: 'dpp', priority: 0.95, changeFrequency: 'monthly' as const },
    { path: 'platform', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: 'services', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: 'industries', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: 'how-it-works', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: 'about', priority: 0.55, changeFrequency: 'yearly' as const },
    { path: 'pricing', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: 'contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: 'resources', priority: 0.75, changeFrequency: 'weekly' as const },
    { path: 'trust', priority: 0.65, changeFrequency: 'monthly' as const },
    { path: 'regulatory-timeline', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: 'solutions/manufacturers', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: 'solutions/brands', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: 'solutions/suppliers', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: 'compare/spreadsheets', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: 'dpp-readiness-checklist', priority: 0.75, changeFrequency: 'monthly' as const },
  ];

  return [
    ...publicPages.map(page => ({
      url: page.path ? `${configuredOrigin}/${page.path}` : configuredOrigin,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...industries.map(industry => ({
      url: `${configuredOrigin}/industries/${industry.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...articles.map(article => ({
      url: `${configuredOrigin}/resources/${article.slug}`,
      lastModified: new Date(article.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  ];
}
