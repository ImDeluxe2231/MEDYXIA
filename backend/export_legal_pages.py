"""Exporta las páginas legales publicadas para el despliegue estático en Netlify.

Ejecutar desde backend con el entorno virtual activo:
    python export_legal_pages.py

Si se edita una página legal en el panel de Django, ejecutar de nuevo este
comando y publicar la nueva compilación del frontend.
"""

import os
from pathlib import Path

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

import django  # noqa: E402

django.setup()

from django.test import RequestFactory  # noqa: E402
from portal.models import ContentPage  # noqa: E402
from portal.views import public_content_page  # noqa: E402


def main():
    output = Path(__file__).resolve().parent.parent / "frontend" / "public"
    request = RequestFactory().get("/")
    for slug in ("privacidad", "terminos", "cookies"):
        if not ContentPage.objects.filter(slug=slug, published=True).exists():
            raise RuntimeError(f"La página legal '{slug}' no está publicada en Django.")
        response = public_content_page(request, slug)
        destination = output / slug / "index.html"
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(response.content)
        print(f"Exportada: {destination}")


if __name__ == "__main__":
    main()
