import type { MetadataRoute } from 'next';
import { business, plannedPages } from '../lib/business';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!business.siteUrl) return [];
  const paths = [
    '/', plannedPages.reparacion.path, plannedPages.mantenimiento.path, plannedPages.instalacion.path,
    plannedPages.marcas.path, plannedPages.cobertura.path, plannedPages.presupuesto.path,
    '/privacidad/',
  ];
  return paths.map(path => ({ url: new URL(path, business.siteUrl).href }));
}
