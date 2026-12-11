import Link from "next/link";

import { Brand } from "@/components/brand";
import { Icon } from "@/components/icon";
import { services } from "@/content/services";
import { site } from "@/content/site";

const navigation = [
  { href: "/servicios/", label: "Servicios" },
  { href: "/sobre-nosotros/", label: "Sobre nosotros" },
  { href: "/equipo/", label: "Equipo" },
  { href: "/contacto/", label: "Contacto" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div>
          <Brand />
          <p className="site-footer__intro">
            Asesoría jurídica y gestoría administrativa en {site.address.city}.
            Coordinamos la parte legal y la administrativa de cada asunto con un
            único interlocutor.
          </p>
        </div>

        <div>
          <h2 className="site-footer__column-title">Navegación</h2>
          <ul className="site-footer__list">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__column-title">Áreas</h2>
          <ul className="site-footer__list">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicios/${service.slug}/`}>
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer__column-title">Contacto</h2>
          <ul className="site-footer__contact">
            <li>
              <Icon name="pin" size={16} />
              <address>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.province}
                <br />
                {site.address.postalCode}, {site.address.country}
              </address>
            </li>
            <li>
              <Icon name="phone" size={16} />
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
            </li>
            <li>
              <Icon name="mail" size={16} />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <Icon name="clock" size={16} />
              <span>
                {site.hours.map((entry) => `${entry.label}: ${entry.time}`).join(" · ")}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {year} {site.name}. {site.legalNote}
        </p>
        <ul className="site-footer__legal">
          <li>
            <Link href="/aviso-legal/">Aviso legal</Link>
          </li>
          <li>
            <Link href="/privacidad/">Privacidad</Link>
          </li>
          <li>
            <Link href="/cookies/">Cookies</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
