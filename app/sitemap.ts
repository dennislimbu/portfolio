import type { MetadataRoute } from 'next';
import { profile } from '@/lib/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: profile.siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${profile.siteUrl}/projects`, changeFrequency: 'weekly', priority: 0.8 },
  ];
}
