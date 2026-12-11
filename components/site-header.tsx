"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Brand } from "@/components/brand";
import { Icon } from "@/components/icon";
import { site } from "@/content/site";

const links = [
  { href: "/servicios/", label: "Servicios" },
  { href: "/sobre-nosotros/", label: "Sobre nosotros" },
  { href: "/equipo/", label: "Equipo" },
  { href: "/contacto/", label: "Contacto" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <p className="topbar__note">
            {site.address.city} · Atención presencial y por videollamada
          </p>
          <div className="topbar__links">
            <a className="topbar__link" href={`tel:${site.phoneHref}`}>
              <Icon name="phone" size={14} />
              <span>{site.phone}</span>
            </a>
            <a className="topbar__link" href={`mailto:${site.email}`}>
              <Icon name="mail" size={14} />
              <span>{site.email}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Brand />

          <button
            ref={toggleRef}
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle__label">{open ? "Cerrar" : "Menú"}</span>
            <span className="nav-toggle__icon" aria-hidden="true" />
          </button>

          <nav
            id="site-nav"
            className="site-nav"
            aria-label="Navegación principal"
            data-open={open}
          >
            <ul className="site-nav__list">
              {links.map((link) => (
                <li className="site-nav__item" key={link.href}>
                  <Link
                    className="site-nav__link"
                    href={link.href}
                    aria-current={isCurrent(link.href) ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              className="btn btn--primary site-nav__cta"
              href="/contacto/"
              onClick={() => setOpen(false)}
            >
              Solicitar una consulta
            </Link>

            <div className="site-nav__meta">
              <a href={`tel:${site.phoneHref}`}>
                <Icon name="phone" size={15} />
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" size={15} />
                {site.email}
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
