#!/usr/bin/env python3
"""Generate painterly UI backgrounds, transparent corner stickers, and A4 PDF
backgrounds (zero text) for the pilot illustrated themes (vampire, werewolf).

Uses Pillow + deterministic noise/watercolor washes + crisp layered botanical
and gothic vector-style geometry rendered at 2x supersampling for clean edges.
Assets are placed under public/themes/<theme>/ so future custom or AI-generated
artwork can drop straight in without changing any app or PDF code.
"""

from __future__ import annotations

import math
import os
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "themes"


def clamp(v: float, lo: float = 0.0, hi: float = 255.0) -> int:
    return int(max(lo, min(hi, round(v))))


def lerp_rgb(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    t = max(0.0, min(1.0, t))
    return (
        clamp(a[0] + (b[0] - a[0]) * t),
        clamp(a[1] + (b[1] - a[1]) * t),
        clamp(a[2] + (b[2] - a[2]) * t),
    )


def add_paper_grain(img: Image.Image, strength: int, seed: int) -> Image.Image:
    """Add subtle organic parchment grain without washing out contrast."""
    rng = random.Random(seed)
    w, h = img.size
    gw, gh = max(1, w // 2), max(1, h // 2)
    noise = Image.new("L", (gw, gh))
    px = noise.load()
    for y in range(gh):
        for x in range(gw):
            px[x, y] = 128 + rng.randint(-strength, strength)
    noise = noise.resize((w, h), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(0.8))
    rgb = img.convert("RGB")
    base_px = rgb.load()
    n_px = noise.load()
    for y in range(h):
        for x in range(w):
            d = n_px[x, y] - 128
            r, g, b = base_px[x, y]
            base_px[x, y] = (clamp(r + d), clamp(g + d), clamp(b + d))
    return rgb


def watercolor_blob(
    canvas: Image.Image,
    cx: float,
    cy: float,
    rx: float,
    ry: float,
    color: tuple[int, int, int],
    alpha: int,
    seed: int,
    blur: float = 55.0,
) -> None:
    """Paint a soft organic watercolor bloom onto an RGBA canvas."""
    rng = random.Random(seed)
    w, h = canvas.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    for _ in range(7):
        ox = rng.uniform(-rx * 0.28, rx * 0.28)
        oy = rng.uniform(-ry * 0.28, ry * 0.28)
        sx = rng.uniform(0.65, 1.12)
        sy = rng.uniform(0.65, 1.12)
        a = clamp(alpha * rng.uniform(0.28, 0.52), 4, 255)
        box = (cx + ox - rx * sx, cy + oy - ry * sy, cx + ox + rx * sx, cy + oy + ry * sy)
        d.ellipse(box, fill=(*color, a))
    layer = layer.filter(ImageFilter.GaussianBlur(blur))
    canvas.alpha_composite(layer)


def make_vignette(w: int, h: int, color: tuple[int, int, int], max_alpha: int) -> Image.Image:
    layer = Image.new("RGBA", (w // 4, h // 4), (0, 0, 0, 0))
    lw, lh = layer.size
    px = layer.load()
    cx, cy = lw / 2.0, lh / 2.0
    max_d = math.hypot(cx, cy)
    for y in range(lh):
        for x in range(lw):
            t = math.hypot(x - cx, y - cy) / max_d
            a = clamp(((t - 0.35) / 0.65) ** 1.6 * max_alpha, 0, max_alpha) if t > 0.35 else 0
            px[x, y] = (*color, a)
    return layer.resize((w, h), Image.Resampling.BILINEAR)


def draw_bezier_vine(
    draw: ImageDraw.ImageDraw,
    pts: list[tuple[float, float]],
    color: tuple[int, int, int, int],
    width: int,
    steps: int = 40,
) -> list[tuple[float, float]]:
    """Sample a quadratic/cubic Bezier path and draw it cleanly."""
    out: list[tuple[float, float]] = []
    n = len(pts)
    for s in range(steps + 1):
        t = s / steps
        if n == 3:
            x = (1 - t) ** 2 * pts[0][0] + 2 * (1 - t) * t * pts[1][0] + t**2 * pts[2][0]
            y = (1 - t) ** 2 * pts[0][1] + 2 * (1 - t) * t * pts[1][1] + t**2 * pts[2][1]
        elif n == 4:
            x = (
                (1 - t) ** 3 * pts[0][0]
                + 3 * (1 - t) ** 2 * t * pts[1][0]
                + 3 * (1 - t) * t**2 * pts[2][0]
                + t**3 * pts[3][0]
            )
            y = (
                (1 - t) ** 3 * pts[0][1]
                + 3 * (1 - t) ** 2 * t * pts[1][1]
                + 3 * (1 - t) * t**2 * pts[2][1]
                + t**3 * pts[3][1]
            )
        else:
            continue
        out.append((x, y))
    if len(out) > 1:
        draw.line(out, fill=color, width=width, joint="curve")
    return out


def draw_leaf(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    length: float,
    width: float,
    angle_rad: float,
    fill: tuple[int, int, int, int],
    vein: tuple[int, int, int, int] | None = None,
) -> None:
    cos_a, sin_a = math.cos(angle_rad), math.sin(angle_rad)

    def rot(px: float, py: float) -> tuple[float, float]:
        return (cx + px * cos_a - py * sin_a, cy + px * sin_a + py * cos_a)

    pts = [
        rot(0, 0),
        rot(length * 0.28, -width * 0.55),
        rot(length * 0.68, -width * 0.36),
        rot(length, 0),
        rot(length * 0.68, width * 0.36),
        rot(length * 0.28, width * 0.55),
    ]
    draw.polygon(pts, fill=fill)
    if vein:
        draw.line([rot(length * 0.08, 0), rot(length * 0.88, 0)], fill=vein, width=max(1, int(width * 0.12)))


def draw_rose(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    radius: float,
    outer_col: tuple[int, int, int, int],
    mid_col: tuple[int, int, int, int],
    core_col: tuple[int, int, int, int],
    highlight: tuple[int, int, int, int],
) -> None:
    """Draw a layered painterly gothic rose."""
    for ring, count, r_scale, col in [
        (0, 7, 1.0, outer_col),
        (1, 6, 0.72, mid_col),
        (2, 5, 0.48, core_col),
    ]:
        for i in range(count):
            ang = i * (2 * math.pi / count) + ring * 0.45
            pr = radius * r_scale * 0.52
            px = cx + math.cos(ang) * radius * r_scale * 0.44
            py = cy + math.sin(ang) * radius * r_scale * 0.44
            draw.ellipse((px - pr, py - pr, px + pr, py + pr), fill=col)
    # Center spiral bud
    cr = radius * 0.28
    draw.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=core_col)
    for k in range(3):
        a0 = k * 115 + 15
        pad = cr * (0.35 + k * 0.22)
        draw.arc((cx - pad, cy - pad, cx + pad, cy + pad), a0, a0 + 165, fill=highlight, width=max(2, int(radius * 0.06)))


def draw_bat(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    scale: float,
    fill: tuple[int, int, int, int],
    rim: tuple[int, int, int, int],
) -> None:
    s = scale
    pts = [
        (0, -14),
        (-5, -26), (-9, -15),  # left ear
        (-24, -18), (-42, -32), (-68, -36), (-86, -24), (-96, -8),
        (-74, -6), (-64, 10), (-48, 2), (-36, 18), (-22, 10), (-12, 22),
        (0, 30),  # tail tip
        (12, 22), (22, 10), (36, 18), (48, 2), (64, 10), (74, -6),
        (96, -8), (86, -24), (68, -36), (42, -32), (24, -18),
        (9, -15), (5, -26),  # right ear
    ]
    poly = [(cx + x * s, cy + y * s) for x, y in pts]
    draw.polygon(poly, fill=fill, outline=rim)


def draw_crescent_moon(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    color: tuple[int, int, int, int],
    glow_bg: tuple[int, int, int, int] = (0, 0, 0, 0),
) -> None:
    mask = Image.new("L", (int(r * 3), int(r * 3)), 0)
    md = ImageDraw.Draw(mask)
    m = r * 1.5
    md.ellipse((m - r, m - r, m + r, m + r), fill=255)
    md.ellipse((m - r * 0.42, m - r * 1.05, m + r * 1.25, m + r * 0.82), fill=0)
    # Paint crescent onto a temp RGBA layer
    tmp = Image.new("RGBA", mask.size, (0, 0, 0, 0))
    tmp.paste(color, (0, 0), mask)
    draw._image.alpha_composite(tmp, (int(cx - m), int(cy - m)))


def draw_wolf_silhouette(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    s: float,
    fill: tuple[int, int, int, int],
) -> None:
    """Stylized howling wolf bust silhouette."""
    pts = [
        (-46, 52), (-38, 18), (-28, -4), (-16, -20), (-2, -32),
        (10, -48), (12, -34), (22, -46), (22, -30), (38, -28),
        (52, -34), (56, -28), (44, -18), (34, -14), (28, -2),
        (32, 16), (22, 34), (30, 52),
    ]
    poly = [(cx + x * s, cy + y * s) for x, y in pts]
    draw.polygon(poly, fill=fill)


def draw_pine_sprig(
    draw: ImageDraw.ImageDraw,
    x0: float,
    y0: float,
    x1: float,
    y1: float,
    color: tuple[int, int, int, int],
    needle_col: tuple[int, int, int, int],
    count: int = 9,
) -> None:
    draw.line([(x0, y0), (x1, y1)], fill=color, width=4)
    dx, dy = x1 - x0, y1 - y0
    ang = math.atan2(dy, dx)
    length = math.hypot(dx, dy)
    for i in range(1, count + 1):
        t = i / (count + 0.6)
        bx = x0 + dx * t
        by = y0 + dy * t
        nl = length * 0.28 * (1.0 - 0.35 * t)
        for side in (-1, 1):
            na = ang + side * 0.72
            draw.line(
                [(bx, by), (bx + math.cos(na) * nl, by + math.sin(na) * nl)],
                fill=needle_col,
                width=max(2, int(3.5 - t)),
            )


def generate_ui_backgrounds() -> None:
    w, h = 1600, 900

    # --- VAMPIRE LIGHT ---
    img = Image.new("RGBA", (w, h), (249, 243, 237, 255))
    watercolor_blob(img, 120, 110, 420, 300, (148, 36, 66), 55, 11, 78)
    watercolor_blob(img, 1480, 140, 380, 260, (176, 122, 72), 40, 12, 82)
    watercolor_blob(img, 160, 810, 420, 260, (120, 24, 52), 48, 13, 85)
    watercolor_blob(img, 1460, 790, 440, 290, (140, 38, 72), 54, 14, 80)
    img.alpha_composite(make_vignette(w, h, (118, 42, 62), 34))
    out = add_paper_grain(img, 5, 101)
    out.save(OUT / "vampire" / "bg-light.webp", "WEBP", quality=86)

    # --- VAMPIRE DARK ---
    img = Image.new("RGBA", (w, h), (16, 10, 15, 255))
    watercolor_blob(img, 130, 120, 460, 320, (125, 22, 48), 96, 21, 88)
    watercolor_blob(img, 1470, 150, 410, 290, (142, 92, 44), 56, 22, 90)
    watercolor_blob(img, 180, 800, 440, 290, (92, 18, 42), 88, 23, 88)
    watercolor_blob(img, 1440, 790, 460, 310, (118, 26, 54), 92, 24, 88)
    img.alpha_composite(make_vignette(w, h, (6, 2, 5), 115))
    out = add_paper_grain(img, 4, 102)
    out.save(OUT / "vampire" / "bg-dark.webp", "WEBP", quality=86)

    # --- WEREWOLF LIGHT ---
    img = Image.new("RGBA", (w, h), (242, 245, 238, 255))
    watercolor_blob(img, 120, 120, 440, 310, (46, 112, 82), 52, 31, 82)
    watercolor_blob(img, 1490, 130, 400, 280, (122, 148, 138), 44, 32, 84)
    watercolor_blob(img, 170, 800, 460, 280, (38, 96, 70), 50, 33, 85)
    watercolor_blob(img, 1450, 810, 430, 280, (98, 122, 86), 42, 34, 82)
    img.alpha_composite(make_vignette(w, h, (38, 78, 62), 34))
    out = add_paper_grain(img, 5, 103)
    out.save(OUT / "werewolf" / "bg-light.webp", "WEBP", quality=86)

    # --- WEREWOLF DARK ---
    img = Image.new("RGBA", (w, h), (8, 19, 15, 255))
    watercolor_blob(img, 130, 120, 480, 330, (24, 96, 72), 92, 41, 88)
    watercolor_blob(img, 1470, 130, 400, 290, (118, 162, 148), 48, 42, 92)
    watercolor_blob(img, 170, 810, 460, 300, (18, 72, 54), 88, 43, 88)
    watercolor_blob(img, 1450, 790, 440, 300, (32, 104, 78), 86, 44, 88)
    img.alpha_composite(make_vignette(w, h, (2, 7, 5), 115))
    out = add_paper_grain(img, 4, 104)
    out.save(OUT / "werewolf" / "bg-dark.webp", "WEBP", quality=86)


def generate_stickers() -> None:
    size = 640  # 2x supersampled -> saved at 320x320

    # --- VAMPIRE TOP-LEFT: Gothic crimson rose + thorny vine + brass curl ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 460), (62, 220), (190, 88), (470, 72)], (96, 36, 48, 235), 11)
    draw_bezier_vine(d, [(125, 340), (185, 240), (265, 195)], (178, 136, 76, 225), 7)
    draw_bezier_vine(d, [(255, 148), (330, 128), (395, 168)], (178, 136, 76, 210), 6)
    # Dark botanical leaves
    draw_leaf(d, 138, 295, 118, 44, -0.55, (48, 30, 38, 235), (156, 118, 68, 180))
    draw_leaf(d, 250, 140, 115, 42, 0.25, (56, 26, 38, 235), (156, 118, 68, 180))
    draw_leaf(d, 112, 345, 92, 36, 1.15, (64, 24, 36, 225), (156, 118, 68, 165))
    draw_leaf(d, 200, 115, 95, 36, 0.72, (42, 22, 32, 225), (156, 118, 68, 165))
    # Brass corner dots
    for cx, cy, r in [(478, 72, 11), (72, 472, 11), (268, 194, 7), (400, 170, 7)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(212, 168, 96, 235))
    draw_rose(
        d,
        152,
        152,
        92,
        (108, 18, 42, 245),
        (158, 28, 60, 245),
        (196, 48, 82, 245),
        (244, 188, 176, 220),
    )
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "vampire" / "sticker-tl.webp", "WEBP", quality=92)

    # --- VAMPIRE BOTTOM-RIGHT: Gothic bat + gilded crescent ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(170, 562), (430, 562), (558, 434), (558, 176)], (178, 136, 76, 230), 10)
    draw_bezier_vine(d, [(250, 515), (410, 480), (495, 330)], (128, 28, 54, 215), 7)
    d.arc((278, 278, 520, 520), 15, 115, fill=(216, 174, 102, 215), width=6)
    draw_rose(
        d,
        516,
        516,
        52,
        (98, 18, 40, 240),
        (146, 26, 56, 240),
        (188, 44, 78, 240),
        (240, 188, 168, 210),
    )
    draw_bat(d, 386, 366, 2.05, (62, 16, 32, 240), (218, 172, 104, 230))
    for cx, cy, r in [(164, 562, 10), (558, 170, 10)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(216, 172, 104, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "vampire" / "sticker-br.webp", "WEBP", quality=92)

    # --- WEREWOLF TOP-LEFT: Silver crescent moon + emerald pine sprigs & roots ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 470), (58, 240), (195, 86), (470, 74)], (54, 88, 66, 235), 12)
    draw_bezier_vine(d, [(110, 370), (165, 290), (235, 250)], (82, 62, 46, 220), 8)
    draw_pine_sprig(d, 200, 128, 430, 118, (48, 80, 56, 235), (42, 116, 82, 230), 10)
    draw_pine_sprig(d, 118, 220, 108, 445, (48, 80, 56, 235), (36, 104, 74, 230), 10)
    draw_leaf(d, 185, 205, 106, 40, 0.72, (46, 118, 84, 225), (168, 212, 190, 175))
    draw_crescent_moon(d, 166, 166, 88, (214, 232, 226, 245))
    # Tiny silver runic stars
    for cx, cy, r in [(248, 122, 6), (124, 258, 5), (476, 74, 9), (72, 476, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(198, 224, 214, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "werewolf" / "sticker-tl.webp", "WEBP", quality=92)

    # --- WEREWOLF BOTTOM-RIGHT: Howling wolf medallion + ferns + silver arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (432, 562), (558, 430), (558, 174)], (48, 88, 66, 235), 11)
    draw_pine_sprig(d, 440, 520, 215, 512, (46, 78, 56, 230), (38, 112, 78, 225), 9)
    draw_pine_sprig(d, 518, 435, 512, 210, (46, 78, 56, 230), (38, 112, 78, 225), 9)
    # Soft circular lunar medallion
    d.ellipse((288, 276, 510, 498), fill=(22, 58, 46, 225), outline=(196, 224, 212, 235), width=7)
    d.ellipse((302, 290, 496, 484), outline=(126, 178, 152, 165), width=3)
    draw_crescent_moon(d, 436, 336, 34, (220, 238, 232, 230))
    draw_wolf_silhouette(d, 392, 392, 1.48, (228, 238, 232, 240))
    for cx, cy, r in [(166, 562, 9), (558, 168, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(198, 224, 214, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "werewolf" / "sticker-br.webp", "WEBP", quality=92)


def generate_pdf_pages() -> None:
    """Generate painted A4 backgrounds (1240x1754, ZERO text) with all major
    illustration strictly inside the outer 10% margins (p1) or 6% (extra).
    """
    w, h = 1240, 1754

    # === VAMPIRE PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (250, 245, 239, 255))
    # Subtle corner watercolor blooms kept near outer margin
    watercolor_blob(img, 45, 45, 210, 210, (142, 32, 60), 62, 201, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (142, 32, 60), 56, 202, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (132, 28, 54), 58, 203, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (152, 96, 52), 50, 204, 58)
    d = ImageDraw.Draw(img)
    # Outer wrought-iron + brass double border strictly in outer 3.5-5% margin
    d.rectangle((30, 30, w - 30, h - 30), outline=(112, 32, 52, 210), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(182, 138, 82, 185), width=2)
    # Corner roses & thorny vines strictly inside 11% corners
    for cx, cy, sx, sy in [(84, 84, 1, 1), (w - 84, 84, -1, 1), (84, h - 84, 1, -1), (w - 84, h - 84, -1, -1)]:
        draw_bezier_vine(d, [(cx - 42 * sx, cy + 165 * sy), (cx - 44 * sx, cy + 20 * sy), (cx + 150 * sx, cy - 44 * sy)], (102, 30, 48, 200), 4)
        draw_leaf(d, cx + 6 * sx, cy + 56 * sy, 52, 18, math.atan2(0.8 * sy, 0.4 * sx), (58, 30, 40, 210))
        draw_leaf(d, cx + 56 * sx, cy + 6 * sy, 52, 18, math.atan2(0.4 * sy, 0.8 * sx), (58, 30, 40, 210))
        draw_rose(d, cx - 10 * sx, cy - 10 * sy, 32, (112, 20, 44, 230), (156, 30, 60, 230), (192, 52, 82, 230), (242, 198, 182, 200))
    # Subtle gothic bats tucked at far top corners inside margin
    draw_bat(d, 178, 52, 0.46, (88, 22, 42, 175), (192, 148, 92, 170))
    draw_bat(d, w - 178, 52, 0.46, (88, 22, 42, 175), (192, 148, 92, 170))
    out = add_paper_grain(img, 4, 211)
    out.save(OUT / "vampire" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === VAMPIRE PDF EXTRA (lighter continuation) ===
    img = Image.new("RGBA", (w, h), (252, 248, 244, 255))
    watercolor_blob(img, 30, 30, 140, 140, (148, 36, 66), 34, 205, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (152, 98, 54), 30, 206, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(142, 72, 88, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (166, 118, 72, 175), 3)
        d.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill=(138, 34, 60, 175))
    out = add_paper_grain(img, 3, 212)
    out.save(OUT / "vampire" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === WEREWOLF PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (245, 248, 242, 255))
    watercolor_blob(img, 45, 45, 215, 215, (42, 108, 78), 58, 301, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (112, 146, 134), 48, 302, 56)
    watercolor_blob(img, 45, h - 45, 225, 225, (36, 94, 68), 58, 303, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (56, 102, 76), 54, 304, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(44, 96, 72, 210), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(124, 158, 138, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 168 * sy), (cx - 42 * sx, cy + 18 * sy), (cx + 158 * sx, cy - 42 * sy)], (48, 86, 62, 205), 4)
        draw_pine_sprig(d, cx + 10 * sx, cy - 28 * sy, cx + 145 * sx, cy - 30 * sy, (46, 78, 56, 195), (42, 114, 80, 190), 7)
        draw_pine_sprig(d, cx - 28 * sx, cy + 10 * sy, cx - 30 * sx, cy + 145 * sy, (46, 78, 56, 195), (42, 114, 80, 190), 7)
    # Small crescent moon & wolf silhouette tucked strictly in top margin band
    draw_crescent_moon(d, w // 2, 40, 22, (52, 104, 82, 185))
    draw_wolf_silhouette(d, 170, 62, 0.36, (44, 88, 68, 170))
    draw_wolf_silhouette(d, w - 170, 62, 0.36, (44, 88, 68, 170))
    out = add_paper_grain(img, 4, 311)
    out.save(OUT / "werewolf" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === WEREWOLF PDF EXTRA (lighter continuation) ===
    img = Image.new("RGBA", (w, h), (249, 251, 246, 255))
    watercolor_blob(img, 30, 30, 145, 145, (46, 112, 82), 34, 305, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (98, 134, 114), 30, 306, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(72, 118, 94, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 74 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 74 * sx, cy - 22 * sy)], (58, 108, 82, 175), 3)
        draw_leaf(d, cx - 8 * sx, cy + 6 * sy, 32, 12, math.atan2(0.7 * sy, 0.7 * sx), (52, 116, 84, 165))
    out = add_paper_grain(img, 3, 312)
    out.save(OUT / "werewolf" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)


def main() -> None:
    for theme in ("vampire", "werewolf"):
        (OUT / theme).mkdir(parents=True, exist_ok=True)
    generate_ui_backgrounds()
    generate_stickers()
    generate_pdf_pages()
    for p in sorted(OUT.rglob("*")):
        if p.is_file():
            print(f"{p.relative_to(ROOT)}  ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
