# AGENTS.md — Gestiones Legales Asociados

> Instrucciones para agentes de IA que trabajen en este repositorio.
> Léelo completo antes de tocar código. Si algo contradice este documento, pregunta antes de improvisar.

---

## 1. Contexto del proyecto

Sitio web corporativo **estático** para un estudio de **asuntos legales y gestoría administrativa**.

- **Marca:** Gestiones Legales Asociados
- **Sede:** La Plata, Buenos Aires, Argentina
- **Idioma:** español rioplatense (`es-AR`). Sin i18n por ahora, pero sin bloquearla.
- **Público:** particulares, monotributistas, comercios y pymes.
- **Objetivo:** transmitir confianza, explicar servicios con claridad y captar consultas.
- **Tono visual:** editorial, sobrio, con un detalle distintivo: la trama diagonal de La Plata en los bloques oscuros y en las cabeceras.

El sitio se construye con **Next.js (App Router)** y se despliega como **HTML, CSS y JS puro** mediante `output: "export"`. En producción no se ejecuta Node: solo se sirve la carpeta `dist/`.

### Principios irrenunciables

1. **Estático de verdad:** el resultado desplegable es `dist/`. Nada de sesiones, bases de datos, route handlers dinámicos ni server actions.
2. **Cero dependencias de CDN** en producción (fuentes, CSS, JS, iconos). Todo self-hosted.
3. **Sin frameworks CSS ni de UI** (Tailwind, Bootstrap, shadcn, MUI). CSS propio con custom properties y React solo para interacción.
4. **Accesible por defecto:** WCAG 2.1 AA como mínimo.
5. **Contenido honesto:** no inventar credenciales, casos de éxito, reseñas, cifras ni promesas de resultado.
6. **Rápido:** presupuesto de rendimiento definido en §11.

---

## 2. Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + TypeScript estricto |
| Estilos | CSS global con custom properties (`app/globals.css`) |
| Fuentes | `next/font/local` con woff2 en `app/fonts/` |
| Salida | Export estático (`output: "export"`, `trailingSlash: true`) |
| Lint | ESLint 9 + `eslint-config-next` |
| Verificación de build | `scripts/finalize-build.mjs` |

Dependencias de producción deliberadamente mínimas: `next`, `react`, `react-dom`.
No añadir nada más sin justificarlo y pedir permiso.

---

## 3. Estructura del repositorio

```
.
├── AGENTS.md
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── .env.example
├── app/
│   ├── layout.tsx              # Fuentes, cabecera, pie, metadatos base, JSON-LD global
│   ├── page.tsx                # Home
│   ├── not-found.tsx           # 404
│   ├── globals.css             # Sistema de diseño completo
│   ├── icon.svg / favicon.ico
│   ├── sitemap.ts / robots.ts
│   ├── fonts/                  # woff2 self-hosted
│   ├── servicios/page.tsx
│   ├── servicios/[slug]/page.tsx
│   ├── sobre-nosotros/page.tsx
│   ├── equipo/page.tsx
│   ├── contacto/page.tsx
│   ├── aviso-legal/page.tsx
│   ├── privacidad/page.tsx
│   └── cookies/page.tsx
├── components/
│   ├── site-header.tsx         # Client: menú móvil
│   ├── site-footer.tsx
│   ├── brand.tsx
│   ├── contact-form.tsx        # Client: validación progresiva
│   ├── contact-info.tsx
│   ├── service-card.tsx
│   ├── faq.tsx
│   ├── cta-band.tsx
│   ├── page-hero.tsx
│   ├── section-head.tsx
│   ├── process-section.tsx
│   ├── values-section.tsx
│   ├── breadcrumb.tsx
│   ├── icon.tsx                # Iconos SVG inline
│   └── json-ld.tsx
├── content/
│   ├── site.ts                 # Marca, contacto, dirección, horarios, zona
│   ├── services.ts             # Áreas de práctica y FAQ
│   ├── faqs.ts                 # FAQ de la home
│   ├── team.ts                 # Áreas del equipo, método y valores
│   └── types.ts
├── lib/seo.ts                  # Metadatos, JSON-LD, URL base
├── public/                     # og-image.png
├── scripts/finalize-build.mjs  # Mueve out/ → dist/ y verifica
└── legacy-flask/               # Versión anterior; puede eliminarse
```

