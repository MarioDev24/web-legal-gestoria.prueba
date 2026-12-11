"""Aplicación Flask y rutas del sitio estático de Lex & Gestión."""

from __future__ import annotations

import json
import os
from datetime import date
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, Response, abort, render_template
from flask_frozen import Freezer

BASE_DIR = Path(__file__).resolve().parent
CONTENT_DIR = BASE_DIR / "content"

load_dotenv(BASE_DIR / ".env")


def _load_json(name: str) -> list | dict:
    path = CONTENT_DIR / name
    with path.open(encoding="utf-8") as handle:
        return json.load(handle)


SITE: dict = _load_json("site.json")
SERVICES: list[dict] = _load_json("services.json")
TEAM: dict = _load_json("team.json")
FAQS: list[dict] = _load_json("faqs.json")

SERVICE_BY_SLUG = {service["slug"]: service for service in SERVICES}

app = Flask(__name__)
app.config.update(
    FREEZER_DESTINATION=str(BASE_DIR / "dist"),
    FREEZER_RELATIVE_URLS=False,
    FREEZER_IGNORE_404_NOT_FOUND=False,
    SITE_URL=os.getenv("SITE_URL", SITE["url"]).rstrip("/"),
    CONTACT_ENDPOINT=os.getenv("CONTACT_ENDPOINT", "").strip(),
    ENABLE_COOKIE_BANNER=os.getenv("ENABLE_COOKIE_BANNER", "0") == "1",
)

freezer = Freezer(app)


def _legal_service_schema() -> dict:
    address = SITE["address"]
    schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": SITE["brand"],
        "description": SITE["description"],
        "url": app.config["SITE_URL"],
        "telephone": SITE["phone"],
        "email": SITE["email"],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": address["street"],
            "postalCode": address["postal_code"],
            "addressLocality": address["city"],
            "addressRegion": address["province"],
            "addressCountry": "ES",
        },
        "areaServed": {"@type": "City", "name": address["city"]},
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": block["days"],
                "opens": block["opens"],
                "closes": block["closes"],
            }
            for block in SITE["opening_hours"]
        ],
    }
    return schema


@app.context_processor
def inject_globals() -> dict:
    return {
        "site": SITE,
        "services": SERVICES,
        "team": TEAM,
        "current_year": date.today().year,
        "site_url": app.config["SITE_URL"],
        "contact_endpoint": app.config["CONTACT_ENDPOINT"],
        "enable_cookie_banner": app.config["ENABLE_COOKIE_BANNER"],
        "legal_service": _legal_service_schema(),
        "legal_note": SITE["legal_note"],
    }


def _faq_schema(faqs: list[dict]) -> dict:
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": item["question"],
                "acceptedAnswer": {"@type": "Answer", "text": item["answer"]},
            }
            for item in faqs
        ],
    }


def _breadcrumb_schema(breadcrumbs: list[dict]) -> dict:
    base = app.config["SITE_URL"]
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": index,
                "name": item["label"],
                "item": f"{base}{item['url']}",
            }
            for index, item in enumerate(breadcrumbs, start=1)
        ],
    }


def render_page(
    template: str,
    *,
    page: str,
    title: str,
    description: str,
    canonical: str,
    faqs: list[dict] | None = None,
    breadcrumbs: list[dict] | None = None,
    **kwargs: object,
):
    """Renderiza una página con los metadatos y datos estructurados obligatorios."""
    return render_template(
        template,
        page=page,
        page_title=title,
        meta_description=description,
        canonical=canonical,
        faqs=faqs or [],
        breadcrumbs=breadcrumbs or [],
        faq_schema=_faq_schema(faqs) if faqs else None,
        breadcrumb_schema=_breadcrumb_schema(breadcrumbs) if breadcrumbs else None,
        **kwargs,
    )


def _public_paths() -> list[str]:
    paths = [
        "/",
        "/servicios/",
        "/sobre-nosotros/",
        "/equipo/",
        "/contacto/",
        "/aviso-legal/",
        "/privacidad/",
        "/cookies/",
    ]
    paths.extend(f"/servicios/{service['slug']}/" for service in SERVICES)
    return paths


@app.route("/")
def home():
    return render_page(
        "pages/index.html",
        page="inicio",
        title="Lex & Gestión — Asesoría jurídica y gestoría en Madrid",
        description=SITE["description"],
        canonical="/",
        faqs=FAQS,
    )


@app.route("/servicios/")
def services_index():
    return render_page(
        "pages/servicios.html",
        page="servicios",
        title="Servicios jurídicos y de gestoría — Lex & Gestión",
        description=(
            "Derecho civil, familia, laboral, fiscal, mercantil y gestoría administrativa. "
            "Áreas de práctica del despacho Lex & Gestión en Madrid."
        ),
        canonical="/servicios/",
    )


