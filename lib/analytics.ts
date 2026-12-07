type EventName = 'whatsapp_click' | 'phone_click' | 'diagnosis_start' | 'diagnosis_complete'
  | 'service_selected' | 'coverage_selected' | 'contact_cta_click';

const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_id', 'utm_content', 'utm_term'];

// Rellenar con identificadores de campaña aprobados. Los valores arbitrarios de la URL
// pueden contener datos personales y se descartan antes de escribir en dataLayer.
const approvedCampaignValues: Readonly<Record<string, readonly string[]>> = {};

declare global {
  interface Window {
    dataLayer?: Record<string, string>[];
  }
}

export function track(event: EventName, section: string, fields: Record<string, string> = {}) {
  if (!window.dataLayer) return;
  try {
    if (sessionStorage.getItem('calenta_analytics_consent') !== 'granted') return;
    const incoming = new URLSearchParams(location.search);
    const saved = new URLSearchParams(sessionStorage.getItem('calenta_campaign') ?? '');
    const campaign: Record<string, string> = {};
    for (const key of campaignKeys) {
      const value = incoming.get(key) ?? saved.get(key);
      if (value && approvedCampaignValues[key]?.includes(value)) campaign[key] = value;
    }
    if ([...incoming.keys()].some(key => campaignKeys.includes(key))) {
      sessionStorage.setItem('calenta_campaign', new URLSearchParams(campaign).toString());
    }
    window.dataLayer.push({ event, section, ...campaign, ...fields });
  } catch {
    // La navegación sigue disponible cuando el navegador restringe el almacenamiento.
  }
}
