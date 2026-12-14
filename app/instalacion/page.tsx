import { ServicePage, serviceMetadata } from '../../components/service-page';

export const metadata = serviceMetadata('instalacion',
  'Instalación y sustitución de calentadores en Medellín. Revisamos las condiciones de agua, gas, ventilación y compatibilidad del equipo con tu vivienda.');

export default function InstallationPage() {
  return <ServicePage slug="instalacion" introduction="Instalamos calentadores nuevos y sustituimos equipos existentes. Antes de empezar, revisamos las condiciones de la vivienda y los requisitos del modelo.">
    <section className="section shell split transparency">
      <div>
        <h2>¿Qué revisamos antes de instalar?</h2>
        <p>Estas condiciones ayudan a establecer si el equipo puede instalarse en el lugar previsto o si hacen falta adecuaciones.</p>
      </div>
      <ul>
        <li><strong>Suministro de agua.</strong> Revisamos las condiciones de presión y caudal requeridas por el equipo.</li>
        <li><strong>Instalación de gas.</strong> Si aplica, revisamos el suministro y su compatibilidad con el modelo.</li>
        <li><strong>Ventilación y evacuación de gases.</strong> Revisamos las condiciones del lugar y la salida de gases cuando el equipo la requiere.</li>
        <li><strong>Compatibilidad.</strong> Verificamos el espacio disponible, el tipo de calentador y sus requisitos de conexión.</li>
      </ul>
    </section>
  </ServicePage>;
}
