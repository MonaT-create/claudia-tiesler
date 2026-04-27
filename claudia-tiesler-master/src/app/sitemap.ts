import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.koerper-seele-gesundheit.com';

  const routes = [
    '',
    '/ueber-mich',
    '/kontakt',
    '/impressum',
    '/datenschutz',
  ];

  const staticPages = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  })) as MetadataRoute.Sitemap;

  return staticPages;
}
