import { Contact } from '../components/contact';
import { Logo, PhotoPanel, RealWork, Reviews } from '../components/editorial';
import { MobileMenu } from '../components/mobile-menu';
import { Selector } from '../components/selector';
import { attendedBrands, business, phoneUrl, whatsappUrl, defaultMessage } from '../lib/business';

const steps = [
  'Cuéntanos qué sucede.',
  'Revisamos tu calentador.',
  'Te explicamos la falla y el presupuesto.',
  'Realizamos el servicio autorizado y verificamos el funcionamiento.',
];

const faqs = [
  ['¿Cuánto cuesta reparar un calentador?', 'Depende de la falla, el modelo y los repuestos que se necesiten. Si aplica un costo de diagnóstico, te lo informamos antes de la revisión.'],
  ['¿Qué marcas atienden?', attendedBrands.length
    ? `Atendemos equipos de ${attendedBrands.map(brand => brand.name).join(', ')}. Comparte el modelo para consultar disponibilidad.`
    : 'Indícanos la marca y, si lo conoces, el modelo de tu equipo para confirmar si podemos atenderlo.'],
  ['¿Realizan servicios a domicilio?', 'Consulta si podemos programar una visita en tu municipio. Encontrarás las zonas previstas en la sección de cobertura.'],
  ['¿Es mejor reparar o cambiar mi calentador?', 'Depende del estado del equipo, el costo de la reparación y la disponibilidad de repuestos. La revisión ayuda a evaluar las opciones antes de decidir.'],
  ['¿Qué incluye el mantenimiento?', 'La revisión y limpieza de los componentes que correspondan al modelo y al estado del equipo. El alcance se aclara antes de autorizar el servicio.'],
  ['¿Ofrecen garantía?', business.warranty || 'Las condiciones de garantía dependen del trabajo realizado. Consulta cuáles aplican antes de autorizar el servicio.'],
  ['¿Cómo puedo solicitar una visita?', 'Usa el selector para contarnos qué sucede. Puedes agregar la marca y el municipio para consultar disponibilidad por WhatsApp cuando el canal esté habilitado.'],
];

const navigation = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo trabajamos', href: '#proceso' },
  ...(business.jobs.length ? [{ label: 'Nuestros trabajos', href: '#trabajos' }] : []),
  { label: 'Cobertura', href: '#cobertura' },
];

function NavLinks() {
  return <>{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</>;
}

function StructuredData() {
  if (!business.siteUrl || !business.entity || !phoneUrl) return null;
  const provider = {
    '@type': 'LocalBusiness', '@id': `${business.siteUrl}#calenta`,
    name: business.name, legalName: business.entity.name, url: business.siteUrl,
    telephone: business.phone, areaServed: business.municipalities.map(place => place.name),
  };
  const services = business.services.map(service => ({
    '@type': 'Service', name: `${service.name} de calentadores de agua`,
    description: service.description, provider: { '@id': provider['@id'] }, areaServed: provider.areaServed,
  }));
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [provider, ...services] });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />;
}