Reglas de estructura:

- Rutas en minúsculas y con barra final (`/servicios/`) para generar `servicios/index.html`.
- Una ruta = un `page.tsx`. Los fragmentos reutilizables van en `components/`.
- Los datos editables viven en `content/*.ts`, **no** hardcodeados en las páginas.
- La lógica de presentación compleja no va en `layout.tsx`.
- `dist/` nunca se commitea.

---

## 4. Comandos

```bash
npm install
cp .env.example .env.local

# Desarrollo
npm run dev          # http://localhost:3000

# Build estático + verificación
npm run build        # genera dist/

# Revisar el build como en producción
npm run preview      # http://localhost:4173

# Calidad
npm run lint
npm run typecheck
```

Antes de decir que una tarea está terminada: `npm run lint`, `npm run typecheck` y `npm run build` deben pasar sin errores.

---

## 5. Flujo de trabajo

1. Leer `AGENTS.md` y los archivos afectados.
2. Si el cambio toca contenido legal, copy o datos de la empresa → **preguntar**, no inventar.
3. Implementar de forma incremental, respetando tokens y componentes existentes.
4. Ejecutar lint, typecheck y build.
5. Revisar el resultado en navegador (responsive y teclado), sirviendo `dist/`.
6. Resumir qué se cambió, qué se verificó y qué queda pendiente.

Para tareas grandes, proponer un plan corto antes de escribir código.

---

## 6. Sistema de diseño

### 6.1 Principios visuales

- **Editorial y limpio:** aire, jerarquía tipográfica, líneas finas y asimetría controlada.
- **Confianza sin rigidez:** serif de display para titulares + sans humanista para texto.
- **Paleta cálida y sobria:** azul tinta, marfil y un dorado apagado como acento. El dorado se usa con moderación.
- **Detalle propio:** tramas diagonales tenues (referencia al plano de La Plata) en el panel del hero, las cabeceras interiores y los bloques oscuros.
- **Mobile-first:** diseñar a 360 px y ampliar.
- **Movimiento discreto:** una entrada en el hero y transiciones de 150–300 ms. Nada de animaciones por scroll.

Evitar explícitamente: degradados morados, glassmorphism, sombras duras, bordes muy redondeados, carruseles automáticos, contadores animados, iconos de balanza genéricos.

**La identidad visual (paleta, tipografía, radios) no se cambia sin aprobación.**

### 6.2 Tokens (en `:root` de `app/globals.css`)

```css
:root {
  /* Color */
  --ink: #0e1c28;
  --ink-soft: #24343f;
  --navy-950: #060f18;
  --navy-900: #0a1826;
  --navy-800: #12283b;
  --gold-700: #74571f;
  --gold-600: #8a6a2f;
  --gold-500: #c2a15b;
  --gold-300: #e5d2ab;
  --ivory: #f7f4ee;
  --paper: #fffcf7;
  --sand: #eee8dc;
  --line: #ded6c7;
  --line-soft: #e9e3d7;
  --muted: #536374;
  --success: #1f7a4d;
  --error: #b42318;

  /* Tipografía */
  --font-display: var(--font-fraunces), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, sans-serif;
  --text-xs: 0.8125rem;
  --text-sm: 0.9375rem;
  --text-base: 1.0625rem;
  --text-lg: 1.1875rem;
  --text-xl: clamp(1.375rem, 2vw, 1.625rem);
  --text-2xl: clamp(1.75rem, 3.2vw, 2.375rem);
  --text-3xl: clamp(2.125rem, 4.4vw, 3.125rem);
  --text-4xl: clamp(2.625rem, 6vw, 4.375rem);
  --leading-tight: 1.08;
  --leading-snug: 1.3;
  --leading-body: 1.65;

  /* Espaciado (base 4 px) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;
  --space-8: 4rem;
  --space-9: 6rem;
  --space-10: 8rem;

  /* Layout */
  --container: 78rem;
  --container-narrow: 46rem;
  --gutter: clamp(1.25rem, 5vw, 3rem);
  --section-y: clamp(4.5rem, 9vw, 7.5rem);
  --header-height: 4.75rem;

  /* Formas y sombras */
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --shadow-sm: 0 1px 2px rgb(14 28 40 / 0.06);
  --shadow-md: 0 16px 40px rgb(14 28 40 / 0.1);
  --shadow-lg: 0 32px 80px rgb(6 15 24 / 0.28);

  /* Movimiento */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 420ms;
}
```

