import Link from 'next/link';
import { business, plannedPages } from '../lib/business';

type PageKey = keyof typeof plannedPages;

const related = {
  reparacion: ['mantenimiento', 'marcas', 'presupuesto'],
  mantenimiento: ['reparacion', 'presupuesto'],
  instalacion: ['cobertura', 'presupuesto'],
  marcas: ['reparacion', 'mantenimiento'],
  cobertura: ['reparacion', 'mantenimiento', 'instalacion'],
  presupuesto: ['reparacion', 'mantenimiento', 'instalacion'],
} as const satisfies Record<PageKey, readonly PageKey[]>;

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export function PageNavigation({ page }: { page: PageKey }) {
  const current = plannedPages[page];

  return <div className="shell page-navigation">
    <nav aria-label="Enlaces relacionados">
      <ul>{related[page].map(key => <li key={key}>
        <Link href={plannedPages[key].path}>
          {key === 'presupuesto' ? 'Solicitar presupuesto' : plannedPages[key].name}
        </Link>
      </li>)}</ul>
    </nav>
    <nav aria-label="Ruta de navegación">
      <ol className="breadcrumbs">
        <li><Link href="/">Inicio</Link></li>
        <li aria-current="page">{current.name}</li>
      </ol>
    </nav>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: new URL('/', business.siteUrl).href },
        { '@type': 'ListItem', position: 2, name: current.name, item: new URL(current.path, business.siteUrl).href },
      ],
    }} />
  </div>;
}
