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

export const business = {
  name: 'Calenta',
  // Completar con datos verificados antes de publicar.
  siteUrl: '',
  whatsapp: '573243557874',
  phone: '',
  hours: [] as string[],
  entity: null as { name: string; nit?: string } | null,
  privacyUrl: '',
  social: [] as { name: string; url: string }[],
  warranty: '',
  prices: [] as { label: string; amount: string }[],
  heroPhoto: {
    src: '/images/calentador_oka.jpg',
    alt: 'Calentador de paso OKA instalado en la pared, con ducto superior y conexiones inferiores.',
    width: 3456,
    height: 4608,
    position: 'center 40%',
  } as Photo | null,
  jobs: [] as Job[],
  reviews: [] as Review[],
  benefits: [
    { label: 'Especialistas en calentadores', confirmed: true },
    { label: 'Presupuesto antes de reparar', confirmed: false },
    { label: 'Atención a domicilio', confirmed: false },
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
    { slug: 'bosch', name: 'Bosch', attended: false },
    { slug: 'haceb', name: 'Haceb', attended: false },
    { slug: 'challenger', name: 'Challenger', attended: false },
    { slug: 'rheem', name: 'Rheem', attended: false },
    { slug: 'rinnai', name: 'Rinnai', attended: false },
  ] as Brand[],
  services: [
    {
      slug: 'reparacion', name: 'Reparación', action: 'Consultar reparación',
      description: 'Identificamos la falla y evaluamos las posibilidades de recuperar el funcionamiento de tu calentador.',
      request: 'Necesito ayuda con la reparación de mi calentador.',
      photo: {
        src: '/images/Reparación mecánica en el suelo.png',
        alt: 'Técnico arrodillado usando una herramienta sobre un equipo abierto.',
        width: 840,
        height: 1873,
        position: 'center 63%',
      },
    },
    {
      slug: 'mantenimiento', name: 'Mantenimiento', action: 'Consultar mantenimiento',
      description: 'Revisamos y limpiamos los componentes correspondientes para contribuir al funcionamiento adecuado del equipo.',
      request: 'Quisiera programar el mantenimiento de mi calentador.',
      photo: {
        src: '/images/Calentador a gas abierto en detalle.png',
        alt: 'Detalle del interior de un calentador a gas con la cubierta retirada.',
        width: 1086,
        height: 1448,
      },
    },
    {
      slug: 'instalacion', name: 'Instalación', action: 'Consultar instalación',
      description: 'Instalamos tu calentador teniendo en cuenta las características del equipo y las condiciones de la vivienda.',
      request: 'Necesito instalar un calentador y quisiera conocer la disponibilidad.',
      photo: {
        src: '/images/instalacion.png',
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
export const defaultMessage = `Hola, Calenta. Necesito ayuda con mi calentador. ${availability}`;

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
