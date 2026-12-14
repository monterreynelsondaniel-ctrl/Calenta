import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { business, plannedPages } from '../lib/business';
import { PageNavigation } from './page-navigation';
import { FloatingWhatsApp, SiteFooter, SiteHeader } from './site-chrome';

type ComplementaryPage = 'marcas' | 'cobertura' | 'presupuesto';

export function commercialMetadata(
  page: ComplementaryPage, title: string, description: string,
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

export function CommercialPage({ page, children }: { page: ComplementaryPage; children: ReactNode }) {
  return <>
    <SiteHeader />
    <main id="contenido" tabIndex={-1}>{children}<PageNavigation page={page} /></main>
    <SiteFooter />
    <FloatingWhatsApp />
  </>;
}
