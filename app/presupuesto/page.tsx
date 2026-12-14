import { CommercialPage, commercialMetadata } from '../../components/commercial-page';
import { TrustBar } from '../../components/commercial-sections';
import { PrimaryWhatsApp } from '../../components/primary-whatsapp';
import { business } from '../../lib/business';
import styles from './steps.module.css';

const heading = 'Solicita un presupuesto para tu calentador';

export const metadata = commercialMetadata('presupuesto', heading,
  'Conoce cómo Calenta coordina la revisión técnica de tu calentador en Medellín y te presenta el presupuesto antes de realizar el servicio.');

const steps = [
  'Contacta con Calenta.',
  'Cuéntanos qué problema presenta tu calentador.',
  'Coordinamos la revisión técnica.',
  'Te presentamos el presupuesto.',
  'Realizamos el servicio una vez autorizado.',
];

export default function QuotePage() {
  return <CommercialPage page="presupuesto">
    <section className="hero shell">
      <div>
        <h1>{heading}</h1>
        <p className="hero-copy">El costo de una reparación depende de la falla, el modelo y el estado del equipo. Por eso revisamos tu calentador antes de darte un presupuesto. Tú decides si autorizas el trabajo.</p>
        {business.technicalVisitPrice && <p>Visita técnica: {business.technicalVisitPrice}.</p>}
        <div className="actions">
          <PrimaryWhatsApp label="Solicitar presupuesto por WhatsApp" section="presupuesto"
            message="Hola, Calenta. Quisiera solicitar un presupuesto para mi calentador. El problema que presenta es: " />
        </div>
      </div>
      <section aria-labelledby="pasos">
        <h2 id="pasos">Así coordinamos el servicio</h2>
        <ol className={styles.steps}>
          {steps.map(step => <li key={step}>{step}</li>)}
        </ol>
      </section>
    </section>
    <TrustBar />
  </CommercialPage>;
}
