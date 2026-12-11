import type { Metadata } from "next";
import Link from "next/link";

import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { teamAreas, teamIntro, teamNote } from "@/content/team";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Equipo",
  description:
    "Un equipo multidisciplinar que coordina la parte jurídica, fiscal y administrativa de cada asunto en La Plata.",
  path: "/equipo/",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Equipo", path: "/equipo/" },
];

export default function TeamPage() {
  return (
    <>
      <PageHero title="Un equipo, distintas especialidades." lead={teamIntro} trail={trail} />

      <section className="section" aria-labelledby="areas-equipo-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Áreas de trabajo</p>
            <h2 className="section-head__title" id="areas-equipo-title">
              Cómo se organiza el equipo
            </h2>
            <p className="section-head__lead">
              Cada asunto se asigna a un responsable, que coordina a las personas
              necesarias sin que usted tenga que repetir su historia.
            </p>
          </div>

          <div className="team-grid">
            {teamAreas.map((area) => (
              <article className="team-card" key={area.title}>
                <h3 className="team-card__title">{area.title}</h3>
                <p className="team-card__text">{area.description}</p>
                <ul className="team-card__tags">
                  {area.tags.map((tag) => (
                    <li className="tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="note mt-6">{teamNote}</p>

          <p className="mt-5">
            <Link className="link-arrow" href="/contacto/">
              Coordinar una consulta
              <Icon name="arrow-right" size={16} />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title="¿Necesita hablar con el área correcta?"
        lead="Escríbanos con un resumen del asunto y lo derivamos a la persona adecuada dentro del equipo."
      />

      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
