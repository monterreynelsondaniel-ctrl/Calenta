import { WhatsAppIcon } from './whatsapp-icon';
import { business, defaultMessage, plannedPages, phoneUrl, whatsappUrl } from '../lib/business';
import Link from 'next/link';
import { Contact } from './contact';
import { Logo } from './editorial';
import { MenuDisclosure } from './mobile-menu';

const hasWhatsApp = Boolean(whatsappUrl(defaultMessage));

const services = [plannedPages.reparacion, plannedPages.mantenimiento, plannedPages.instalacion];
const quote = plannedPages.presupuesto.path;

function ServiceLinks() {
  return <>{services.map(service => <Link key={service.path} href={service.path}>{service.name}</Link>)}</>;
}

export function SiteHeader() {
  return <>
    <a className="skip" href="#contenido">Ir al contenido</a>
    <header className="header">
      <div className="shell header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegación principal">
          <MenuDisclosure label="Servicios" className="desktop-services">
            <div className="navigation-panel">
              <ServiceLinks />
              <Link href={quote}>Solicitar presupuesto</Link>
            </div>
          </MenuDisclosure>
          <Link href={plannedPages.marcas.path}>Marcas</Link>
          <Link href={plannedPages.cobertura.path}>Cobertura</Link>
        </nav>
        <Contact className="button header-contact" label="Contacto" section="header" arrow />
        <MenuDisclosure label="Menú" className="mobile-menu">
          <nav className="navigation-panel" aria-label="Navegación móvil">
            <Link href="/">Inicio</Link>
            <ServiceLinks />
            <Link href={plannedPages.marcas.path}>Marcas</Link>
            <Link href={plannedPages.cobertura.path}>Cobertura</Link>
            <Link href={quote}>Solicitar presupuesto</Link>
            <Contact label="Contacto" section="header_movil" className="mobile-contact" />
          </nav>
        </MenuDisclosure>
      </div>
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className={`shell footer${hasWhatsApp ? ' footer-with-floating-contact' : ''}`}>
    <div><Logo /><p>Servicio técnico de calentadores de agua.<br /> Medellín y Valle de Aburrá.</p></div>
    <nav aria-label="Servicios en el pie de página"><h2>Servicios</h2><ServiceLinks /></nav>
    <nav aria-label="Información en el pie de página"><h2>Información</h2>
      <Link href={plannedPages.marcas.path}>Marcas atendidas</Link>
      <Link href={plannedPages.cobertura.path}>Cobertura</Link>
      <Link href={quote}>Solicitar presupuesto</Link>
    </nav>
    <div className="footer-contact"><h2>Contacto</h2>
      {hasWhatsApp && <Contact label="WhatsApp" section="footer" className="footer-link" />}
      {phoneUrl && <Contact label={business.phone} section="footer" channel="phone" className="footer-link" />}
      {business.hours.map(hour => <span key={hour}>{hour}</span>)}
      <Link href="/privacidad/">Privacidad y preferencias de analítica</Link>
      <span>{business.municipalities.map(place => place.name).join(' · ')}</span>
      {business.entity && <span>{business.entity.name}{business.entity.nit && ` · NIT ${business.entity.nit}`}</span>}
      {business.social.map(social => <a key={social.url} href={social.url}>{social.name}</a>)}
    </div>
  </footer>;
}

export function FloatingWhatsApp() {
  if (!hasWhatsApp) return null;
  return <Contact label="Consultar servicio por WhatsApp" section="floating_button" className="floating-whatsapp"
      icon={<><WhatsAppIcon size={28} /><span className="floating-whatsapp-text">Consultar servicio</span></>} />;
}
