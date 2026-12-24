export type Photo = { src: string; alt: string; width: number; height: number; position?: string };
type Place = { slug: string; name: string };
type Brand = Place & { attended: boolean };
type Service = Place & { description: string; action: string; request: string; photo?: Photo };
type Job = {
  id: string; brand: string; model: string; problem: string; work: string;
  municipality: string; outcome: string; before: Photo; after: Photo;
};
type Review = { id: string; name: string; rating: number; date: string; comment: string; source: string };
type Benefit = { label: string; confirmed: boolean };

// Estas rutas se publican cuando sus páginas tengan contenido.
export const plannedPages = {
  reparacion: { path: '/reparacion/', name: 'Reparación' },
  mantenimiento: { path: '/mantenimiento/', name: 'Mantenimiento' },
  instalacion: { path: '/instalacion/', name: 'Instalación' },
  marcas: { path: '/marcas/', name: 'Marcas' },
  cobertura: { path: '/cobertura/', name: 'Cobertura' },
  presupuesto: { path: '/presupuesto/', name: 'Presupuesto' },
} as const;

export const business = {
  name: 'Calenta',
  siteUrl: 'https://calentamedellin.lat',
  whatsapp: '573243557874',
  phone: '+573243557874',
  hours: [] as string[],
  entity: null as { name: string; nit?: string } | null,
  privacyUrl: '',
  social: [] as { name: string; url: string }[],
  warranty: '',
  technicalVisitPrice: null as string | null,
  prices: [] as { label: string; amount: string }[],
  catalogPhoto: {
    src: '/images/calenta-tecnico.webp',
    alt: 'Técnico revisando las conexiones de un calentador de paso instalado en la pared.',
    width: 720,
    height: 1280,
  } satisfies Photo,
  catalogCompanions: [
    {
      src: '/images/29074.webp',
      alt: 'Calentador de paso instalado en una pared de azulejos.',
      width: 3072,
      height: 4080,
    },
    {
      src: '/images/12345.webp',
      alt: 'Calentador de paso Bosch instalado en la pared.',
      width: 3072,
      height: 4080,
    },
    {
      src: '/images/24355.webp',
      alt: 'Interior de un calentador con la cubierta retirada.',
      width: 3456,
      height: 4608,
    },
  ] satisfies Photo[],
  heroPhoto: {
    src: '/images/tecnico-haceb.webp',
    alt: 'Técnico manipulando una pieza de un calentador en su mesa de trabajo.',
    width: 1024,
    height: 1536,
    position: 'center 36%',
  } as Photo | null,
  jobs: [] as Job[],
  reviews: [] as Review[],
  benefits: [
    { label: 'Servicio técnico a domicilio', confirmed: true },
    { label: 'Presupuesto antes de reparar', confirmed: true },
    { label: 'Especialistas en calentadores', confirmed: true },
    { label: 'Atención multimarca', confirmed: true },
    { label: 'Garantía según el servicio realizado', confirmed: false },
  ] as Benefit[],
  municipalities: [
    { slug: 'medellin', name: 'Medellín' },
    { slug: 'envigado', name: 'Envigado' },
    { slug: 'sabaneta', name: 'Sabaneta' },
    { slug: 'itagui', name: 'Itagüí' },
    { slug: 'la-estrella', name: 'La Estrella' },
  ] as Place[],
  brands: [
    { slug: 'haceb', name: 'Haceb', attended: true },
    { slug: 'bosch', name: 'Bosch', attended: true },
    { slug: 'challenger', name: 'Challenger', attended: true },
    { slug: 'clasic', name: 'Clasic', attended: true },
    { slug: 'excel', name: 'Excel', attended: true },
  ] as Brand[],
  services: [
    {
      slug: 'reparacion', name: plannedPages.reparacion.name, action: 'Consultar reparación',
      description: 'Identificamos la falla y evaluamos las posibilidades de recuperar el funcionamiento de tu calentador.',
      request: 'Necesito ayuda con la reparación de mi calentador.',
      photo: {
        src: '/images/reparacion.webp',
        alt: 'Técnico arrodillado usando una herramienta sobre un equipo abierto.',
        width: 840,
        height: 1873,
        position: 'center 63%',
      },
    },
    {
      slug: 'mantenimiento', name: plannedPages.mantenimiento.name, action: 'Consultar mantenimiento',
      description: 'Revisamos y limpiamos los componentes correspondientes para contribuir al funcionamiento adecuado del equipo.',
      request: 'Quisiera programar el mantenimiento de mi calentador.',
      photo: {
        src: '/images/mantenimiento.webp',
        alt: 'Detalle del interior de un calentador a gas con la cubierta retirada.',
        width: 1086,
        height: 1448,
      },
    },
    {
      slug: 'instalacion', name: plannedPages.instalacion.name, action: 'Consultar instalación',
      description: 'Instalamos tu calentador teniendo en cuenta las características del equipo y las condiciones de la vivienda.',
      request: 'Necesito instalar un calentador y quisiera conocer la disponibilidad.',
      photo: {
        src: '/images/instalacion.webp',
        alt: 'Técnico trabajando en un calentador instalado en la pared.',
        width: 841,
        height: 1870,
        position: 'center 43%',
      },
    },
  ] as Service[],
};

export const attendedBrands = business.brands.filter(({ attended }) => attended);
export const availability = '¿Podrían indicarme disponibilidad para una revisión?';
export const defaultMessage = 'Hola, necesito servicio técnico para mi calentador.';

export function diagnosisMessage(problem: string, brand: string, municipalitySlug: FormDataEntryValue | null) {
  const modelBrand = brand.trim().slice(0, 45);
  const municipality = business.municipalities.find(place => place.slug === municipalitySlug);
  const location = municipality ? ` Estoy en ${municipality.name}.` : '';
  return `Hola, Calenta. Necesito ayuda con mi calentador${modelBrand ? ` ${modelBrand}` : ''}. ${problem}.${location} ${availability}`;
}

export function whatsappUrl(message: string) {
  return /^\d{8,15}$/.test(business.whatsapp)
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
    : undefined;
}

export const phoneUrl = /^\+\d{8,15}$/.test(business.phone) ? `tel:${business.phone}` : undefined;
