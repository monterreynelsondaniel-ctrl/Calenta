'use client';

import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { getConsent, setConsent, subscribeConsent } from '../lib/consent';

const getServerConsent = () => null;

export function AnalyticsLoader() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);

  return consent === 'granted' && <Script id="calenta-gtm"
    src="https://www.googletagmanager.com/gtm.js?id=GTM-5P6JPT2M"
    strategy="afterInteractive" />;
}

export function AnalyticsPreferences() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);

  const status = consent === 'granted' ? 'Analítica de Google permitida.'
    : consent === 'denied' ? 'Analítica de Google rechazada.'
    : 'Analítica de Google desactivada.';

  return <section className="analytics-preferences" aria-label="Preferencias de Google Analytics">
    <p aria-live="polite">{status}</p>
    <div className="actions">
      {consent !== 'granted' && <button type="button" className="button primary"
        disabled={consent === null} onClick={() => setConsent('granted')}>Aceptar analítica de Google</button>}
      {consent !== 'denied' && <button type="button" className="button outline"
        disabled={consent === null} onClick={() => setConsent('denied')}>
        {consent === 'granted' ? 'Revocar permiso' : 'Rechazar analítica de Google'}
      </button>}
    </div>
  </section>;
}