Reglas:

- **Prohibido** usar hex sueltos en componentes. Siempre `var(--…)`.
- **Prohibido** `style={{}}` en JSX para estilos. Todo va en `globals.css`.
- **Prohibido** `!important` salvo la utilidad de `prefers-reduced-motion`, ya documentada.
- No añadir un token nuevo si ya existe uno equivalente.

### 6.3 Tipografía

- Titulares con `--font-display`, peso 500, `letter-spacing` negativo.
- Cuerpo con `--font-sans`, 400/500, base 17 px, interlineado 1.65.
- Ancho de línea de 65–75 caracteres (hero y textos limitados por `max-width`).
- Fuentes self-hosted en `app/fonts/` (subconjunto latino, `display: swap`).
- Máximo 2 familias y 4 pesos. Nunca cargar desde Google Fonts.
- Las etiquetas de sección (`.eyebrow`) van en serif, minúscula y con filete dorado. No usar versalitas espaciadas como etiqueta decorativa.

### 6.4 Componentes obligatorios

- **Header** sticky con wordmark, navegación y CTA. Menú móvil a pantalla completa con `aria-expanded`, cierre con Escape, bloqueo de scroll y devolución del foco.
- **Hero** editorial: titular, subtítulo, dos CTAs, datos de confianza y **panel oscuro tipo expediente** con datos de contacto.
- **Service card:** icono en marco, título, resumen, enlace. Toda la tarjeta clicable sin anidar enlaces.
- **Método:** 4 pasos numerados (es una secuencia real).
- **Valores:** bloque navy con grilla 2 × 2.
- **FAQ:** `<details>/<summary>` nativo, sin JS, con `name` compartido para acordeón.
- **CTA final:** bloque navy con titular y botón dorado.
- **Footer:** contacto con `<address>`, navegación, áreas, legal y año dinámico.
- **Botones:** `.btn`, `.btn--primary`, `.btn--gold`, `.btn--ghost`, `.btn--light`. Estados hover, focus-visible, active y disabled. Las flechas se reservan para enlaces de texto, no para botones.
- **Formularios:** label visible siempre, errores asociados con `aria-describedby`, foco claro.

### 6.5 Convenciones CSS

- Metodología tipo **BEM suave**: `.site-header`, `.service-card__title`, `.btn--primary`.
- Orden del archivo: tokens → reset → base → layout → componentes → utilidades.
- Mobile-first con `min-width` en media queries. Breakpoints: `480px`, `768px`, `1024px`, `1280px`.
- No usar selectores por ID para estilos. Evitar anidamiento profundo.
- Preferir `clamp()` para tipografía y espaciado fluido.
- `prefers-reduced-motion: reduce` desactiva animaciones no esenciales.

---

## 7. Rutas y componentes

