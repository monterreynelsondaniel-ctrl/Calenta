import Image from 'next/image';
import Link from 'next/link';
import { business, type Photo } from '../lib/business';

export function Logo() {
  return <Link href="/" className="logo" aria-label="Calenta, inicio">
    <Image src="/images/calenta.webp" alt="Calenta · Servicio técnico de calentadores"
      width={720} height={240} unoptimized />
  </Link>;
}

export function HeroCatalog() {
  const main = business.catalogPhoto;

  return <figure className="hero-catalog" aria-label="Fotos del servicio técnico de calentadores">
    <Image className="hero-catalog-main" src={main.src} alt={main.alt} width={main.width} height={main.height} preload />
    {business.catalogCompanions.map(photo => <Image key={photo.src}
      src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} />)}
  </figure>;
}

export function PhotoPanel({ photo, hero = false, subject }: { photo?: Photo | null; hero?: boolean; subject: string }) {
  return <figure className={`photo-panel ${hero ? 'hero-panel' : ''}`}>
    {photo ? <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
      sizes={hero ? '(max-width: 760px) 95vw, 48vw' : '(max-width: 760px) 95vw, 33vw'}
      preload={hero} style={{ objectPosition: photo.position }} /> :
      <figcaption className="photo-placeholder">
        <div className="photo-frame" aria-hidden="true"><span /><span /><span /><span /></div>
        <span className="photo-caption"><span>FOTOGRAFÍA PENDIENTE</span><strong>{subject}</strong></span>
      </figcaption>}
  </figure>;
}

export function RealWork() {
  if (!business.jobs.length) return null;
  return <section id="trabajos" className="section shell">
    <p className="kicker">Casos reales</p>
    <h2>Nuestro trabajo habla por nosotros.</h2>
    <div className="work-list">{business.jobs.map(job => <article key={job.id}>
      <h3>{job.brand} {job.model} · {job.municipality}</h3>
      <div className="comparison">{([['Antes', job.before], ['Después', job.after]] as const).map(([label, photo]) =>
        <figure key={label}>
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) 95vw, 50vw" />
          <figcaption>{label}</figcaption>
        </figure>)}</div>
      <dl><dt>Problema encontrado</dt><dd>{job.problem}</dd>
        <dt>Trabajo realizado</dt><dd>{job.work}</dd>
        <dt>Resultado</dt><dd>{job.outcome}</dd></dl>
    </article>)}</div>
  </section>;
}

export function Reviews() {
  if (!business.reviews.length) return null;
  return <section className="section shell">
    <p className="kicker">Reseñas de Google</p>
    <h2>La confianza se construye con cada servicio.</h2>
    <div className="work-list">{business.reviews.map(review => <article key={review.id}>
      <h3>{review.name}</h3>
      <p>{review.rating} de 5 · <time dateTime={review.date}>{review.date}</time></p>
      <blockquote>{review.comment}</blockquote>
      <a className="text-link" href={review.source}>Ver reseña en Google</a>
    </article>)}</div>
  </section>;
}
