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

Completa el nombre legal, el NIT si corresponde, los horarios, el enlace a la política de privacidad si existe y las redes verificadas. Confirma los municipios activos y los compromisos comerciales. Activa únicamente las marcas y los beneficios que Calenta pueda confirmar. Configura `technicalVisitPrice` con la tarifa de visita aprobada cuando esté definida. Usa `warranty` y `prices` para las condiciones de garantía y otras tarifas verificadas.

Sube las fotos originales a `public/images` y configura su ruta, dimensiones y texto alternativo en `heroPhoto` y `services[].photo`. El hero da prioridad de carga a su imagen y el resto usa carga diferida. Agrega casos con fotos de antes y después, y reseñas con su fuente pública de Google. Las secciones correspondientes aparecen cuando existen entradas.

Los servicios, marcas y municipios tienen identificadores aptos para rutas futuras bajo `/servicios/`, `/marcas/` y `/cobertura/`. Incorpora esas rutas al sitemap cuando tengan contenido propio y estén publicadas.

## Analítica y privacidad

El footer enlaza a `/privacidad/`. Desde esa página se puede aceptar, rechazar o revocar la analítica de Google. La elección dura la sesión de la pestaña y se guarda en `sessionStorage` con la clave `calenta_analytics_consent_v2`. Las decisiones de la implementación anterior no se reutilizan. El sitio carga `GTM-5P6JPT2M` solo después de una aceptación explícita. GA4 se configura dentro de GTM y los permisos publicitarios permanecen denegados.

En GTM, exige el consentimiento adicional `analytics_storage` para las etiquetas de GA4 y desactiva la publicidad y la recopilación de datos proporcionados por usuarios. Usa los eventos personalizados de `dataLayer` para los CTA y evita contar los mismos clics con la medición mejorada o con activadores automáticos. El botón flotante se identifica en `whatsapp_click` mediante `section: floating_button`. Configura la redacción de URL y referente si las campañas incluyen parámetros arbitrarios, y revisa el contenedor publicado con Tag Assistant.

### Visitas en Cloudflare Web Analytics

En **Workers & Pages → proyecto de Pages → Metrics → Web Analytics**, selecciona **Enable** y vuelve a desplegar. Pages inserta el beacon automáticamente. Revisa las visitas en **Web Analytics** y comprueba que el dominio de producción carga un solo beacon si también tiene activada la inyección automática a nivel de zona. Mantén `npm run build` como comando y `out` como directorio de publicación. [Guía de Web Analytics en Pages](https://developers.cloudflare.com/pages/how-to/web-analytics/).

### Clics de contacto en Cloudflare D1

1. Crea una base D1 llamada `calenta-contact-stats` y aplica el esquema antes de desplegar.

   ```sh
   npx wrangler d1 create calenta-contact-stats
   npx wrangler d1 execute calenta-contact-stats --remote --file=migrations/0001_contact_stats.sql
   ```

2. En **Workers & Pages → proyecto de Pages → Settings → Bindings**, agrega la base D1 con el nombre de variable `CONTACT_STATS` en producción. Para probar despliegues de vista previa, vincula otra base y aplica el mismo esquema. [Bindings de Pages Functions](https://developers.cloudflare.com/pages/functions/bindings/).
3. Despliega desde la integración Git de Pages o ejecuta `npx wrangler pages deploy out` desde la raíz tras compilar. Pages toma la función de `functions/` y la exportación incluye `out/_routes.json`.
4. Consulta los totales en la consola de D1.

   ```sql
   SELECT day, channel, clicks FROM contact_stats ORDER BY day DESC, channel;
   ```

Cada solicitud envía solamente el canal en la ruta, sin cuerpo, cookies ni referente. La función guarda únicamente el día en hora de Colombia, el canal y el total acumulado mediante un incremento atómico. El código no registra IP, identificadores ni mensajes. Si el proyecto exporta registros HTTP, excluye la ruta de esos registros para evitar conservar metadatos de las solicitudes de medición. Los totales representan activaciones de los enlaces de contacto de Calenta y del envío del selector a WhatsApp. Una llamada completada o un mensaje enviado se confirma por separado en el proceso comercial.

### Prueba local en Pages

Crea una configuración temporal para inicializar la base de prueba. Usa el mismo identificador y directorio de almacenamiento al iniciar Pages.

```sh
cat > /tmp/calenta-wrangler.toml <<'TOML'
name = "calenta-local"
compatibility_date = "2026-12-08"

[[d1_databases]]
binding = "CONTACT_STATS"
database_name = "calenta-local"
database_id = "00000000-0000-4000-8000-000000000001"
TOML

npm run build
npx wrangler d1 execute CONTACT_STATS --config /tmp/calenta-wrangler.toml --local --persist-to /tmp/calenta-d1 --file=migrations/0001_contact_stats.sql
npx wrangler pages dev out --d1 CONTACT_STATS=00000000-0000-4000-8000-000000000001 --persist-to /tmp/calenta-d1
```

En `http://localhost:8788`, prueba los enlaces de WhatsApp y teléfono, y el envío del selector. En la pestaña Network, la ruta de cada canal debe devolver `204`. Bloquea esa ruta para comprobar que el enlace sigue abriendo su destino. Abre las preferencias para probar que GTM solo se carga tras aceptar y se retira al revocar. El beacon de Cloudflare se verifica en el despliegue con Web Analytics habilitado. [Desarrollo local en Pages](https://developers.cloudflare.com/pages/functions/local-development/).
