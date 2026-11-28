"""Verificaciones del sitio estático de NeXo IA. Uso: python3 scripts/check_site.py"""
import glob
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = sorted(glob.glob(os.path.join(ROOT, "*.html")))

FORBIDDEN = ["Falabella", "Movistar", "Smart Consulting", "Smart Prompt", "clientes/"]
TESTIMONIALS = ["Dra. Laura M.", "Carlos R.", "Dra. Natalia G.", "Sebastián P.", "Dra. Andrea C.", "Mauricio T."]
HOME_REQUIRED = ["$590.000", "$1.890.000", "Radiografía IA", 'href="/whatsapp"', "assets/js/nexo.js", "assets/css/nexo.css"]
WA_REQUIRED = ["Recepción IA", "Agenda IA", "NeXo Pro", "NeXo Growth", "$299.000", "$49.900",
               "$599.000", "$99.900", "$999.000", "$199.900", "$1.599.000", "$399.900"]


class Collector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.srcs, self.dupes = set(), [], [], set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            if a["id"] in self.ids:
                self.dupes.add(a["id"])
            self.ids.add(a["id"])
        if tag == "a" and a.get("href"):
            self.links.append(a["href"])
        for key in ("src", "href"):
            if tag in ("img", "script", "link") and a.get(key):
                self.srcs.append(a[key])


def parse(path):
    c = Collector()
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    c.feed(text)
    return c, text


def local(ref):
    return not re.match(r"^(https?:|mailto:|tel:|data:|//|javascript:)", ref)


def resolve(path, current):
    """Archivo que sirve una ruta local. Cloudflare Pages sirve /pagina desde pagina.html."""
    if path == "":
        return current
    rel = path.lstrip("/")
    if rel == "":
        return "index.html"
    if os.path.isfile(os.path.join(ROOT, rel)):
        return rel
    if os.path.isfile(os.path.join(ROOT, rel + ".html")):
        return rel + ".html"
    return None


def main():
    errors = []
    parsed = {os.path.basename(p): parse(p) for p in PAGES}
    for name, (c, text) in parsed.items():
        if c.dupes:
            errors.append(f"{name}: IDs duplicados {sorted(c.dupes)}")
        for word in FORBIDDEN:
            if word in text:
                errors.append(f"{name}: contiene texto prohibido '{word}'")
        for ref in c.links + c.srcs:
            if not local(ref):
                continue
            path, _, frag = ref.partition("#")
            path = path.split("?")[0]
            if path.endswith(".html") and ref in c.links:
                # Cloudflare Pages redirige /pagina.html a /pagina: enlazar directo a la URL limpia.
                errors.append(f"{name}: enlace interno con .html '{ref}' (usa la URL limpia)")
            target = resolve(path, name)
            if target is None:
                errors.append(f"{name}: enlace roto '{ref}'")
                continue
            if frag and target.endswith(".html") and target in parsed:
                if frag not in parsed[target][0].ids:
                    errors.append(f"{name}: ancla inexistente '{ref}'")
    _, home = parsed["index.html"]
    for s in HOME_REQUIRED:
        if s not in home:
            errors.append(f"index.html: falta '{s}'")
    for s in TESTIMONIALS:
        if s in home:
            errors.append(f"index.html: no debería tener el testimonio '{s}'")
    if "whatsapp.html" in parsed:
        _, wa = parsed["whatsapp.html"]
        for s in WA_REQUIRED + TESTIMONIALS:
            if s not in wa:
                errors.append(f"whatsapp.html: falta '{s}'")
    else:
        errors.append("falta whatsapp.html")
    if errors:
        print("\n".join(errors))
        sys.exit(1)
    print(f"OK ({len(parsed)} páginas revisadas)")


if __name__ == "__main__":
    main()
