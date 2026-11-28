"""Genera la identidad visual de NeXo IA (logo, favicons, imagen social).

Uso: python3 scripts/build_assets.py /ruta/a/fuentes
Requiere: fontTools, Pillow, rsvg-convert e ImageMagick (convert).
Las fuentes (Fraunces, JetBrains Mono, Manrope) se convierten a trazos para que
el logo no dependa de fuentes instaladas.
"""
import os
import subprocess
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

INK = "#0E1726"
PAPER = "#F5F2EC"
ORANGE = "#FF5B1F"
LINE = "#E4DED3"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")


def load_instance(path, axes):
    return instantiateVariableFont(TTFont(path), axes)


def text_path(font, text, size, x, y, tracking=0.0):
    """Devuelve (d, ancho) del texto convertido a trazo SVG con línea base en y."""
    glyph_set = font.getGlyphSet()
    cmap = font.getBestCmap()
    upm = font["head"].unitsPerEm
    scale = size / upm
    cursor = x
    parts = []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyph_set)
        glyph_set[name].draw(TransformPen(pen, (scale, 0, 0, -scale, cursor, y)))
        parts.append(pen.getCommands())
        cursor += glyph_set[name].width * scale + tracking
    return " ".join(parts), cursor - x - tracking


def mark(fg, accent, ox=0.0, oy=0.0, s=1.0):
    """Marca N-nexo en una rejilla de 40x40 (dos procesos unidos por un nexo)."""
    def r(x, y, w, h):
        return (f'<rect x="{ox + x * s:.2f}" y="{oy + y * s:.2f}" width="{w * s:.2f}" '
                f'height="{h * s:.2f}" rx="{3.75 * s:.2f}" fill="{fg}"/>')
    return (
        r(5, 5, 7.5, 30)
        + f'<path d="M{ox + 8.75 * s:.2f} {oy + 8.75 * s:.2f} L{ox + 31.25 * s:.2f} {oy + 31.25 * s:.2f}" '
          f'stroke="{fg}" stroke-width="{7.5 * s:.2f}" stroke-linecap="round"/>'
        + r(27.5, 17, 7.5, 18)
        + f'<circle cx="{ox + 31.25 * s:.2f}" cy="{oy + 8.75 * s:.2f}" r="{4.6 * s:.2f}" fill="{accent}"/>'
    )


def svg(w, h, body, extra=""):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" {extra}>{body}</svg>')


def write(name, content):
    with open(os.path.join(ASSETS, name), "w", encoding="utf-8") as fh:
        fh.write(content)


def lockup(fraunces, mono, fg, accent, pill_fg):
    """Logo horizontal: marca + "NeXo" + pastilla "IA". Alto 40."""
    word_d, word_w = text_path(fraunces, "NeXo", 30, 48, 30.5, tracking=-0.4)
    ia_d, ia_w = text_path(mono, "IA", 12, 0, 0)
    pill_x = 48 + word_w + 8
    pill_w = ia_w + 10
    ia_d, _ = text_path(mono, "IA", 12, pill_x + 5, 27.2)
    total_w = pill_x + pill_w + 1
    body = (
        mark(fg, accent)
        + f'<path d="{word_d}" fill="{fg}"/>'
        + f'<rect x="{pill_x:.2f}" y="15" width="{pill_w:.2f}" height="16" rx="4" fill="none" '
          f'stroke="{pill_fg}" stroke-width="1.3"/>'
        + f'<path d="{ia_d}" fill="{pill_fg}"/>'
    )
    return svg(round(total_w), 40, body, 'role="img" aria-label="NeXo IA"')


def tile(size_px):
    """Icono cuadrado (fondo tinta) para favicon y apps."""
    body = (f'<rect width="40" height="40" rx="9" fill="{INK}"/>'
            + mark(PAPER, ORANGE, ox=6, oy=6, s=0.7))
    return svg(40, 40, body).replace('width="40" height="40"', f'width="{size_px}" height="{size_px}"', 1)