export default function Home() {
  const benefits = business.benefits.filter(benefit => benefit.confirmed);
  const hasWhatsApp = Boolean(whatsappUrl(defaultMessage));

  return <>
    <a className="skip" href="#contenido">Ir al contenido</a>
    <header className="header">
      <div className="shell header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegación principal"><NavLinks /></nav>
        <Contact className="button header-contact" label="Contacto" section="header" channel="selector" arrow />
        <MobileMenu><NavLinks /><Contact label="Contacto" section="header_movil"
          channel="selector" className="mobile-contact" /></MobileMenu>
      </div>
    </header>
    <main id="contenido" tabIndex={-1}>
      <section className="shell hero">
        <div>
          <p className="kicker">Servicio técnico especializado · Medellín</p>
          <h1>¿Tu calentador dejó de funcionar?</h1>
          <p className="hero-copy">Reparamos, instalamos y realizamos mantenimiento de calentadores de agua. Te ayudamos a encontrar la solución adecuada para tu equipo.</p>
          <div className="actions">
            <Contact label="Solicitar servicio" section="hero" channel="selector" arrow />
            <Contact label="Llamar a un técnico" section="hero" channel="phone" className="button outline" />
          </div>
          <a className="availability" href="#cobertura">Consulta disponibilidad en tu zona.</a>
        </div>
        <PhotoPanel photo={business.heroPhoto} subject="Técnico revisando un calentador de paso" hero />
      </section>

      {benefits.length > 0 && <div className="trust"><ul className="shell">
        {benefits.map(benefit => <li key={benefit.label}><span aria-hidden="true">✓</span>{benefit.label}</li>)}
      </ul></div>}

      <section className="selector-section" id="selector">
        <div className="section shell split">
          <div>
            <p className="kicker">Solicitud de servicio</p>
            <h2>¿Qué le pasa a tu calentador?</h2>
            <p>Cuéntanos qué está sucediendo con tu equipo.</p>
          </div>
          <Selector />
        </div>
      </section>

      <section id="servicios" className="section shell">
        <p className="kicker">Servicios</p>
        <h2>Todo lo que tu calentador necesita.</h2>
        <div className="services">{business.services.map(service => <article id={service.slug} key={service.slug}>
          <PhotoPanel photo={service.photo} subject={service.name + ' de calentadores'} />
          <h3>{service.name}</h3><p>{service.description}</p>
          <Contact label={service.action} section="servicios" message={`Hola, Calenta. ${service.request}`}
            selection={{ event: 'service_selected', slug: service.slug }} className="text-link" arrow />
        </article>)}</div>
      </section>

      <section id="proceso" className="process">
        <div className="section shell">
          <p className="kicker">Cómo trabajamos</p>
          <h2>Primero encontramos la falla.<br /> Después, tú decides.</h2>
          <ol>{steps.map((step, index) => <li key={step}>
            <span aria-hidden="true">0{index + 1}</span><p>{step}</p>
          </li>)}</ol>
        </div>
      </section>

      <RealWork />
      {attendedBrands.length > 0 && <section className="section shell brands">
        <p className="kicker">Marcas atendidas</p>
        <h2>Conocemos diferentes marcas y tecnologías.</h2>
        <ul>{attendedBrands.map(brand => <li key={brand.slug}>{brand.name}</li>)}</ul>
      </section>}
      <Reviews />

      <section className="section shell split transparency">
        <div><p className="kicker">Presupuesto y garantía</p><h2>Sin reparaciones que no hayas autorizado.</h2></div>
        <div>
          <ul>
            <li>El costo depende de la falla y del modelo.</li>
            <li>Te informamos el costo de diagnóstico cuando aplique.</li>
            <li>Conoces el presupuesto antes de autorizar la reparación.</li>
            <li>{business.warranty || 'Las condiciones de garantía dependen del trabajo realizado.'}</li>
          </ul>
          {business.prices.length > 0 && <dl>{business.prices.map(price =>
            <div key={price.label}><dt>{price.label}</dt><dd>{price.amount}</dd></div>
          )}</dl>}
        </div>
      </section>

      <section className="coverage" id="cobertura">
        <div className="section shell split">
          <div><p className="kicker">Medellín y Valle de Aburrá</p><h2>Estamos cerca de ti.</h2>
            <p>Consulta disponibilidad en tu municipio.</p></div>
          <ul>{business.municipalities.map(place => <li key={place.slug}>
            <Contact label={place.name} section="cobertura" className="coverage-link"
              message={`Hola, Calenta. Estoy en ${place.name}. ¿Tienen disponibilidad para revisar mi calentador?`}
              selection={{ event: 'coverage_selected', slug: place.slug }} arrow />
          </li>)}</ul>
        </div>
      </section>

      <section className="section shell split">
        <div><p className="kicker">Preguntas frecuentes</p><h2>Antes de solicitar una visita.</h2></div>
        <div className="faq">{faqs.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary><p>{answer}</p>
        </details>)}</div>
      </section>

      <section className="closing" id="contacto">
        <div className="section shell split">
          <div><h2>Volvamos a tener agua caliente.</h2>
            <p>Cuéntanos qué sucede con tu calentador y coordinemos el siguiente paso.</p></div>
          <div><div className="actions">
            <Contact label="Hablar por WhatsApp" section="cierre" arrow />
            <Contact label="Llamar" section="cierre" channel="phone" className="button outline" />
          </div>
          {(!hasWhatsApp || !phoneUrl) && <p id="contacto-pendiente" tabIndex={-1} className="contact-notice">
            {!hasWhatsApp && !phoneUrl ? 'Los canales de contacto aún no están habilitados.'
              : !hasWhatsApp ? 'WhatsApp aún no está habilitado.' : 'La línea telefónica aún no está habilitada.'}
          </p>}</div>
        </div>
      </section>
    </main>
    <footer className="shell footer">
      <div><Logo /><p>Servicio técnico de calentadores de agua.<br /> Medellín y Valle de Aburrá.</p></div>
      <nav aria-label="Servicios en el pie de página"><h2>Servicios</h2>
        {business.services.map(service => <a key={service.slug} href={`#${service.slug}`}>{service.name}</a>)}
      </nav>
      <nav aria-label="Cobertura en el pie de página"><h2>Cobertura</h2>
        <a href="#cobertura">{business.municipalities.map(place => place.name).join(' · ')}</a>
      </nav>
      <div className="footer-contact"><h2>Contacto</h2>
        {phoneUrl && <Contact label={business.phone} section="footer" channel="phone" className="footer-link" />}
        {hasWhatsApp && <Contact label="WhatsApp" section="footer" className="footer-link" />}
        {(!phoneUrl && !hasWhatsApp) && <a href="#contacto">Canales de atención</a>}
        {business.hours.map(hour => <span key={hour}>{hour}</span>)}
        {business.privacyUrl && <a href={business.privacyUrl}>Política de privacidad</a>}
        {business.entity && <span>{business.entity.name}{business.entity.nit && ` · NIT ${business.entity.nit}`}</span>}
        {business.social.map(social => <a key={social.url} href={social.url}>{social.name}</a>)}
      </div>
    </footer>
    <StructuredData />
  </>;
}
