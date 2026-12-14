import { Contact } from './contact';
import { WhatsAppIcon } from './whatsapp-icon';

export function PrimaryWhatsApp({ label, section, message, selection }: {
  label: string;
  section: string;
  message: string;
  selection?: { event: 'service_selected'; slug: string };
}) {
  return <Contact label={label} section={section} selection={selection}
    className="button primary primary-whatsapp"
    message={`${message.trimEnd()}\nMunicipio: \nBarrio: `}
    trailingIcon={<WhatsAppIcon />} />;
}