| Ruta | Archivo | Contenido |
|---|---|---|
| `/` | `app/page.tsx` | Hero, áreas, método, valores, FAQ, CTA |
| `/servicios/` | `app/servicios/page.tsx` | Listado de servicios |
| `/servicios/<slug>/` | `app/servicios/[slug]/page.tsx` | Detalle desde `content/services.ts` |
| `/sobre-nosotros/` | `app/sobre-nosotros/page.tsx` | Enfoque, valores, método, compromiso |
| `/equipo/` | `app/equipo/page.tsx` | Áreas del equipo (solo datos reales) |
| `/contacto/` | `app/contacto/page.tsx` | Formulario, datos, horarios y zona |
| `/aviso-legal/` | `app/aviso-legal/page.tsx` | Obligatorio |
| `/privacidad/` | `app/privacidad/page.tsx` | Obligatorio |
| `/cookies/` | `app/cookies/page.tsx` | Obligatorio |
| `/404.html` | `app/not-found.tsx` | Página de error estática |

Servicios iniciales (editar en `content/services.ts`):

1. Derecho civil y sucesiones
2. Derecho de familia
3. Derecho laboral
4. Fiscal y contable
5. Derecho mercantil y societario
6. Gestoría y trámites administrativos

Cada servicio incluye: `slug`, `title`, `shortTitle`, `summary`, `lead`, `intro`, `audience`, `bullets[]`, `icon`, `faq[]`, `seo.title`, `seo.description`.

### Reglas de páginas

- Usar **siempre** `next/link` para enlaces internos y rutas con barra final.
- `layout.tsx` define metadatos base; cada página exporta su `metadata` con `createMetadata()`.
- Un solo `<h1>` por página. Jerarquía de encabezados sin saltos.
- HTML semántico: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `time`.
- Indentación de 2 espacios en TSX y CSS.
- No meter CSS ni JS inline, salvo el bloque JSON-LD de SEO.
- Los enlaces externos llevan `rel="noopener noreferrer"` y `target="_blank"` solo si se abre pestaña.
- Los iconos salen de `components/icon.tsx`; no icon fonts ni emojis como iconos.

---

## 8. Contenido y tono

- **Tratamiento:** “usted”, cercano pero profesional. Frases cortas. Sin latín jurídico innecesario.
- **Vocabulario local:** La Plata, Provincia de Buenos Aires, ARBA, DPPJ, monotributo, sucesión, cuidado personal, alimentos.
- **Claridad primero:** explicar el servicio en lenguaje llano y qué debe hacer el cliente.
- **CTAs:** “Solicitar una consulta”, “Cuéntenos su caso”, “Coordinar una consulta”. Evitar “¡Gratis!”, “Los mejores” o promesas de resultado.
- **Datos de la empresa:** todos en `content/site.ts`. Teléfono, email, dirección, razón social y CUIT son placeholders marcados con `TODO` hasta que el cliente los confirme.
- **Placeholders:** usar textos explícitos como `[Razón social pendiente]`. Nunca dejar lorem ipsum en una entrega.
- **Legal:** no afirmar especialización, premios ni cifras no verificadas. Incluir el descargo: “La información de este sitio no constituye asesoramiento jurídico individualizado.”
- **Equipo:** no inventar nombres ni titulaciones. Si faltan datos, publicar las áreas de trabajo y una nota clara.
- **Imágenes:** nada de fotos de stock cliché (martillos, balanzas, apretones de manos). Preferir arquitectura, texturas o retratos reales con licencia. Registrar la fuente en `public/CREDITS.md`.

---

## 9. Accesibilidad (WCAG 2.1 AA)

- Contraste mínimo 4.5:1 en texto normal y 3:1 en texto grande/UI.
- Skip link al inicio del `body` (primer foco con Tab).
- Foco visible en todos los interactivos (`:focus-visible`), nunca `outline: none` sin sustituto.
- Navegación completa por teclado. El menú móvil cierra con `Escape` y devuelve el foco al botón.
- `aria-expanded`, `aria-controls`, `aria-current="page"` donde corresponda.
- Imágenes con `alt` significativo; decorativas con `alt=""` y `aria-hidden`.
- Formularios: `<label for>`, `autocomplete`, `aria-invalid`, `aria-describedby`, resumen con `role="status"`.
- No transmitir información solo por color.
- Respetar `prefers-reduced-motion`.
- El HTML generado debe pasar validación básica (sin errores de anidamiento).

