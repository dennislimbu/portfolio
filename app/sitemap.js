import { profile } from '@/lib/data';

export default function sitemap() {
  return [
    { url: profile.siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${profile.siteUrl}/projects`, changeFrequency: 'weekly', priority: 0.8 },
  ];
}
