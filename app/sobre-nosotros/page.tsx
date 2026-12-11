import type { Metadata } from "next";

import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ProcessSection } from "@/components/process-section";
import { ValuesSection } from "@/components/values-section";
import { site } from "@/content/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Sobre nosotros",
  description:
    "Un estudio en La Plata que integra asesoría jurídica y gestoría administrativa, con un interlocutor claro para cada asunto.",
  path: "/sobre-nosotros/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Sobre nosotros", path: "/sobre-nosotros/" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Un estudio pensado para resolver, no para complicar."
        lead="Reunimos abogados y gestores en un mismo equipo porque los asuntos reales casi nunca son solo jurídicos ni solo administrativos."
        trail={trail}
      />

      <section className="section" aria-labelledby="enfoque-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Nuestro enfoque</p>
            <h2 className="split__title" id="enfoque-title">
              Una sola mesa de trabajo.
            </h2>
            <p className="note mt-5">
              Trabajamos con particulares, comercios y pymes de {site.address.city}{" "}
              y del Gran La Plata. La atención puede ser presencial o por
              videollamada, según lo que resulte más práctico para cada persona.
            </p>
          </div>

          <div className="prose">
            <p>
              La mayoría de las consultas llegan con una mezcla de problemas: una
              sucesión que depende de un trámite registral, una sociedad que
              necesita ordenar su situación fiscal, un despido con documentación
              incompleta. Cuando la parte legal y la administrativa se trabajan por
              separado, el expediente avanza a distintas velocidades y el cliente
              termina coordinando entre despachos.
            </p>
            <p>
              Nuestra forma de trabajar es la inversa. Un responsable toma el
              asunto, arma el mapa completo —incluidos los trámites— y coordina las
              piezas internas. Usted habla con una sola persona y recibe
              explicaciones en lenguaje llano, no un listado de artículos.
            </p>
            <p>
              Antes de iniciar cualquier actuación presentamos el alcance y los
              honorarios por escrito. Si el asunto no es viable o no es para
              nosotros, lo decimos en la primera conversación.
            </p>
          </div>
        </div>
      </section>

      <ValuesSection />
      <ProcessSection />

      <section className="section" aria-labelledby="compromiso-title">
        <div className="container split">
          <div>
            <p className="eyebrow">Compromiso</p>
            <h2 className="split__title" id="compromiso-title">
              Lo que no hacemos.
            </h2>
          </div>
          <div className="prose">
            <p>
              No prometemos resultados ni plazos que dependan de un juzgado o de un
              organismo. No publicamos credenciales, cifras de casos ni
              testimonios que no podamos respaldar. No cobramos por una gestión
              sin explicar antes qué incluye.
            </p>
            <p>
              La información publicada en este sitio es general y no reemplaza el
              asesoramiento sobre un caso concreto. {site.legalNote}
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
