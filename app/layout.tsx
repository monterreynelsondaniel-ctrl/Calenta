import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import './globals.css';
import { AnalyticsConsent } from '../components/analytics-consent';
import { business } from '../lib/business';

const title = 'Reparación de calentadores en Medellín | Calenta';
const description = 'Servicio técnico especializado en reparación, mantenimiento e instalación de calentadores de agua en Medellín y el Valle de Aburrá. Consulta disponibilidad.';

export const metadata: Metadata = {
  title, description,
  ...(business.siteUrl && { metadataBase: new URL(business.siteUrl), alternates: { canonical: '/' } }),
  openGraph: {
    title, description, type: 'website', locale: 'es_CO', siteName: business.name,
    ...(business.siteUrl && { url: '/', images: [{ url: '/images/calenta.webp', width: 720, height: 240, alt: 'Calenta' }] }),
  },
  robots: { index: Boolean(business.siteUrl.includes('://')), follow: Boolean(business.siteUrl) },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="es-CO"><body>{children}<AnalyticsConsent /></body></html>;
}