---

## 10. SEO

- `<title>` único por página. Patrón: `Servicio — Gestiones Legales Asociados`; la home invierte el orden.
- `meta description` única y específica.
- `link rel="canonical"` con URL absoluta desde `NEXT_PUBLIC_SITE_URL`.
- Open Graph + Twitter Card con imagen 1200 × 630 (`public/og-image.png`).
- JSON-LD:
  - `LegalService` global en `layout.tsx` (dirección, teléfono, horario, `areaServed`).
  - `BreadcrumbList` en todas las páginas internas.
  - `FAQPage` en la home y en cada servicio, solo si el FAQ es visible.
- `sitemap.xml` y `robots.txt` generados en el build (`app/sitemap.ts`, `app/robots.ts`).
- URLs en minúsculas, con guiones, sin parámetros.
- Un solo dominio canónico; sin contenido duplicado.

---

## 11. Rendimiento

Presupuestos medidos sobre `dist/` (HTML sin comprimir; CSS y JS en gzip, que es como
viajan):

| Recurso | Presupuesto | Actual |
|---|---|---|
| HTML por página | < 100 KB | 48–76 KB |
| CSS total | < 15 KB gzip | ~6,4 KB |
| JS por página | < 200 KB gzip (React 19 + Next 16 incluidos) | ~178 KB en la home |
| Fuentes | < 120 KB en total | ~116 KB (2 woff2) |
| Lighthouse Performance | ≥ 90 en móvil | por medir |
| LCP | < 2.5 s en 4G | por medir |
| CLS | < 0.1 | por medir |

El presupuesto de JS incluye el runtime de React/Next: no se puede bajar de ~150 KB
gzip sin abandonar App Router. Cualquier dependencia nueva lo empeora.

Reglas:

- Sin librerías JS adicionales. Si una interacción se puede hacer con HTML/CSS nativo (`<details>`, `:target`, scroll-behavior), hacerlo así.
- Las páginas deben ser componentes de servidor salvo interacción real (menú, formulario).
- Un único CSS global, sin `@import`.
- Fuentes con `next/font/local` (preload solo de la del hero).
- Evitar animar propiedades de layout; usar `transform` y `opacity`.
- Si se añaden imágenes, usar `width`/`height` explícitos, `loading="lazy"` salvo el hero (`priority`) y formatos WebP/AVIF. Con export estático, `next/image` funciona con `images.unoptimized`.

---

## 12. Formularios y datos personales

El sitio es estático: **no hay backend para procesar POST**.

- El formulario envía a `NEXT_PUBLIC_CONTACT_ENDPOINT` (Formspree, Getform u otro). Si no está configurado, prepara un correo en el cliente con `mailto:` y muestra teléfono y email como alternativa.
- Incluir honeypot oculto y campo de consentimiento obligatorio.
- Validación HTML5 + JS progresiva. Sin JS, el formulario no debe quedar roto: el panel de contacto sigue visible.
- Nunca incluir claves ni tokens en el HTML ni en el repositorio.
- No almacenar datos personales en el sitio.
- Cookies: **por defecto, cero cookies no esenciales**. Sin analítica, sin píxeles. Si el cliente exige analítica, usar una solución sin cookies o un banner con “Rechazar” tan visible como “Aceptar”.
- Textos legales conforme a la **Ley 25.326** de Protección de Datos Personales (Argentina). Las páginas legales son plantillas y requieren revisión profesional.

---

## 13. Build estático

`next.config.ts`:

```ts
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};
```

Reglas del build:

- Todas las rutas públicas se generan en el build; las dinámicas usan `generateStaticParams` y `dynamicParams = false`.
- `next build` escribe en `out/`; `scripts/finalize-build.mjs` lo mueve a `dist/`.
- El script falla con código distinto de 0 si falta una ruta clave, hay títulos duplicados, enlaces internos rotos o recursos externos.
- `dist/` debe contener `index.html`, `404.html`, `sitemap.xml`, `robots.txt` y los assets.
- El build debe ser reproducible: mismo input → mismo output (fechas de sitemap fijas).
- No usar `cookies()`, `headers()`, Route Handlers ni server actions: no funcionan con export estático.

