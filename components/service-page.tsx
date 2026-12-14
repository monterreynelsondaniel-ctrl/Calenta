import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { business, plannedPages } from '../lib/business';
import { CoverageSection, TrustBar } from './commercial-sections';
import { Contact } from './contact';
import { PhotoPanel } from './editorial';
import { FloatingWhatsApp, SiteFooter, SiteHeader } from './site-chrome';

type ServiceSlug = 'reparacion' | 'mantenimiento' | 'instalacion';

function getService(slug: ServiceSlug) {
  const service = business.services.find(entry => entry.slug === slug);
  if (!service) throw new Error(`Falta configurar el servicio: ${slug}`);
  return service;
}

export function serviceMetadata(slug: ServiceSlug, description: string): Metadata {
  const { name, path } = plannedPages[slug];
  const { photo } = getService(slug);
  const title = `${name} de calentadores en Medellín | Calenta`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, type: 'website', locale: 'es_CO', siteName: business.name,
      ...(photo && { images: [{ url: photo.src, alt: photo.alt, width: photo.width, height: photo.height }] }),
    },
  };
}

export function ServicePage({ slug, introduction, children }: {
  slug: ServiceSlug;
  introduction: string;
  children: ReactNode;
}) {
  const service = getService(slug);
  const action = `Solicitar ${service.name.toLowerCase()} por WhatsApp`;

  return <>
    <SiteHeader />
    <main id="contenido" tabIndex={-1}>
      <section className="hero shell">
        <div>
          <h1>{service.name} de calentadores en Medellín</h1>
          <p className="hero-copy">{introduction}</p>
          <div className="actions">
            <Contact label={action} section={slug}
              selection={{ event: 'service_selected', slug }}
              message={`Hola, Calenta. ${service.request} Mi municipio es: `}
              arrow />
          </div>
        </div>
        <PhotoPanel photo={service.photo} subject={`${service.name} de calentadores`} hero />
      </section>
      <TrustBar />
      {children}
      <CoverageSection />
    </main>
    <SiteFooter />
    <FloatingWhatsApp />
  </>;
}
