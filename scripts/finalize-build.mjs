/**
 * Cierra el build estático: mueve `out/` a `dist/` y verifica el resultado.
 *
 * Comprueba que existan las rutas clave, que cada página tenga un único <h1>,
 * que los títulos sean únicos y que no haya enlaces internos rotos ni recursos
 * externos (CDN). Falla con código 1 si algo no cuadra.
 */
import {
  existsSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
} from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const dist = path.join(root, "dist");

const errors = [];
const warn = [];

function fail(message) {
  errors.push(message);
}

if (!existsSync(outDir)) {
  console.error("✖ No se generó la carpeta out/. Ejecute `next build` primero.");
  process.exit(1);
}

rmSync(dist, { recursive: true, force: true });
renameSync(outDir, dist);

const required = [
  "index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  "servicios/index.html",
  "servicios/derecho-civil/index.html",
  "sobre-nosotros/index.html",
  "equipo/index.html",
  "contacto/index.html",
  "aviso-legal/index.html",
  "privacidad/index.html",
  "cookies/index.html",
];

for (const file of required) {
  if (!existsSync(path.join(dist, file))) {
    fail(`Falta el archivo esperado: dist/${file}`);
  }
}

const htmlFiles = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

walk(dist);

const existsForHref = (href) => {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean.startsWith("/")) return true;
  const target = path.join(dist, clean);
  if (clean.endsWith("/")) return existsSync(path.join(target, "index.html"));
  if (path.extname(clean)) return existsSync(target);
  return existsSync(path.join(target, "index.html")) || existsSync(`${target}.html`);
};

const titles = new Map();

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = path.relative(dist, file);

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) fail(`${rel}: se esperaba 1 <h1>, se encontraron ${h1Count}`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const isErrorVariant = rel === "404.html" || /(^|\/)(404|_not-found)\//.test(rel);
  if (!title) fail(`${rel}: falta <title>`);
  else if (!isErrorVariant && titles.has(title)) {
    fail(`${rel}: título duplicado con ${titles.get(title)}`);
  } else if (!isErrorVariant) {
    titles.set(title, rel);
  }

  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!description) fail(`${rel}: falta la meta description`);

  const h1Text = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (h1Text && /lorem|TODO|\[[^\]]*pendiente/i.test(h1Text[1])) {
    fail(`${rel}: el <h1> contiene un marcador pendiente`);
  }

  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (!href || href.startsWith("#")) {
      if (href === "#") fail(`${rel}: enlace vacío (#)`);
      continue;
    }
    if (/^(https?:|mailto:|tel:|data:)/i.test(href) || href.startsWith("//")) continue;
    if (!existsForHref(href)) fail(`${rel}: enlace interno roto → ${href}`);
  }

  // Recursos que el navegador descarga: nada puede venir de un CDN.
  const externalResource =
    /<script\b[^>]*\bsrc="(https?:\/\/[^"]+)"/g;
  const externalLink =
    /<link\b[^>]*rel="(?:stylesheet|preload|icon|apple-touch-icon|manifest)"[^>]*href="(https?:\/\/[^"]+)"/g;
  const externalImage = /<(?:img|source)\b[^>]*\bsrc(?:set)?="(https?:\/\/[^"]+)"/g;

  for (const pattern of [externalResource, externalLink, externalImage]) {
    for (const match of html.matchAll(pattern)) {
      fail(`${rel}: recurso externo detectado → ${match[1]}`);
    }
  }

  if (/localhost|127\.0\.0\.1/.test(html)) {
    warn.push(`${rel}: contiene una referencia a localhost`);
  }
}

for (const warning of warn) console.warn(`⚠ ${warning}`);

if (errors.length > 0) {
  console.error(`\n✖ Build estático con ${errors.length} problema(s):`);
  for (const error of errors) console.error(`  · ${error}`);
  process.exit(1);
}

console.log(
  `✔ dist/ listo: ${htmlFiles.length} páginas HTML, sitemap, robots y 404 verificados.`,
);
