import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Aviso legal",
  description:
    "Datos identificativos del titular del sitio, condiciones de uso y limitación de responsabilidad.",
  path: "/aviso-legal/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Aviso legal", path: "/aviso-legal/" },
];

export default function LegalNoticePage() {
  return (
    <>
      <PageHero
        title="Aviso legal"
        lead="Información sobre el titular de este sitio y las condiciones de uso."
        trail={trail}
      />

      <section className="section">
        <div className="container">
          <div className="legal">
            <p className="note">
              Plantilla pendiente de revisión. Complete la razón social, el CUIT,
              el domicilio legal y los datos de matriculación antes de publicar, y
              haga revisar el texto por un profesional.
            </p>

            <h2>1. Titular del sitio</h2>
            <p>
              Este sitio web es operado por <strong>[Razón social pendiente]</strong>{" "}
              (en adelante, «el Estudio»), con domicilio en{" "}
              {site.address.street}, {site.address.city}, {site.address.province},{" "}
              {site.address.country}, CUIT <strong>[CUIT pendiente]</strong>.
            </p>
            <p>
              Correo electrónico de contacto:{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>. Teléfono:{" "}
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>.
            </p>

            <h2>2. Objeto</h2>
            <p>
              El sitio presenta los servicios de asesoría jurídica y gestoría
              administrativa del Estudio y permite solicitar una consulta. La
              información publicada tiene carácter general e informativo.
            </p>
            <p>
              <strong>
                Nada de lo publicado en este sitio constituye asesoramiento
                jurídico individualizado.
              </strong>{" "}
              Cada situación requiere el análisis de sus circunstancias y
              documentación concretas.
            </p>

            <h2>3. Condiciones de uso</h2>
            <p>
              El acceso al sitio es libre y gratuito. La persona usuaria se
              compromete a utilizar los contenidos de forma lícita y a no realizar
              acciones que puedan dañar el sitio, su disponibilidad o los derechos
              de terceros.
            </p>

            <h2>4. Propiedad intelectual</h2>
            <p>
              Los textos, la identidad visual, el código y los elementos gráficos
              de este sitio pertenecen al Estudio o se utilizan con autorización.
              No se permite su reproducción total o parcial con fines comerciales
              sin consentimiento previo y por escrito.
            </p>

            <h2>5. Enlaces externos</h2>
            <p>
              El sitio puede incluir enlaces a páginas de terceros. El Estudio no
              controla sus contenidos ni asume responsabilidad por ellos.
            </p>

            <h2>6. Responsabilidad</h2>
            <p>
              El Estudio adopta medidas razonables para mantener la información
              actualizada y el sitio disponible, pero no garantiza la ausencia de
              errores ni la continuidad ininterrumpida del servicio. Los plazos y
              resultados de un trámite dependen de terceros y no pueden
              garantizarse.
            </p>

            <h2>7. Legislación aplicable</h2>
            <p>
              Este aviso se rige por la legislación de la República Argentina. Para
              cualquier controversia derivada del uso del sitio serán competentes
              los tribunales ordinarios de {site.address.city}, Provincia de{" "}
              {site.address.province}.
            </p>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
