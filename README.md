# Calenta

Landing comercial en Next.js, TypeScript y Tailwind CSS para servicio técnico de calentadores en Medellín y el Valle de Aburrá.

## Desarrollo y despliegue

Con Node.js 20.9 o posterior y acceso al registro npm:

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

El servidor de desarrollo abre en `http://localhost:3000`. En Cloudflare Pages, usa `npm run build` como comando de compilación y `out` como directorio de publicación.

## Configuración antes de publicar

Edita `lib/business.ts`. Define el dominio HTTPS en `siteUrl`, un número de WhatsApp internacional sin el signo `+` y un teléfono internacional con ese signo. Sin números, los CTA explican la disponibilidad del canal y el selector muestra el mensaje preparado. Sin dominio, robots y metadatos limitan la indexación de la vista previa.

Completa el nombre legal, el NIT si corresponde, los horarios, el enlace a la política de privacidad y las redes verificadas. Confirma los municipios activos y los compromisos comerciales. Activa únicamente las marcas que Calenta atiende y agrega las condiciones de garantía y tarifas verificadas cuando estén definidas.

Sube las fotos originales a `public/images` y configura su ruta, dimensiones y texto alternativo en `heroPhoto` y `services[].photo`. El hero da prioridad de carga a su imagen y el resto usa carga diferida. Agrega casos con fotos de antes y después, y reseñas con su fuente pública de Google. Las secciones correspondientes aparecen cuando existen entradas.

Los servicios, marcas y municipios tienen identificadores aptos para rutas futuras bajo `/servicios/`, `/marcas/` y `/cobertura/`. Incorpora esas rutas al sitemap cuando tengan contenido propio y estén publicadas.

## Analítica

El contenedor `GTM-5P6JPT2M` se carga después de aceptar la analítica. Las preferencias al pie de página permiten aceptar, rechazar y revocar el permiso. La elección se guarda en `sessionStorage` con la clave `calenta_analytics_consent`. Solo se concede `analytics_storage`. Los tres permisos publicitarios permanecen denegados.

En GTM, configura las etiquetas de analítica con el requisito adicional de consentimiento `analytics_storage` y activa los eventos de negocio mediante activadores de evento personalizado. Usa los eventos de `dataLayer` para medir los CTA y evita activadores automáticos de clic para esas mismas conversiones. Configura la redacción de URL y referente si las campañas incluyen parámetros arbitrarios. Configura los valores conocidos de UTM en `approvedCampaignValues` y valida el contenedor publicado con Tag Assistant. El sitio no instala GA4 directamente.

El texto del mensaje, la marca ingresada y los datos de contacto quedan fuera de los eventos personalizados. Los clics en WhatsApp y llamadas miden intención de contacto. El servicio contratado se confirma en el proceso comercial.
