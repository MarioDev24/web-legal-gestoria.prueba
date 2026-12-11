import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { ProcessSection } from "@/components/process-section";
import { SectionHead } from "@/components/section-head";
import { ServiceCard } from "@/components/service-card";
import { ValuesSection } from "@/components/values-section";
import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { createMetadata, faqSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: `Asesoría jurídica y gestoría en ${site.address.city}`,
  description: site.description,
  path: "/",
  inverted: true,
});

const facts = [
  "Atención presencial y por videollamada",
  "Particulares, comercios y pymes",
  "Coordinación jurídica y administrativa",
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">{site.address.city} · Buenos Aires</p>
            <h1 className="hero__title">
              Asesoría jurídica y gestoría con criterio.
            </h1>
            <p className="hero__lead">
              Acompañamos a particulares y pymes de La Plata en las decisiones
              legales y en los trámites que las sostienen. Un equipo, un
              interlocutor y un plan claro desde la primera reunión.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--primary" href="/contacto/">
                Solicitar una consulta
              </Link>
              <Link className="btn btn--ghost" href="/servicios/">
                Ver servicios
              </Link>
            </div>
            <ul className="hero__facts">
              {facts.map((fact) => (
                <li className="hero__fact" key={fact}>
                  <Icon name="check" size={16} />
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__panel">
            <div className="hero__panel-head">
              <span className="hero__monogram">{site.initials}</span>
              <p className="hero__place">
                <strong>{site.address.city}</strong>
                {site.address.province}
              </p>
            </div>

            <p className="hero__statement">
              Derecho y gestión administrativa, en el mismo equipo.
            </p>

            <ul className="hero__panel-list">
              <li>
                <Icon name="pin" size={16} />
                <span>
                  {site.address.street}, {site.address.city}
                </span>
              </li>
              <li>
                <Icon name="clock" size={16} />
                <span>
                  {site.hours[0].label}: {site.hours[0].time} · con cita previa
                </span>
              </li>
              <li>
                <Icon name="phone" size={16} />
                <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
              </li>
            </ul>

            <Link className="hero__panel-link" href="/contacto/">
              Cómo llegar y contactar
              <Icon name="arrow-up-right" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <div className="areas-strip">
        <div className="container">
          <ul className="areas-strip__list" aria-label="Áreas de práctica">
            {services.map((service) => (
              <li key={service.slug}>{service.shortTitle}</li>
            ))}
          </ul>
        </div>
      </div>

      <section className="section" aria-labelledby="servicios-title">
        <div className="container">
          <SectionHead
            eyebrow="Áreas de práctica"
            title="Seis áreas, un mismo criterio de trabajo."
            lead="Cada asunto empieza con una conversación y una revisión de la documentación. A partir de ahí, definimos el camino posible y lo dejamos por escrito."
            action={{ href: "/servicios/", label: "Ver todos los servicios" }}
            id="servicios-title"
          />

          <div className="services__grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <ValuesSection />

      <section className="section" aria-labelledby="faq-title">
        <div className="container faq">
          <div className="faq__aside">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className="faq__title" id="faq-title">
              Antes de la primera consulta
            </h2>
            <p className="faq__lead">
              Las dudas que más se repiten cuando alguien nos escribe por primera
              vez.
            </p>
            <p className="mt-5">
              <Link className="link-arrow" href="/contacto/">
                Hacer una consulta
                <Icon name="arrow-right" size={16} />
              </Link>
            </p>
          </div>

          <Faq items={faqs} group="home" />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
