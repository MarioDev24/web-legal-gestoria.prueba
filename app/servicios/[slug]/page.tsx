import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { services, getService } from "@/content/services";
import { site } from "@/content/site";
import {
  breadcrumbSchema,
  faqSchema,
  serviceMetadata,
} from "@/lib/seo";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return serviceMetadata(service);
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const trail = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios/" },
    { name: service.title, path: `/servicios/${service.slug}/` },
  ];

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={service.title}
        lead={service.lead}
        trail={trail}
      />

      <section className="section" aria-labelledby="detalle-title">
        <div className="container service-layout">
          <div className="prose">
            <h2 id="detalle-title">Cómo abordamos el asunto</h2>
            <p>{service.intro}</p>

            <h2>Qué incluye</h2>
            <ul>
              {service.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <p className="audience">
              <strong>A quién está dirigido.</strong> {service.audience}
            </p>

            <h2>Preguntas frecuentes</h2>
            <Faq items={service.faq} group={`faq-${service.slug}`} />
          </div>

          <aside className="service-aside" aria-label="Contacto y áreas relacionadas">
            <div className="aside-card">
              <h2 className="aside-card__title">Conversemos sobre su caso</h2>
              <p className="aside-card__text">
                Revisamos la documentación y le explicamos las opciones antes de
                que decida. La primera conversación no lo compromete a contratar.
              </p>
              <Link className="btn btn--gold btn--block" href="/contacto/">
                Solicitar una consulta
              </Link>
            </div>

            <div className="aside-contact">
              <h2 className="aside-card__title">Contacto directo</h2>
              <ul>
                <li>
                  <Icon name="phone" size={16} />
                  <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
                </li>
                <li>
                  <Icon name="mail" size={16} />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <Icon name="pin" size={16} />
                  <span>
                    {site.address.street}, {site.address.city}
                  </span>
                </li>
              </ul>
            </div>

            <div className="aside-contact">
              <h2 className="aside-card__title">Otras áreas</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Icon name={item.icon} size={16} />
                    <Link href={`/servicios/${item.slug}/`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        lead={`Cuéntenos qué ocurrió y qué documentación tiene sobre ${service.title.toLowerCase()}. Le respondemos con los pasos concretos que siguen.`}
      />

      <JsonLd data={breadcrumbSchema(trail)} />
      <JsonLd data={faqSchema(service.faq)} />
    </>
  );
}
