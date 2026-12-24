import { phoneUrl } from '../lib/business';
import { Contact } from './contact';
import { WhatsAppIcon } from './whatsapp-icon';

export function PrimaryWhatsApp({ label, section, message, selection }: {
  label: string;
  section: string;
  message?: string;
  selection?: { event: 'service_selected'; slug: string };
}) {
  return <div className="actions primary-contact-actions">
    <div className="primary-contact">
      <Contact label={label} section={section} selection={selection}
        className="button primary primary-whatsapp" message={message}
        trailingIcon={<WhatsAppIcon />} />
      <p className="primary-contact-note">Presupuesto antes de reparar.</p>
    </div>
    {phoneUrl && <Contact label="Llamar a un técnico" section={section}
      channel="phone" className="button outline" />}
  </div>;
}
