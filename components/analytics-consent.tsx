'use client';

import Script from 'next/script';
import { useState, useSyncExternalStore } from 'react';
import { getConsent, setConsent, subscribeConsent } from '../lib/consent';

const getServerConsent = () => null;

export function AnalyticsConsent() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  const [editing, setEditing] = useState(false);
  if (consent === null) return null;

  const showChoices = consent === 'unset' || editing;

  return <>
    {consent === 'granted' && <Script id="calenta-gtm"
      src="https://www.googletagmanager.com/gtm.js?id=GTM-5P6JPT2M"
      strategy="afterInteractive" />}
    <section className="analytics-consent shell" aria-label="Preferencias de analítica">
      {showChoices ? <>
        <p>La analítica es opcional. Puedes cambiar tu elección durante esta sesión.</p>
        <div className="actions">
          <button type="button" className="button outline" onClick={() => {
            setConsent('denied');
            setEditing(false);
          }}>{consent === 'granted' ? 'Revocar consentimiento' : 'Rechazar analítica'}</button>
          {consent !== 'granted' && <button type="button" className="button primary" onClick={() => {
            setConsent('granted');
            setEditing(false);
          }}>Aceptar analítica</button>}
        </div>
      </> : <button type="button" className="button outline" onClick={() => setEditing(true)}>
        Preferencias de analítica
      </button>}
    </section>
  </>;
}
