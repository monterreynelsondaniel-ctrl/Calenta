import { Contact } from '../components/contact';
import Link from 'next/link';
import type { Metadata } from 'next';
import { CoverageSection, TrustBar } from '../components/commercial-sections';
import { PhotoPanel, RealWork, Reviews } from '../components/editorial';
import { FloatingWhatsApp, SiteFooter, SiteHeader } from '../components/site-chrome';
import { Selector } from '../components/selector';
import { attendedBrands, business, phoneUrl, whatsappUrl, defaultMessage } from '../lib/business';

export const metadata: Metadata = { alternates: { canonical: '/' } };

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
  ['¿Cómo puedo solicitar una visita?', 'Escríbenos por WhatsApp para coordinar tu visita. Si quieres, usa el diagnóstico opcional para compartir lo que le pasa a tu calentador.'],
];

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
  const hasWhatsApp = Boolean(whatsappUrl(defaultMessage));

  return <>
    <SiteHeader />
    <main id="contenido" tabIndex={-1}>
      <section className="shell hero">
        <div>
          <h1>Reparación de calentadores en Medellín</h1>
          <p className="hero-copy">Servicio técnico a domicilio. Reparamos calentadores que no encienden, no calientan, se apagan o presentan fugas de agua.</p>
          <div className="actions">
            <Contact label="Solicitar técnico por WhatsApp" section="hero" arrow />
            <Contact label="Llamar a un técnico" section="hero" channel="phone" className="button outline" />
          </div>
          <Contact label="Usar el diagnóstico opcional" section="hero" channel="selector" className="availability" />
        </div>
        <PhotoPanel photo={business.heroPhoto} subject="Técnico revisando un calentador de paso" hero />
      </section>

      <TrustBar />

      <section id="servicios" className="section shell">
        <p className="kicker">Servicios</p>
        <h2>Todo lo que tu calentador necesita.</h2>
        <div className="services">{business.services.map(service => <article id={service.slug} key={service.slug}>
          <PhotoPanel photo={service.photo} subject={service.name + ' de calentadores'} />
          <h3>{service.name}</h3><p>{service.description}</p>
          <Contact label={service.action} section="servicios" message={`Hola, Calenta. ${service.request}`}
            selection={{ event: 'service_selected', slug: service.slug }} className="text-link" arrow />
          <Link className="service-detail-link" href={`/${service.slug}/`}
            aria-label={`Conocer el servicio de ${service.name.toLowerCase()}`}>Conocer el servicio</Link>
        </article>)}</div>
      </section>

      {attendedBrands.length > 0 && <section className="section shell brands">
        <h2>Trabajamos con diferentes marcas de calentadores</h2>
        <ul>{attendedBrands.map(brand => <li key={brand.slug}>{brand.name}</li>)}</ul>
      </section>}

      <section className="selector-section" id="selector">
        <div className="section shell split">
          <div>
            <p className="kicker">Diagnóstico opcional</p>
            <h2>¿Qué le pasa a tu calentador?</h2>
            <p>Cuéntanos qué está sucediendo con tu equipo.</p>
          </div>
          <Selector />
        </div>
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
          {(business.technicalVisitPrice || business.prices.length > 0) && <dl>
            {business.technicalVisitPrice && <div><dt>Visita técnica</dt><dd>{business.technicalVisitPrice}</dd></div>}
            {business.prices.map(price =>
              <div key={price.label}><dt>{price.label}</dt><dd>{price.amount}</dd></div>
            )}
          </dl>}
        </div>
      </section>

      <CoverageSection />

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
    <SiteFooter />
    <FloatingWhatsApp />
    <StructuredData />
  </>;
}
