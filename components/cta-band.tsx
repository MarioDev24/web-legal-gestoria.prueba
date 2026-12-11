import Link from "next/link";

import { Icon } from "@/components/icon";
import { site } from "@/content/site";

type CtaBandProps = {
  title?: string;
  lead?: string;
  ctaLabel?: string;
};

export function CtaBand({
  title = "¿Tiene un asunto en marcha o una decisión por tomar?",
  lead = "Cuéntenos su caso. Revisamos la documentación, le explicamos las opciones y acordamos el alcance por escrito antes de empezar.",
  ctaLabel = "Solicitar una consulta",
}: CtaBandProps) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container cta-band__inner">
        <div className="cta-band__text">
          <h2 className="cta-band__title" id="cta-title">
            {title}
          </h2>
          <p className="cta-band__lead">{lead}</p>
        </div>
        <div className="cta-band__actions">
          <Link className="btn btn--gold" href="/contacto/">
            {ctaLabel}
          </Link>
          <a className="cta-band__phone" href={`tel:${site.phoneHref}`}>
            <Icon name="phone" size={16} />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
