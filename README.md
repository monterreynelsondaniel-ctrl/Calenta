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
npm run start
```

El servidor abre en `http://localhost:3000`. En un servicio compatible con Next.js, usa `npm run build` para compilar y `npm run start` para servir la compilación. Conserva el archivo de bloqueo generado por la primera instalación reproducible.

## Configuración antes de publicar

Edita `lib/business.ts`. Define el dominio HTTPS en `siteUrl`, un número de WhatsApp internacional sin el signo `+` y un teléfono internacional con ese signo. Sin números, los CTA explican la disponibilidad del canal y el selector muestra el mensaje preparado. Sin dominio, robots y metadatos limitan la indexación de la vista previa.

Completa el nombre legal, el NIT si corresponde, los horarios, el enlace a la política de privacidad y las redes verificadas. Confirma los municipios activos y los compromisos comerciales. Activa únicamente las marcas que Calenta atiende y agrega las condiciones de garantía y tarifas verificadas cuando estén definidas.

Sube las fotos originales a `public/images` y configura su ruta, dimensiones y texto alternativo en `heroPhoto` y `services[].photo`. El hero da prioridad de carga a su imagen y el resto usa carga diferida. Agrega casos con fotos de antes y después, y reseñas con su fuente pública de Google. Las secciones correspondientes aparecen cuando existen entradas.

Los servicios, marcas y municipios tienen identificadores aptos para rutas futuras bajo `/servicios/`, `/marcas/` y `/cobertura/`. Incorpora esas rutas al sitemap cuando tengan contenido propio y estén publicadas.

## Analítica

`lib/analytics.ts` prepara los eventos para `dataLayer`. Para integrarlos, configura el consentimiento y el contenedor GTM según la política publicada. El gestor de consentimiento debe establecer `calenta_analytics_consent` en `sessionStorage` con valor `granted` cuando se acepte analítica y retirar el permiso al revocarse. Configura los valores conocidos de UTM en `approvedCampaignValues` y valida su recepción con GTM Preview. El texto del mensaje, la marca ingresada y los datos de contacto quedan fuera de los eventos. Los clics en WhatsApp y llamadas miden intención de contacto. El servicio contratado se confirma en el proceso comercial.
