"""Genera el sitio estático en dist/ y verifica que los archivos clave existan."""

from __future__ import annotations

import sys

from app import BASE_DIR, SERVICES, freezer

DIST = BASE_DIR / "dist"

REQUIRED = [
    "index.html",
    "404.html",
    "favicon.ico",
    "robots.txt",
    "sitemap.xml",
    "servicios/index.html",
    "sobre-nosotros/index.html",
    "equipo/index.html",
    "contacto/index.html",
    "aviso-legal/index.html",
    "privacidad/index.html",
    "cookies/index.html",
    "static/css/main.css",
    "static/js/main.js",
]


def main() -> int:
    freezer.freeze()

    required = REQUIRED + [f"servicios/{service['slug']}/index.html" for service in SERVICES]
    missing = [path for path in required if not (DIST / path).exists()]

    if missing:
        print("Build incompleto. Faltan:", file=sys.stderr)
        for path in missing:
            print(f"  - dist/{path}", file=sys.stderr)
        return 1

    print(f"Sitio generado en {DIST}")
    print(f"Archivos verificados: {len(required)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