@app.route("/servicios/<slug>/")
def service_detail(slug: str):
    service = SERVICE_BY_SLUG.get(slug)
    if service is None:
        abort(404)
    return render_page(
        "pages/servicio.html",
        page="servicios",
        title=service["seo"]["title"],
        description=service["seo"]["description"],
        canonical=f"/servicios/{slug}/",
        service=service,
        faqs=service.get("faq", []),
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Servicios", "url": "/servicios/"},
            {"label": service["title"], "url": f"/servicios/{slug}/"},
        ],
    )


@app.route("/sobre-nosotros/")
def about():
    return render_page(
        "pages/nosotros.html",
        page="nosotros",
        title="Sobre nosotros — Lex & Gestión",
        description=(
            "Un despacho de asesoría jurídica y gestoría en Madrid que combina criterio técnico, "
            "lenguaje claro y acompañamiento real."
        ),
        canonical="/sobre-nosotros/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Sobre nosotros", "url": "/sobre-nosotros/"},
        ],
    )


@app.route("/equipo/")
def team_page():
    return render_page(
        "pages/equipo.html",
        page="equipo",
        title="Equipo — Lex & Gestión",
        description=(
            "Equipo multidisciplinar de abogados y gestores en Madrid. Derecho civil, familia, "
            "laboral, fiscal, mercantil y gestoría administrativa."
        ),
        canonical="/equipo/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Equipo", "url": "/equipo/"},
        ],
    )


@app.route("/contacto/")
def contact():
    return render_page(
        "pages/contacto.html",
        page="contacto",
        title="Contacto — Lex & Gestión",
        description=(
            "Solicite una consulta con Lex & Gestión en Madrid. Atención presencial u online "
            "para asuntos jurídicos, fiscales y de gestoría."
        ),
        canonical="/contacto/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Contacto", "url": "/contacto/"},
        ],
    )


@app.route("/aviso-legal/")
def legal_notice():
    return render_page(
        "pages/legal/aviso-legal.html",
        page="legal",
        title="Aviso legal — Lex & Gestión",
        description="Aviso legal e información sobre el titular del sitio web de Lex & Gestión.",
        canonical="/aviso-legal/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Aviso legal", "url": "/aviso-legal/"},
        ],
    )


@app.route("/privacidad/")
def privacy():
    return render_page(
        "pages/legal/privacidad.html",
        page="legal",
        title="Política de privacidad — Lex & Gestión",
        description=(
            "Información sobre el tratamiento de datos personales en el sitio web de Lex & Gestión."
        ),
        canonical="/privacidad/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Privacidad", "url": "/privacidad/"},
        ],
    )


@app.route("/cookies/")
def cookies():
    return render_page(
        "pages/legal/cookies.html",
        page="legal",
        title="Política de cookies — Lex & Gestión",
        description="Información sobre el uso de cookies en el sitio web de Lex & Gestión.",
        canonical="/cookies/",
        breadcrumbs=[
            {"label": "Inicio", "url": "/"},
            {"label": "Cookies", "url": "/cookies/"},
        ],
    )


@app.route("/404.html")
def not_found_page():
    """Página 404 estática que Nginx servirá para rutas inexistentes."""
    return render_page(
        "pages/404.html",
        page="404",
        title="Página no encontrada — Lex & Gestión",
        description="La página solicitada no existe o ha cambiado de ubicación.",
        canonical="/404.html",
    )


@app.errorhandler(404)
def handle_404(_error):
    return (
        render_page(
            "pages/404.html",
            page="404",
            title="Página no encontrada — Lex & Gestión",
            description="La página solicitada no existe o ha cambiado de ubicación.",
            canonical="/404.html",
        ),
        404,
    )


@app.route("/sitemap.xml")
def sitemap():
    return Response(
        render_template("sitemap.xml", paths=_public_paths(), site_url=app.config["SITE_URL"]),
        mimetype="application/xml",
    )


@app.route("/robots.txt")
def robots():
    body = f"User-agent: *\nAllow: /\n\nSitemap: {app.config['SITE_URL']}/sitemap.xml\n"
    return Response(body, mimetype="text/plain")


@app.route("/favicon.ico")
def favicon():
    """Favicon clásico para navegadores que lo solicitan automáticamente."""
    return Response(
        (BASE_DIR / "static" / "icons" / "favicon.ico").read_bytes(),
        mimetype="image/vnd.microsoft.icon",
    )


@freezer.register_generator
def service_urls():
    for service in SERVICES:
        yield "service_detail", {"slug": service["slug"]}


if __name__ == "__main__":
    app.run(debug=True)
