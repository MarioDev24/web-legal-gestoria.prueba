import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Política de cookies",
  description:
    "Este sitio no utiliza cookies de analítica ni de publicidad. Detalle de las tecnologías empleadas y cómo cambiar la configuración del navegador.",
  path: "/cookies/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Cookies", path: "/cookies/" },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero
        title="Política de cookies"
        lead="Qué tecnologías usa el sitio y por qué, en lenguaje llano."
        trail={trail}
      />

      <section className="section">
        <div className="container">
          <div className="legal">
            <h2>1. Qué es una cookie</h2>
            <p>
              Una cookie es un pequeño archivo que un sitio guarda en su navegador.
              También existen tecnologías similares, como el almacenamiento local,
              que permiten recordar información entre visitas.
            </p>

            <h2>2. Qué utiliza este sitio</h2>
            <p>
              <strong>
                Este sitio no instala cookies propias de analítica, publicidad ni
                seguimiento, y tampoco utiliza cookies de terceros.
              </strong>{" "}
              No hay herramientas de medición de audiencia, píxeles publicitarios
              ni contenido incrustado de otras plataformas.
            </p>
            <p>
              Las fuentes tipográficas, los estilos y los archivos del sitio se
              sirven desde el mismo dominio, sin peticiones a servicios externos.
            </p>

            <h2>3. Formulario de contacto</h2>
            <p>
              El formulario no guarda datos en el navegador. Si usted lo envía, la
              información se transmite al canal configurado para recibir consultas
              y se trata según la{" "}
              <Link href="/privacidad/">política de privacidad</Link>.
            </p>

            <h2>4. Cómo controlar las cookies</h2>
            <p>
              Puede bloquear o eliminar las cookies desde la configuración de su
              navegador. Como este sitio no las utiliza, hacerlo no afecta a su
              funcionamiento.
            </p>
            <ul>
              <li>Chrome: Configuración → Privacidad y seguridad → Cookies.</li>
              <li>Firefox: Ajustes → Privacidad y seguridad.</li>
              <li>Safari: Preferencias → Privacidad.</li>
              <li>Edge: Configuración → Cookies y permisos del sitio.</li>
            </ul>

            <h2>5. Cambios en esta política</h2>
            <p>
              Si en el futuro se incorpora una herramienta que requiera
              consentimiento, se actualizará esta página y se pedirá autorización
              previa, con una opción de rechazo tan visible como la de aceptación.
            </p>

            <h2>6. Contacto</h2>
            <p>
              Para cualquier duda sobre esta política, escriba a{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
