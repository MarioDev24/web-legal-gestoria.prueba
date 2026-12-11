import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ProcessSection } from "@/components/process-section";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/content/services";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Servicios jurídicos y de gestoría",
  description:
    "Derecho civil, familia, laboral, fiscal, societario y gestoría administrativa en La Plata. Conozca cómo trabajamos cada área.",
  path: "/servicios/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Servicios", path: "/servicios/" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Servicios jurídicos y de gestoría"
        lead="Seis áreas conectadas. Si su asunto necesita más de una, coordinamos el trabajo dentro del mismo equipo y con un único interlocutor."
        trail={trail}
        meta={
          <>
            <span>Particulares y pymes</span>
            <span>Atención presencial y por videollamada</span>
            <span>La Plata, Buenos Aires</span>
          </>
        }
      />

      <section className="section section--tight" aria-labelledby="areas-title">
        <div className="container">
          <h2 className="sr-only" id="areas-title">
            Áreas de práctica
          </h2>
          <div className="services__grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <p className="note mt-6">
            ¿Su asunto no encaja en ninguna de estas áreas? Escríbanos: si no
            podemos atenderlo, se lo diremos en la primera conversación y le
            orientaremos sobre dónde consultar.
          </p>

          <p className="mt-5">
            <Link className="link-arrow" href="/contacto/">
              Cuéntenos su caso
              <Icon name="arrow-right" size={16} />
            </Link>
          </p>
        </div>
      </section>

      <ProcessSection />
      <CtaBand />
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
