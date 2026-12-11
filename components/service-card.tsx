import Link from "next/link";

import { Icon } from "@/components/icon";
import type { Service } from "@/content/types";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card__top">
        <span className="service-card__badge">
          <Icon name={service.icon} size={24} />
        </span>
      </div>
      <h3 className="service-card__title">
        <Link className="service-card__link" href={`/servicios/${service.slug}/`}>
          {service.title}
        </Link>
      </h3>
      <p className="service-card__summary">{service.summary}</p>
      <p className="service-card__foot" aria-hidden="true">
        Ver área
        <Icon name="arrow-right" size={18} />
      </p>
    </article>
  );
}
