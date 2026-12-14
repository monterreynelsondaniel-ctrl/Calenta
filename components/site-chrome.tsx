import { business, defaultMessage, phoneUrl, whatsappUrl } from '../lib/business';
import { Contact } from './contact';
import { Logo } from './editorial';
import { MobileMenu } from './mobile-menu';

const hasWhatsApp = Boolean(whatsappUrl(defaultMessage));

const navigation = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  ...(business.jobs.length ? [{ label: 'Nuestros trabajos', href: '#trabajos' }] : []),
  { label: 'Cobertura', href: '#cobertura' },
];

function NavLinks({ home }: { home: boolean }) {
  return <>{navigation.map(link => <a key={link.href} href={home ? link.href : `/${link.href}`}>{link.label}</a>)}</>;
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  return <>
    <a className="skip" href="#contenido">Ir al contenido</a>
    <header className="header">
      <div className="shell header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegación principal"><NavLinks home={home} /></nav>
        <Contact className="button header-contact" label="Contacto" section="header" arrow />
        <MobileMenu><NavLinks home={home} /><Contact label="Contacto" section="header_movil"
          className="mobile-contact" /></MobileMenu>
      </div>
    </header>
  </>;
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return <footer className={`shell footer${hasWhatsApp ? ' footer-with-floating-contact' : ''}`}>
      <div><Logo /><p>Servicio técnico de calentadores de agua.<br /> Medellín y Valle de Aburrá.</p></div>
      <nav aria-label="Servicios en el pie de página"><h2>Servicios</h2>
        {business.services.map(service => <a key={service.slug} href={`${home ? '' : '/'}#${service.slug}`}>{service.name}</a>)}
      </nav>
      <nav aria-label="Cobertura en el pie de página"><h2>Cobertura</h2>
        <a href={home ? '#cobertura' : '/#cobertura'}>{business.municipalities.map(place => place.name).join(' · ')}</a>
      </nav>
      <div className="footer-contact"><h2>Contacto</h2>
        {phoneUrl && <Contact label={business.phone} section="footer" channel="phone" className="footer-link" />}
        {hasWhatsApp && <Contact label="WhatsApp" section="footer" className="footer-link" />}
        {(!phoneUrl && !hasWhatsApp) && <a href={home ? '#contacto' : '/#contacto'}>Canales de atención</a>}
        {business.hours.map(hour => <span key={hour}>{hour}</span>)}
        <a href="/privacidad/">Privacidad y preferencias de analítica</a>
        {business.entity && <span>{business.entity.name}{business.entity.nit && ` · NIT ${business.entity.nit}`}</span>}
        {business.social.map(social => <a key={social.url} href={social.url}>{social.name}</a>)}
      </div>
    </footer>;
}

export function FloatingWhatsApp() {
  if (!hasWhatsApp) return null;
  return <Contact label="Abrir WhatsApp de Calenta" section="floating_button" className="floating-whatsapp"
      icon={<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.4-.2-3 .8.8-2.9-.2-.4a8.2 8.2 0 1 1 7 3.8Z" />
        <path d="M9.1 7.3c-.2-.5-.4-.5-.7-.5h-.5c-.3 0-.5.1-.7.3-.3.3-.8.9-.8 1.8 0 1 .7 2 1 2.4.2.3 1.6 2.6 4.1 3.8 2 1 2.6.8 3.2.7.6-.1 1.5-.7 1.7-1.3.2-.5.2-.9.1-1l-.5-.3-1.6-.8c-.4-.2-.6-.2-.8.1l-.8 1c-.2.2-.4.2-.7.1a6.9 6.9 0 0 1-3.3-2.9c-.2-.3 0-.5.2-.7l.5-.6c.2-.2.1-.4 0-.6l-.4-1.5Z" />
      </svg>} />;
}
