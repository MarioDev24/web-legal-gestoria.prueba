import Link from "next/link";

import { Icon } from "@/components/icon";
import { services } from "@/content/services";
import { site } from "@/content/site";

export function ContactInfo() {
  return (
    <div className="contact-panel">
      <div className="contact-block">
        <h2 className="contact-block__title">Datos de contacto</h2>
        <ul className="contact-list">
          <li>
            <Icon name="pin" size={18} />
            <address>
              {site.address.street}
              <br />
              {site.address.city}, {site.address.province}
              <br />
              {site.address.postalCode}, {site.address.country}
            </address>
          </li>
          <li>
            <Icon name="phone" size={18} />
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </li>
          <li>
            <Icon name="mail" size={18} />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
        </ul>
        <p className="contactmap">
          <a
            className="link-arrow"
            href="https://maps.google.com/?q=La+Plata+Buenos+Aires"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver la zona en el mapa
            <Icon name="arrow-up-right" size={16} />
          </a>
        </p>
      </div>

      <div className="contact-block">
        <h2 className="contact-block__title">Horario de atención</h2>
        <dl className="contact-hours">
          {site.hours.map((entry) => (
            <div key={entry.label}>
              <dt>{entry.label}</dt>
              <dd>{entry.time}</dd>
            </div>
          ))}
        </dl>
        <p className="contactmap text-muted">
          La atención puede ser presencial en {site.address.city} o por
          videollamada, con cita previa.
        </p>
      </div>

      <div className="contact-block">
        <h2 className="contact-block__title">Zona de atención</h2>
        <ul className="contact-zones">
          {site.serviceArea.map((zone) => (
            <li className="tag" key={zone}>
              {zone}
            </li>
          ))}
        </ul>
        <p className="contactmap text-muted">
          Atendemos en el estudio de {site.address.city} y por videollamada para
          el resto de la provincia.
        </p>
      </div>

      <div className="contact-block">
        <h2 className="contact-block__title">Áreas de práctica</h2>
        <ul className="contact-list">
          {services.map((service) => (
            <li key={service.slug}>
              <Icon name={service.icon} size={18} />
              <Link href={`/servicios/${service.slug}/`}>{service.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
