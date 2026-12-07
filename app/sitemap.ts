import type { MetadataRoute } from 'next';
import { business } from '../lib/business';

export default function sitemap(): MetadataRoute.Sitemap {
  return business.siteUrl ? [{ url: new URL('/', business.siteUrl).href }] : [];
}
