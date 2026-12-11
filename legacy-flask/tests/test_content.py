"""Tests de integridad del contenido editado en content/*.json."""

from __future__ import annotations

from pathlib import Path

import pytest

from app import FAQS, SERVICES, SITE, TEAM

BASE_DIR = Path(__file__).resolve().parent.parent
SPRITE = (BASE_DIR / "static" / "icons" / "sprite.svg").read_text(encoding="utf-8")


def test_services_have_unique_slugs():
    slugs = [service["slug"] for service in SERVICES]
    assert len(slugs) == len(set(slugs))


@pytest.mark.parametrize("service", SERVICES, ids=[service["slug"] for service in SERVICES])
def test_service_has_required_fields(service):
    required = {
        "slug",
        "title",
        "summary",
        "lead",
        "intro",
        "audience",
        "bullets",
        "icon",
        "faq",
        "seo",
    }
    assert required.issubset(service)
    assert service["bullets"]
    assert all(isinstance(item, str) and item.strip() for item in service["bullets"])
    assert service["seo"]["title"].strip()
    assert service["seo"]["description"].strip()


@pytest.mark.parametrize("service", SERVICES, ids=[service["slug"] for service in SERVICES])
def test_service_icon_exists_in_sprite(service):
    assert f'id="icon-{service["icon"]}"' in SPRITE


@pytest.mark.parametrize("service", SERVICES, ids=[service["slug"] for service in SERVICES])
def test_service_seo_lengths(service):
    description = service["seo"]["description"]
    assert 60 <= len(description) <= 170
    assert service["seo"]["title"].endswith("— Lex & Gestión")


@pytest.mark.parametrize("item", FAQS)
def test_home_faqs_are_complete(item):
    assert item["question"].strip().endswith("?")
    assert len(item["answer"]) >= 60


@pytest.mark.parametrize("service", SERVICES, ids=[service["slug"] for service in SERVICES])
@pytest.mark.parametrize("index", range(2))
def test_service_faqs_are_complete(service, index):
    item = service["faq"][index]
    assert item["question"].strip().endswith("?")
    assert len(item["answer"]) >= 60


def test_site_has_required_contact_data():
    assert SITE["brand"].strip()
    assert SITE["email"].count("@") == 1
    assert SITE["phone"].strip()
    assert SITE["url"].startswith("https://")
    assert not SITE["url"].endswith("/")
    assert SITE["address"]["city"].strip()
    assert SITE["hours"]
    assert SITE["legal_note"].strip()


def test_team_areas_are_complete():
    assert TEAM["intro"].strip()
    assert len(TEAM["areas"]) >= 3
    for area in TEAM["areas"]:
        assert area["title"].strip()
        assert area["description"].strip()
        assert area["tags"]


def test_no_lorem_ipsum_in_content():
    for path in (BASE_DIR / "content").glob("*.json"):
        assert "lorem ipsum" not in path.read_text(encoding="utf-8").lower()


def test_public_pages_avoid_placeholder_links():
    forbidden = ['href="#"']
    for template in (BASE_DIR / "templates").rglob("*.html"):
        text = template.read_text(encoding="utf-8")
        for needle in forbidden:
            assert needle not in text, f"{needle} encontrado en {template}"
