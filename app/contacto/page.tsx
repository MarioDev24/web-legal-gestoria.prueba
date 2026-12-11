import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { ContactInfo } from "@/components/contact-info";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contacto",
  description:
    "Solicite una consulta jurídica o de gestoría en La Plata. Atención presencial y por videollamada, con cita previa.",
  path: "/contacto/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Contacto", path: "/contacto/" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Cuéntenos su caso."
        lead={`Escríbanos o llame al ${site.phone}. Revisamos la consulta, le indicamos si podemos ayudarle y coordinamos una primera conversación.`}
        trail={trail}
        meta={
          <>
            <span>{site.address.city}, {site.address.province}</span>
            <span>Atención presencial y por videollamada</span>
            <span>Con cita previa</span>
          </>
        }
      />

      <section className="section" aria-labelledby="form-title">
        <div className="container contact-layout">
          <ContactForm />
          <ContactInfo />
        </div>
        <div className="container">
          <p className="note mt-6">
            No envíe documentación sensible en el primer mensaje: primero
            acordamos el canal y la forma de compartirla. La información que
            reciba este sitio se usa únicamente para responder a su consulta.
          </p>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
