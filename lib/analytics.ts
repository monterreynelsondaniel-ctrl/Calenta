import { plannedPages } from './business';
import { getConsent } from './consent';

type EventName = 'whatsapp_click' | 'phone_click' | 'diagnosis_start' | 'diagnosis_complete'
  | 'service_selected' | 'coverage_selected' | 'contact_cta_click';

const commercialPaths = new Set<string>(['/', ...Object.values(plannedPages).map(page => page.path)]);

const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term'];

// Rellenar con identificadores de campaña aprobados. Los valores arbitrarios de la URL
// pueden contener datos personales y se descartan antes de escribir en dataLayer.
const approvedCampaignValues: Readonly<Record<string, readonly string[]>> = {};

const firstWhatsAppKey = 'calenta_first_whatsapp_recorded';
let firstWhatsAppRecorded = false;

function hasRecordedFirstWhatsApp() {
  try {
    return firstWhatsAppRecorded || sessionStorage.getItem(firstWhatsAppKey) === '1';
  } catch {
    return firstWhatsAppRecorded;
  }
}

export function track(event: EventName, section: string, fields: Record<string, string> = {}) {
  if (getConsent() !== 'granted' || !window.dataLayer) return false;
  const campaign: Record<string, string> = {};
  try {
    const incoming = new URLSearchParams(location.search);
    const saved = new URLSearchParams(sessionStorage.getItem('calenta_campaign') ?? '');
    for (const key of campaignKeys) {
      const value = incoming.get(key) ?? saved.get(key);
      if (value && approvedCampaignValues[key]?.includes(value)) campaign[key] = value;
    }
    if ([...incoming.keys()].some(key => campaignKeys.includes(key))) {
      sessionStorage.setItem('calenta_campaign', new URLSearchParams(campaign).toString());
    }
  } catch {
    // La navegación sigue disponible cuando el navegador restringe el almacenamiento.
  }
  try {
    const pagePath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
    const firstWhatsApp = event === 'whatsapp_click' && !hasRecordedFirstWhatsApp();
    window.dataLayer.push({
      ...campaign, ...fields, event, section,
      ...(commercialPaths.has(pagePath) && { page_path: pagePath }),
      ...(event === 'whatsapp_click' && {
        first_whatsapp_click_ms: firstWhatsApp ? Math.round(performance.now()) : null,
      }),
    });
    if (firstWhatsApp) {
      firstWhatsAppRecorded = true;
      try {
        sessionStorage.setItem(firstWhatsAppKey, '1');
      } catch {
        // La memoria de esta página evita repetir la medición.
      }
    }
    return true;
  } catch {
    // Una etiqueta de terceros no debe interrumpir el contacto.
    return false;
  }
}
