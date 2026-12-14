import { ServicePage, serviceMetadata } from '../../components/service-page';

export const metadata = serviceMetadata('mantenimiento',
  'Mantenimiento preventivo de calentadores en Medellín. Consulta por limpieza de componentes, revisión del funcionamiento y detección temprana de fallas.');

export default function MaintenancePage() {
  return <ServicePage slug="mantenimiento" introduction="Revisamos el estado de tu calentador, limpiamos los componentes que correspondan y comprobamos cómo funciona el equipo.">
    <section className="section shell split transparency">
      <h2>¿Qué revisamos en el mantenimiento preventivo?</h2>
      <ul>
        <li>El estado de los componentes accesibles según el modelo.</li>
        <li>Qué componentes necesitan limpieza.</li>
        <li>El encendido y la estabilidad del funcionamiento.</li>
        <li>Señales de desgaste o de fallas que conviene atender a tiempo.</li>
      </ul>
    </section>
    <section className="process">
      <div className="section shell split">
        <h2>¿Cuándo conviene pedir una revisión?</h2>
        <p>Si el calentador tarda más en encender, el agua sale con cambios de temperatura o aparecen ruidos nuevos, cuéntanos cuándo ocurre. Esa información ayuda a evaluar si el equipo necesita mantenimiento o una reparación.</p>
      </div>
    </section>
  </ServicePage>;
}