def og_image(fraunces, mono, manrope):
    W, H = 1200, 630
    head_lines = ["Antes de automatizar,", "entendemos cómo", "funciona tu empresa."]
    heads = []
    for i, line in enumerate(head_lines):
        d, _ = text_path(fraunces, line, 64, 80, 268 + i * 76, tracking=-1.2)
        heads.append(f'<path d="{d}" fill="{INK}"/>')
    sub_d, _ = text_path(manrope, "Agencia de IA y automatización para pymes", 26, 80, 536)
    url_d, _ = text_path(mono, "nexoiasolutions.com", 20, 80, 572)
    logo = lockup(fraunces, mono, INK, ORANGE, INK)
    logo_inner = logo.split(">", 1)[1].rsplit("</svg>", 1)[0]

    lanes = ["Marketing", "Ventas", "Operación", "Administración"]
    panel_x, panel_y, panel_w, panel_h = 820, 70, 320, 490
    lane_h = panel_h / 4
    diag = [f'<rect x="{panel_x}" y="{panel_y}" width="{panel_w}" height="{panel_h}" rx="18" fill="{INK}"/>']
    marks = {0: 2, 1: 1, 2: 2, 3: 1}
    for i, lane in enumerate(lanes):
        y0 = panel_y + i * lane_h
        if i:
            diag.append(f'<line x1="{panel_x}" y1="{y0}" x2="{panel_x + panel_w}" y2="{y0}" '
                        f'stroke="#FFFFFF" stroke-opacity=".12"/>')
        ld, _ = text_path(mono, lane, 14, panel_x + 24, y0 + 38)
        diag.append(f'<path d="{ld}" fill="#9AA3B2"/>')
        cy = y0 + 80
        xs = [panel_x + 40 + k * 80 for k in range(4)]
        diag.append(f'<line x1="{xs[0]}" y1="{cy}" x2="{xs[-1]}" y2="{cy}" stroke="#FFFFFF" '
                    f'stroke-opacity=".35" stroke-width="2"/>')
        for k, cx in enumerate(xs):
            if k == marks[i]:
                diag.append(f'<circle cx="{cx}" cy="{cy}" r="13" fill="{ORANGE}"/>')
            else:
                diag.append(f'<circle cx="{cx}" cy="{cy}" r="8" fill="{INK}" stroke="#EEF0F3" stroke-width="2"/>')

    body = (f'<rect width="{W}" height="{H}" fill="{PAPER}"/>'
            f'<g transform="translate(80 70) scale(1.5)">{logo_inner}</g>'
            + "".join(heads)
            + f'<path d="{sub_d}" fill="#4A5363"/><path d="{url_d}" fill="#C2410C"/>'
            + "".join(diag))
    return svg(W, H, body)


def run(*cmd):
    subprocess.run(cmd, check=True)


def main(font_dir):
    fraunces = load_instance(os.path.join(font_dir, "Fraunces.ttf"),
                             {"opsz": 72, "wght": 600, "SOFT": 50, "WONK": 0})
    fraunces_og = load_instance(os.path.join(font_dir, "Fraunces.ttf"),
                                {"opsz": 96, "wght": 560, "SOFT": 50, "WONK": 0})
    mono = load_instance(os.path.join(font_dir, "JetBrainsMono.ttf"), {"wght": 600})
    manrope = load_instance(os.path.join(font_dir, "Manrope.ttf"), {"wght": 500})

    write("logo-nexo.svg", lockup(fraunces, mono, INK, ORANGE, INK))
    write("logo-nexo-light.svg", lockup(fraunces, mono, PAPER, ORANGE, PAPER))
    write("logo-mark.svg", svg(40, 40, mark(INK, ORANGE), 'role="img" aria-label="NeXo IA"'))
    write("logo-tile.svg", tile(40))

    tmp = "/tmp/nexo-build"
    os.makedirs(tmp, exist_ok=True)
    for px in (512, 180, 48, 32, 16):
        src = os.path.join(tmp, f"tile-{px}.svg")
        with open(src, "w") as fh:
            fh.write(tile(px))
        run("rsvg-convert", "-w", str(px), "-h", str(px), src, "-o", os.path.join(tmp, f"tile-{px}.png"))
    run("cp", os.path.join(tmp, "tile-512.png"), os.path.join(ASSETS, "logo-nexo.png"))
    # apple-touch-icon sin transparencia: fondo tinta completo
    run("convert", os.path.join(tmp, "tile-180.png"), "-background", INK, "-alpha", "remove",
        "-alpha", "off", os.path.join(ASSETS, "apple-touch-icon.png"))
    run("convert", os.path.join(tmp, "tile-16.png"), os.path.join(tmp, "tile-32.png"),
        os.path.join(tmp, "tile-48.png"), os.path.join(ROOT, "favicon.ico"))

    og_svg = os.path.join(tmp, "og.svg")
    with open(og_svg, "w") as fh:
        fh.write(og_image(fraunces_og, mono, manrope))
    run("rsvg-convert", "-w", "1200", "-h", "630", og_svg, "-o", os.path.join(tmp, "og.png"))
    run("convert", os.path.join(tmp, "og.png"), "-quality", "88", os.path.join(ASSETS, "og-image.jpg"))
    print("OK: assets generados")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "/tmp/fonts")
