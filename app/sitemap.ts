import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { services } from '@/content/services';
import { caseStudies } from '@/content/case-studies';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.domain}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.domain}/services`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.domain}/case-studies`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${site.domain}/about`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${site.domain}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${site.domain}/services/${s.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const caseRoutes: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${site.domain}/case-studies/${c.slug}`,
    lastModified: new Date(c.datePublished),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...caseRoutes];
}
