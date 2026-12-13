const consentKey = 'calenta_analytics_consent_v2';
const changed = 'calenta:consent';
type Decision = 'granted' | 'denied';
type Preference = Decision | 'unset';
let preference: Preference | null = null;
let containerStarted = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function consentCommand(command: 'default' | 'update', analytics: Decision) {
  const settings = {
    analytics_storage: analytics,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };

  // Google lee los comandos de consentimiento en el formato de argumentos de gtag().
  function gtag(..._args: ['consent', typeof command, typeof settings]) {
    void _args;
    // eslint-disable-next-line prefer-rest-params -- El protocolo de gtag usa IArguments.
    (window.dataLayer ??= []).push(arguments);
  }
  gtag('consent', command, settings);
}

function initializeConsent() {
  if (preference !== null) return;
  consentCommand('default', 'denied');
  let stored: string | null = null;
  try {
    stored = sessionStorage.getItem(consentKey);
  } catch {
    // Si el almacenamiento está bloqueado, la elección se mantiene en esta página.
  }
  preference = stored === 'granted' || stored === 'denied' ? stored : 'unset';
  if (preference === 'granted') enableAnalytics();
}

function enableAnalytics() {
  consentCommand('update', 'granted');
  if (containerStarted) return;
  containerStarted = true;
  window.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
}

export function getConsent() {
  return preference;
}

export function subscribeConsent(onChange: () => void) {
  initializeConsent();
  window.addEventListener(changed, onChange);
  return () => window.removeEventListener(changed, onChange);
}

export function setConsent(decision: Decision) {
  initializeConsent();
  if (preference === decision) return;
  const revoke = preference === 'granted' && decision === 'denied';
  preference = decision;
  let reload = revoke;
  try {
    sessionStorage.setItem(consentKey, decision);
  } catch {
    if (revoke) {
      // Evita reiniciar la página si una preferencia concedida podría restaurarse.
      try {
        sessionStorage.removeItem(consentKey);
      } catch {
        reload = false;
      }
    }
  }
  try {
    if (decision === 'granted') enableAnalytics();
    else consentCommand('update', 'denied');
  } finally {
    window.dispatchEvent(new Event(changed));
    // Quitar la etiqueta script no detiene un contenedor que ya se ejecutó.
    if (reload) window.location.reload();
  }
}
