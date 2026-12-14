import { business } from '../lib/business';
import { Contact } from './contact';

export function TrustBar() {
  const benefits = business.benefits.filter(benefit => benefit.confirmed);
  if (!benefits.length) return null;
  return <div className="trust"><ul className="shell">
        {benefits.map(benefit => <li key={benefit.label}><span aria-hidden="true">✓</span>{benefit.label}</li>)}
      </ul></div>;
}

export function CoverageSection() {
  return <section className="coverage" id="cobertura">
        <div className="section shell split">
          <div><p className="kicker">Medellín y Valle de Aburrá</p><h2>Estamos cerca de ti.</h2>
            <p>Consulta disponibilidad en tu municipio.</p></div>
          <ul>{business.municipalities.map(place => <li key={place.slug}>
            <Contact label={place.name} section="cobertura" className="coverage-link"
              message={`Hola, Calenta. Estoy en ${place.name}. ¿Tienen disponibilidad para revisar mi calentador?`}
              selection={{ event: 'coverage_selected', slug: place.slug }} arrow />
          </li>)}</ul>
        </div>
      </section>;
}
