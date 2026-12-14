import { CommercialPage, commercialMetadata } from '../../components/commercial-page';
import { Contact } from '../../components/contact';
import { PrimaryWhatsApp } from '../../components/primary-whatsapp';
import { business } from '../../lib/business';

const heading = 'Servicio técnico de calentadores en Medellín y el Valle de Aburrá';

export const metadata = commercialMetadata('cobertura', heading,
  'Consulta disponibilidad de servicio técnico a domicilio para calentadores en Medellín, Envigado, Itagüí, Sabaneta y La Estrella.');

export default function CoveragePage() {
  return <CommercialPage page="cobertura">
    <div className="hero shell">
      <div>
        <h1>{heading}</h1>
        <p className="hero-copy">Atendemos calentadores a domicilio exclusivamente en los municipios de nuestra cobertura local. Comparte tu municipio y barrio para consultar disponibilidad.</p>
        <div className="actions">
          <PrimaryWhatsApp label="Consultar disponibilidad en mi zona" section="cobertura"
            message={'Hola, Calenta. Quisiera consultar disponibilidad para un servicio a domicilio.'} />
        </div>
      </div>
      <section className="coverage transparency" aria-labelledby="zonas">
        <h2 id="zonas">Municipios que atendemos</h2>
        <ul>{business.municipalities.map(place => <li key={place.slug}>
          <Contact label={place.name} section="cobertura" className="coverage-link"
            message={`Hola, Calenta. Quisiera consultar disponibilidad para un servicio a domicilio.\nMunicipio: ${place.name}\nBarrio: `}
            selection={{ event: 'coverage_selected', slug: place.slug }} arrow />
        </li>)}</ul>
      </section>
    </div>
  </CommercialPage>;
}
