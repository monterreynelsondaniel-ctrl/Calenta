import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { business, plannedPages } from '../lib/business';
import { FloatingWhatsApp, SiteFooter, SiteHeader } from './site-chrome';

export function commercialMetadata(
  page: 'marcas' | 'cobertura' | 'presupuesto', title: string, description: string,
): Metadata {
  const url = plannedPages[page].path;
  const siteTitle = `${title} | ${business.name}`;

  return {
    title: siteTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: siteTitle, description, url, locale: 'es_CO', siteName: business.name, type: 'website',
      images: [{ url: '/images/calenta.webp', width: 720, height: 240, alt: business.name }],
    },
  };
}

export function CommercialPage({ children }: { children: ReactNode }) {
  return <>
    <SiteHeader />
    <main id="contenido" tabIndex={-1}>{children}</main>
    <SiteFooter />
    <FloatingWhatsApp />
  </>;
}
