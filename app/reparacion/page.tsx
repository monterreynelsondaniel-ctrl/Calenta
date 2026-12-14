import { ServicePage, serviceMetadata } from '../../components/service-page';

export const metadata = serviceMetadata('reparacion',
  'Servicio de reparación de calentadores en Medellín. Revisamos equipos que no encienden, no calientan, se apagan o presentan fugas de agua.');

const problems = [
  'Calentadores que no encienden.',
  'Calentadores que no calientan.',
  'Equipos que se apagan durante el uso.',
  'Fugas de agua.',
  'Temperatura inestable o insuficiente.',
  'Fallas hidráulicas y electrónicas.',
];

export default function RepairPage() {
  return <ServicePage slug="reparacion" introduction="Reparamos calentadores que no encienden, no calientan, se apagan o presentan fugas de agua. Servicio técnico a domicilio en Medellín y nuestras zonas de cobertura del Valle de Aburrá">
    <section className="section shell split transparency">
      <h2>¿Qué fallas atendemos?</h2>
      <ul>{problems.map(problem => <li key={problem}>{problem}</li>)}</ul>
    </section>
    <section className="process">
      <div className="section shell">
        <h2>Del diagnóstico a la reparación</h2>
        <ol>
          <li><span aria-hidden="true">01</span><h3>Diagnóstico</h3><p>Revisamos el equipo para identificar qué está causando la falla.</p></li>
          <li><span aria-hidden="true">02</span><h3>Presupuesto</h3><p>Te explicamos lo que encontramos y cuánto costaría repararlo.</p></li>
          <li><span aria-hidden="true">03</span><h3>Reparación</h3><p>Si autorizas el trabajo, realizamos la reparación y verificamos el funcionamiento.</p></li>
        </ol>
      </div>
    </section>
  </ServicePage>;
}
