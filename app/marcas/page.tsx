import { CommercialPage, commercialMetadata } from '../../components/commercial-page';
import { TrustBar } from '../../components/commercial-sections';
import { PrimaryWhatsApp } from '../../components/primary-whatsapp';
import { PhotoPanel } from '../../components/editorial';
import { attendedBrands, business } from '../../lib/business';

const heading = 'Servicio técnico multimarca de calentadores';

export const metadata = commercialMetadata('marcas', heading,
  'Diagnóstico, mantenimiento y reparación de calentadores Haceb, Bosch, Challenger, Clasic y Excel en Medellín y el Valle de Aburrá.');

export default function BrandsPage() {
  return <CommercialPage page="marcas">
    <section className="hero shell">
      <div>
        <h1>{heading}</h1>
        <p className="hero-copy">Diagnosticamos, mantenemos y reparamos calentadores de diferentes fabricantes. Revisamos la marca, el modelo y las características del equipo para definir qué servicio corresponde.</p>
        <div className="actions">
          <PrimaryWhatsApp label="Solicitar servicio técnico por WhatsApp" section="marcas"
            message="Hola, Calenta. Necesito servicio técnico para mi calentador. La marca es: " />
        </div>
      </div>
      <PhotoPanel photo={business.heroPhoto} subject="Técnico trabajando en un calentador" hero />
    </section>
    <TrustBar />
    <section className="section shell brands">
      <h2>Marcas que atendemos</h2>
      <ul>{attendedBrands.map(brand => <li key={brand.slug}>{brand.name}</li>)}</ul>
      <p>Si conoces el modelo de tu calentador, compártelo al escribirnos para que podamos orientar la revisión.</p>
    </section>
  </CommercialPage>;
}
