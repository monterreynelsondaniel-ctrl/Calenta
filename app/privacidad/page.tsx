import type { Metadata } from 'next';
import { AnalyticsPreferences } from '../../components/analytics-consent';
import { business } from '../../lib/business';

export const metadata: Metadata = {
  title: 'Privacidad y preferencias de analítica | Calenta',
  alternates: { canonical: '/privacidad/' },
};

export default function PrivacyPage() {
  return <main className="shell section privacy">
    {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Regresa al sitio con el permiso aplicado desde la carga. */}
    <a href="/">Volver a Calenta</a>
    <h1>Privacidad y preferencias de analítica</h1>
    <p>Cuando está habilitado, Cloudflare Web Analytics mide visitas al sitio sin cookies de seguimiento.
      Calenta también cuenta los clics en WhatsApp y en su teléfono en totales diarios.
      Estos contadores guardan únicamente el día, el canal y el total de clics.</p>
    <p>Google Tag Manager y Google Analytics son opcionales. Si aceptas, Google puede usar cookies de
      analítica para medir visitas e interacciones. Tu elección se guarda durante esta sesión y puedes
      revocarla en cualquier momento desde esta página.</p>
    {business.privacyUrl && <p><a href={business.privacyUrl}>Política de privacidad de Calenta</a></p>}
    <AnalyticsPreferences />
  </main>;
}
