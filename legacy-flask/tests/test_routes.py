"""Tests de rutas, metadatos y enlaces internos del sitio."""

from __future__ import annotations

from html.parser import HTMLParser

import pytest

from app import SERVICES, app

PUBLIC_PATHS = [
    "/",
    "/servicios/",
    "/sobre-nosotros/",
    "/equipo/",
    "/contacto/",
    "/aviso-legal/",
    "/privacidad/",
    "/cookies/",
] + [f"/servicios/{service['slug']}/" for service in SERVICES]


class _LinkCollector(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.links: list[str] = []
        self.h1_count = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag == "h1":
            self.h1_count += 1
        for name in ("href", "src"):
            value = attributes.get(name)
            if value:
                self.links.append(value)


@pytest.fixture()
def client():
    app.config.update(TESTING=True)
    with app.test_client() as test_client:
        yield test_client


@pytest.mark.parametrize("path", PUBLIC_PATHS)
def test_public_pages_respond_200(client, path):
    response = client.get(path)
    assert response.status_code == 200
    assert b"<h1" in response.data


@pytest.mark.parametrize("path", PUBLIC_PATHS)
def test_public_pages_have_single_h1(client, path):
    collector = _LinkCollector()
    collector.feed(client.get(path).get_data(as_text=True))
    assert collector.h1_count == 1


@pytest.mark.parametrize("path", PUBLIC_PATHS)
def test_public_pages_have_meta(client, path):
    response = client.get(path)
    html = response.get_data(as_text=True)
    assert '<meta name="description" content="' in html
    assert '<link rel="canonical" href="' in html
    assert '<meta property="og:title" content="' in html


def test_404_page_and_error_handler(client):
    assert client.get("/404.html").status_code == 200
    response = client.get("/esta-pagina-no-existe/")
    assert response.status_code == 404
    assert b"No encontramos esta p" in response.data


def test_sitemap_lists_all_public_paths(client):
    response = client.get("/sitemap.xml")
    assert response.status_code == 200
    assert response.mimetype == "application/xml"
    body = response.get_data(as_text=True)
    for path in PUBLIC_PATHS:
        assert f"<loc>https://lexygestion.example{path}</loc>" in body


def test_robots_points_to_sitemap(client):
    response = client.get("/robots.txt")
    assert response.status_code == 200
    assert "Sitemap: https://lexygestion.example/sitemap.xml" in response.get_data(as_text=True)


def test_home_includes_faq_schema(client):
    body = client.get("/").get_data(as_text=True)
    assert '"@type": "FAQPage"' in body
    assert '"@type": "LegalService"' in body


def test_service_page_includes_breadcrumb_schema(client):
    body = client.get("/servicios/derecho-civil/").get_data(as_text=True)
    assert '"@type": "BreadcrumbList"' in body
    assert '"@type": "FAQPage"' in body


def test_contact_falls_back_when_endpoint_is_not_configured(client, monkeypatch):
    monkeypatch.setitem(app.config, "CONTACT_ENDPOINT", "")
    body = client.get("/contacto/").get_data(as_text=True)
    assert "Escríbanos directamente" in body
    assert 'class="contact-form"' not in body


def test_contact_shows_form_when_endpoint_is_configured(client, monkeypatch):
    monkeypatch.setitem(app.config, "CONTACT_ENDPOINT", "https://forms.example/contacto")
    body = client.get("/contacto/").get_data(as_text=True)
    assert 'class="contact-form"' in body
    assert 'action="https://forms.example/contacto"' in body
    assert 'name="_gotcha"' in body


def test_internal_links_and_assets_resolve(client):
    checked: set[str] = set()
    for path in PUBLIC_PATHS:
        collector = _LinkCollector()
        collector.feed(client.get(path).get_data(as_text=True))
        for link in collector.links:
            if link.startswith(("http://", "https://", "mailto:", "tel:", "#")):
                continue
            if not link.startswith("/"):
                continue
            internal = link.split("#", 1)[0]
            if not internal or internal in checked:
                continue
            checked.add(internal)
            response = client.get(internal)
            assert response.status_code == 200, f"Enlace roto {internal} en {path}"

    assert checked