Despliegue: copiar `dist/` al servidor. Nginx sirve `index.html` para directorios y `404.html` para errores. No se ejecuta Node en producción.

---

## 14. Testing y QA

No hay suite de tests unitarios. La verificación es el propio build más QA manual:

- `npm run lint` y `npm run typecheck` sin errores.
- `npm run build` valida rutas, metadatos, enlaces y recursos externos.
- Comprobar `dist/` servido con `npm run preview` (no solo el servidor de desarrollo).
- Revisar 360 px, 768 px, 1024 px y 1440 px.
- Navegación solo con teclado, incluido el menú móvil y el formulario.
- Zoom al 200 % y `prefers-reduced-motion` activado.
- Lighthouse móvil sobre `dist/`.
- Verificar que el 404 personalizado se sirve con Nginx.

---

## 15. Git

- Commits en imperativo y Conventional Commits: `feat:`, `fix:`, `content:`, `chore:`, `docs:`, `refactor:`.
- Ramas: `feat/...`, `fix/...`, `content/...`.
- No commitear `.env*`, `dist/`, `out/`, `.next/`, `node_modules/` ni imágenes sin licencia.
- Un commit = un cambio coherente. No mezclar refactors con contenido.
- No reescribir historia ajena ni hacer force-push sin permiso.

---

## 16. Reglas para agentes

### Sí

- Leer `AGENTS.md` y los archivos relevantes antes de editar.
- Reutilizar tokens y componentes existentes.
- Mantener el copy en español y en `content/*.ts` cuando sea reutilizable.
- Ejecutar `lint`, `typecheck` y `build` antes de terminar.
- Marcar claramente los placeholders pendientes de datos reales.
- Preguntar cuando falte información legal, de marca o de contacto.
- Mantener los cambios pequeños y revisables.
- Mirar el resultado en un navegador antes de afirmar que está listo.

### No

- No añadir frameworks, CDN, icon fonts ni dependencias sin justificación y aprobación.
- No inventar datos de la empresa, credenciales, testimonios, casos, cifras ni especializaciones.
- No incluir promesas de resultado ni publicidad engañosa.
- No usar `!important`, hex sueltos, CSS inline ni estilos en `style={{}}`.
- No romper la semántica HTML ni la jerarquía de encabezados.
- No dejar lorem ipsum, enlaces `#`, botones sin acción ni imágenes rotas.
- No commitear secretos, `dist/` ni binarios pesados.
- No cambiar la identidad visual (paleta, tipografía, radios) sin aprobación.
- No convertir el sitio en una app dinámica: sigue siendo estático.

---

## 17. Checklist de entrega

- [ ] `npm run lint` y `npm run typecheck` pasan.
- [ ] `npm run build` genera `dist/` sin errores.
- [ ] `dist/` servido localmente se ve correcto en 360/768/1024/1440 px.
- [ ] Navegación por teclado y foco visible.
- [ ] Contraste AA verificado en textos y botones.
- [ ] Todas las páginas tienen title, description y canonical únicos.
- [ ] `sitemap.xml`, `robots.txt` y `404.html` presentes en `dist/`.
- [ ] JSON-LD válido (`LegalService`, `BreadcrumbList`, `FAQPage` si aplica).
- [ ] Formulario funcional o fallback claro a teléfono/email.
- [ ] Aviso legal, privacidad y cookies enlazados en el footer.
- [ ] Sin placeholders `TODO` en campos visibles que deban ser reales.
- [ ] Sin recursos externos (CDN) ni peticiones a terceros.
- [ ] Imágenes con `alt`, dimensiones y peso optimizado.
- [ ] Lighthouse móvil ≥ 90 en Performance, Accessibility, Best Practices y SEO.
