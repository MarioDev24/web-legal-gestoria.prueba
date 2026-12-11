# Gestiones Legales Asociados

Sitio corporativo de un estudio de **asesoría jurídica y gestoría administrativa**
en **La Plata, Buenos Aires**. Construido con **Next.js (App Router)** y exportado
como sitio **estático**: en producción solo se sirven HTML, CSS y JS.

> Los datos de contacto, la razón social y el CUIT son marcadores de posición.
> Sustitúyelos antes de publicar. Ver [Antes de publicar](#antes-de-publicar).

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router, React 19, TypeScript) |
| Estilos | CSS propio con custom properties, sin frameworks |
| JS de cliente | React, solo donde hace falta (menú y formulario) |
| Fuentes | Fraunces e Inter, self-hosted con `next/font/local` |
| Salida | Export estático (`output: "export"`) en `dist/` |
| Calidad | TypeScript, ESLint, script de verificación del build |

Sin CDN, sin Tailwind, sin analítica, sin cookies.

## Requisitos

- Node.js 20.9 o superior
- npm

## Puesta en marcha

```bash
npm install
cp .env.example .env.local
npm run dev
```

El sitio estará en `http://localhost:3000`.

## Build estático

```bash
npm run build
```

`next build` genera la exportación en `out/`. El script `scripts/finalize-build.mjs`
la mueve a **`dist/`** y verifica:

- que existan las rutas clave (`index.html`, `404.html`, `sitemap.xml`, `robots.txt`…);
- que cada página tenga un único `<h1>` y un `<title>`/`description` únicos;
- que no haya enlaces internos rotos;
- que no se descarguen recursos externos (CDN).

Para revisar el resultado tal como se servirá en producción:

```bash
npm run preview   # http://localhost:4173
```

## Calidad

```bash
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run build      # build + verificación de dist/
```

## Estructura

```
app/
  layout.tsx               Layout raíz: fuentes, cabecera, pie y metadatos base
  page.tsx                 Home
  globals.css              Sistema de diseño y componentes
  not-found.tsx            404
  sitemap.ts / robots.ts   Generación estática de sitemap y robots
  servicios/
    page.tsx               Listado de áreas
    [slug]/page.tsx        Detalle generado desde content/services.ts
  sobre-nosotros/ equipo/ contacto/
  aviso-legal/ privacidad/ cookies/
  fonts/                   woff2 self-hosted
components/                Cabecera, pie, tarjetas, FAQ, CTA, formulario, iconos
content/
  site.ts                  Marca, contacto, dirección, horarios
  services.ts              Áreas de práctica y sus FAQ
  faqs.ts                  FAQ de la home
  team.ts                  Áreas del equipo, método y valores
  types.ts                 Tipos compartidos
lib/seo.ts                 Metadatos, JSON-LD y URL base
public/                    og-image.png
scripts/finalize-build.mjs Verificación y cierre del build
legacy-flask/              Versión anterior en Flask (puede eliminarse)
```

## Contenido

Todo el texto editable vive en `content/*.ts`. Las páginas y componentes solo
presentan datos: no hay copy duplicado en las plantillas.

- **Servicios:** cada entrada de `content/services.ts` genera su página, su
  `title`, su `description` y su JSON-LD `FAQPage`.
- **Datos de empresa:** `content/site.ts`. Los campos pendientes están marcados
  con `TODO` en el archivo.
- **Legal:** las tres páginas legales son plantillas. Deben revisarse y completarse
  con la razón social, el CUIT y el domicilio legal.

## Configuración

Copia `.env.example` a `.env.local`:

| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública sin barra final. Se usa en canonical, Open Graph, sitemap y JSON-LD. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Endpoint externo del formulario (Formspree, Getform, Basin…). Si está vacío, el formulario prepara un correo en el cliente y muestra teléfono y email como alternativa. |

Ambas variables son públicas por diseño: no incluyas secretos en ellas.

## Despliegue con Nginx

```nginx
server {
    listen 80;
    server_name gestioneslegales.example;
    root /var/www/gestioneslegales/dist;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }

    location ~* \.(css|js|woff2|svg|png|ico)$ {
        expires 30d;
        add_header Cache-Control "public";
    }

    gzip on;
    gzip_types text/css application/javascript application/xml image/svg+xml;
}
```

Copia `dist/` al servidor. No se ejecuta Node en producción.

## Antes de publicar

1. Sustituye marca, razón social, CUIT, dirección, teléfono, email y dominio en
   `content/site.ts`, `.env.local` y las páginas legales.
2. Revisa los textos de `content/services.ts`: nada de especializaciones, cifras,
   testimonios ni promesas de resultado que no sean reales.
3. Completa y haz revisar `aviso-legal`, `privacidad` y `cookies` por un
   profesional. Elimina los avisos de plantilla.
4. Define `NEXT_PUBLIC_SITE_URL` y, si corresponde, `NEXT_PUBLIC_CONTACT_ENDPOINT`.
5. Sustituye `public/og-image.png` (1200 × 630) si cambia la identidad o agrega el
   dominio definitivo.
6. Verifica el 404 con Nginx (`error_page 404 /404.html`).
7. Elimina `legacy-flask/` cuando no necesites la versión anterior.

## Licencias

Fraunces e Inter se distribuyen bajo SIL Open Font License y se sirven desde el
propio dominio. El detalle de fuentes, marcas y generación de la imagen de Open
Graph está en `public/CREDITS.md`.
