#!/usr/bin/env python3
"""Generate painterly UI backgrounds, transparent corner stickers, and A4 PDF
backgrounds (zero text) for the illustrated themes (vampire, werewolf, mage,
changeling, wraith).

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


def draw_star(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r_outer: float,
    r_inner: float,
    fill: tuple[int, int, int, int],
    points: int = 4,
    angle_offset: float = -math.pi / 2,
) -> None:
    """Draw a crisp multi-point star or sparkle."""
    pts: list[tuple[float, float]] = []
    for i in range(points * 2):
        r = r_outer if i % 2 == 0 else r_inner
        a = angle_offset + i * math.pi / points
        pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
    draw.polygon(pts, fill=fill)


def draw_astrolabe(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    gold: tuple[int, int, int, int],
    indigo: tuple[int, int, int, int],
    width: int = 4,
) -> None:
    """Draw concentric celestial astrolabe rings with tilted meridian arcs."""
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=gold, width=width)
    r2 = r * 0.80
    draw.ellipse((cx - r2, cy - r2, cx + r2, cy + r2), outline=indigo, width=max(2, width - 1))
    r3 = r * 0.56
    draw.ellipse((cx - r3, cy - r3, cx + r3, cy + r3), outline=gold, width=max(2, width - 2))
    # Tilted orbital ellipses
    draw.arc((cx - r * 0.96, cy - r * 0.42, cx + r * 0.96, cy + r * 0.42), 0, 360, fill=gold, width=max(2, width - 2))
    draw.arc((cx - r * 0.42, cy - r * 0.96, cx + r * 0.42, cy + r * 0.96), 0, 360, fill=indigo, width=max(2, width - 2))
    # Degree ticks around outer ring
    for i in range(12):
        a = i * math.pi / 6
        x0, y0 = cx + math.cos(a) * (r * 0.86), cy + math.sin(a) * (r * 0.86)
        x1, y1 = cx + math.cos(a) * (r * 1.00), cy + math.sin(a) * (r * 1.00)
        draw.line([(x0, y0), (x1, y1)], fill=gold, width=max(2, width - 2))
    # Central 8-point compass star
    draw_star(draw, cx, cy, r * 0.34, r * 0.11, gold, points=8)
    draw.ellipse((cx - r * 0.08, cy - r * 0.08, cx + r * 0.08, cy + r * 0.08), fill=indigo)


def draw_fae_mask(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    s: float,
    fill: tuple[int, int, int, int],
    rim: tuple[int, int, int, int],
    accent: tuple[int, int, int, int],
) -> None:
    """Draw a stylized masquerade/autumn fae mask silhouette."""
    pts = [
        (-74, -22), (-52, -46), (-24, -36), (0, -20),
        (24, -36), (52, -46), (74, -22),
        (66, 12), (46, 30), (18, 22), (0, 36),
        (-18, 22), (-46, 30), (-66, 12),
    ]
    draw.polygon([(cx + x * s, cy + y * s) for x, y in pts], fill=fill, outline=rim)
    # Winged eye cutouts
    for side in (-1, 1):
        eye = [
            (cx + side * 14 * s, cy - 2 * s),
            (cx + side * 32 * s, cy - 14 * s),
            (cx + side * 52 * s, cy - 4 * s),
            (cx + side * 32 * s, cy + 8 * s),
        ]
        draw.polygon(eye, fill=accent)
    # Small diamond brow gem
    draw_star(draw, cx, cy - 20 * s, 9 * s, 4 * s, rim, points=4)


def draw_chain_arc(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    radius: float,
    start_deg: float,
    end_deg: float,
    count: int,
    link_color: tuple[int, int, int, int],
    highlight: tuple[int, int, int, int],
    link_r: float = 13.0,
) -> None:
    """Draw a curved silver chain of alternating hollow links."""
    for i in range(count):
        t = i / max(1, count - 1)
        deg = start_deg + (end_deg - start_deg) * t
        ang = math.radians(deg)
        lx = cx + math.cos(ang) * radius
        ly = cy + math.sin(ang) * radius
        if i % 2 == 0:
            draw.ellipse(
                (lx - link_r, ly - link_r * 0.62, lx + link_r, ly + link_r * 0.62),
                outline=link_color,
                width=4,
            )
        else:
            draw.ellipse(
                (lx - link_r * 0.55, ly - link_r * 0.95, lx + link_r * 0.55, ly + link_r * 0.95),
                outline=highlight,
                width=3,
            )


def draw_lantern(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    s: float,
    frame_col: tuple[int, int, int, int],
    glow_col: tuple[int, int, int, int],
    core_col: tuple[int, int, int, int],
) -> None:
    """Draw a pale Stygian spirit lantern with soft inner flame."""
    # Hanging ring
    draw.ellipse((cx - 10 * s, cy - 72 * s, cx + 10 * s, cy - 52 * s), outline=frame_col, width=max(2, int(4 * s)))
    # Top cap
    draw.polygon(
        [(cx, cy - 56 * s), (cx - 28 * s, cy - 34 * s), (cx + 28 * s, cy - 34 * s)],
        fill=frame_col,
    )
    # Soft glowing glass body
    draw.polygon(
        [(cx - 24 * s, cy - 32 * s), (cx + 24 * s, cy - 32 * s), (cx + 18 * s, cy + 28 * s), (cx - 18 * s, cy + 28 * s)],
        fill=glow_col,
        outline=frame_col,
    )
    # Inner bars
    draw.line([(cx - 8 * s, cy - 32 * s), (cx - 6 * s, cy + 28 * s)], fill=frame_col, width=max(1, int(3 * s)))
    draw.line([(cx + 8 * s, cy - 32 * s), (cx + 6 * s, cy + 28 * s)], fill=frame_col, width=max(1, int(3 * s)))
    # Flame core
    draw.ellipse((cx - 8 * s, cy - 10 * s, cx + 8 * s, cy + 12 * s), fill=core_col)
    # Base
    draw.polygon(
        [(cx - 22 * s, cy + 28 * s), (cx + 22 * s, cy + 28 * s), (cx + 14 * s, cy + 40 * s), (cx - 14 * s, cy + 40 * s)],
        fill=frame_col,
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

    # --- MAGE LIGHT ---
    img = Image.new("RGBA", (w, h), (244, 241, 250, 255))
    watercolor_blob(img, 140, 110, 440, 310, (78, 66, 152), 48, 51, 84)
    watercolor_blob(img, 1470, 130, 390, 270, (198, 158, 72), 38, 52, 86)
    watercolor_blob(img, 170, 800, 430, 280, (98, 74, 168), 44, 53, 86)
    watercolor_blob(img, 1450, 790, 440, 300, (66, 78, 148), 46, 54, 84)
    img.alpha_composite(make_vignette(w, h, (62, 54, 118), 30))
    out = add_paper_grain(img, 5, 105)
    out.save(OUT / "mage" / "bg-light.webp", "WEBP", quality=86)

    # --- MAGE DARK ---
    img = Image.new("RGBA", (w, h), (10, 11, 24, 255))
    watercolor_blob(img, 140, 120, 470, 330, (62, 48, 142), 92, 61, 88)
    watercolor_blob(img, 1460, 140, 400, 290, (176, 134, 58), 48, 62, 92)
    watercolor_blob(img, 170, 800, 450, 300, (44, 56, 128), 86, 63, 88)
    watercolor_blob(img, 1440, 790, 460, 310, (82, 54, 148), 84, 64, 88)
    img.alpha_composite(make_vignette(w, h, (3, 3, 12), 118))
    out = add_paper_grain(img, 4, 106)
    out.save(OUT / "mage" / "bg-dark.webp", "WEBP", quality=86)

    # --- CHANGELING LIGHT ---
    img = Image.new("RGBA", (w, h), (247, 243, 236, 255))
    watercolor_blob(img, 130, 120, 440, 310, (42, 126, 122), 48, 71, 84)
    watercolor_blob(img, 1480, 140, 410, 280, (192, 108, 56), 44, 72, 84)
    watercolor_blob(img, 170, 800, 430, 280, (172, 96, 52), 42, 73, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (38, 118, 112), 46, 74, 84)
    img.alpha_composite(make_vignette(w, h, (82, 96, 86), 30))
    out = add_paper_grain(img, 5, 107)
    out.save(OUT / "changeling" / "bg-light.webp", "WEBP", quality=86)

    # --- CHANGELING DARK ---
    img = Image.new("RGBA", (w, h), (9, 20, 22, 255))
    watercolor_blob(img, 140, 120, 460, 320, (22, 108, 106), 88, 81, 88)
    watercolor_blob(img, 1460, 130, 410, 290, (168, 86, 44), 68, 82, 90)
    watercolor_blob(img, 170, 810, 440, 300, (132, 68, 38), 64, 83, 88)
    watercolor_blob(img, 1440, 790, 460, 300, (20, 96, 98), 84, 84, 88)
    img.alpha_composite(make_vignette(w, h, (3, 9, 10), 115))
    out = add_paper_grain(img, 4, 108)
    out.save(OUT / "changeling" / "bg-dark.webp", "WEBP", quality=86)

    # --- WRAITH LIGHT ---
    img = Image.new("RGBA", (w, h), (239, 243, 247, 255))
    watercolor_blob(img, 130, 120, 460, 320, (78, 98, 124), 44, 91, 86)
    watercolor_blob(img, 1470, 130, 400, 290, (112, 132, 152), 38, 92, 88)
    watercolor_blob(img, 160, 810, 450, 290, (68, 92, 118), 42, 93, 88)
    watercolor_blob(img, 1450, 790, 440, 300, (96, 122, 138), 40, 94, 86)
    img.alpha_composite(make_vignette(w, h, (56, 72, 92), 32))
    out = add_paper_grain(img, 5, 109)
    out.save(OUT / "wraith" / "bg-light.webp", "WEBP", quality=86)

    # --- WRAITH DARK ---
    img = Image.new("RGBA", (w, h), (10, 14, 20, 255))
    watercolor_blob(img, 130, 120, 480, 330, (44, 68, 96), 88, 101, 90)
    watercolor_blob(img, 1470, 140, 410, 300, (76, 108, 126), 58, 102, 92)
    watercolor_blob(img, 170, 800, 460, 310, (36, 56, 82), 84, 103, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (54, 84, 108), 80, 104, 90)
    img.alpha_composite(make_vignette(w, h, (3, 5, 8), 118))
    out = add_paper_grain(img, 4, 110)
    out.save(OUT / "wraith" / "bg-dark.webp", "WEBP", quality=86)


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

    # --- MAGE TOP-LEFT: Celestial astrolabe + starlight sparkles + indigo/gold arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 468), (64, 210), (190, 88), (470, 74)], (74, 62, 148, 225), 9)
    draw_bezier_vine(d, [(112, 370), (146, 220), (260, 142)], (218, 178, 92, 220), 5)
    draw_astrolabe(d, 172, 172, 98, (226, 186, 98, 245), (96, 86, 198, 235), width=6)
    for sx, sy, sr in [(336, 118, 18), (118, 336, 16), (402, 152, 12), (244, 250, 14), (298, 178, 9)]:
        draw_star(d, sx, sy, sr, sr * 0.34, (238, 204, 122, 240), points=4)
    for cx, cy, r in [(476, 74, 9), (72, 474, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(224, 184, 96, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "mage" / "sticker-tl.webp", "WEBP", quality=92)

    # --- MAGE BOTTOM-RIGHT: Golden runic compass medallion + crescent + stars ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (432, 562), (558, 434), (558, 172)], (214, 174, 88, 230), 8)
    draw_bezier_vine(d, [(254, 518), (420, 492), (508, 320)], (82, 70, 162, 210), 6)
    d.ellipse((286, 276, 512, 502), fill=(24, 24, 56, 225), outline=(224, 184, 96, 240), width=6)
    draw_astrolabe(d, 399, 389, 92, (234, 196, 108, 245), (124, 114, 224, 225), width=5)
    for sx, sy, sr in [(268, 478, 15), (490, 242, 16), (328, 246, 10)]:
        draw_star(d, sx, sy, sr, sr * 0.32, (238, 206, 128, 235), points=4)
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(224, 184, 96, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "mage" / "sticker-br.webp", "WEBP", quality=92)

    # --- CHANGELING TOP-LEFT: Autumn/teal ivy vine + glowing fae spores + crescent ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (56, 228), (192, 82), (474, 72)], (46, 124, 118, 235), 11)
    draw_bezier_vine(d, [(126, 360), (200, 250), (288, 198)], (188, 102, 52, 220), 7)
    draw_leaf(d, 140, 290, 118, 46, -0.52, (42, 134, 126, 230), (198, 236, 224, 180))
    draw_leaf(d, 252, 136, 114, 44, 0.24, (194, 106, 52, 230), (248, 210, 154, 180))
    draw_leaf(d, 110, 350, 96, 38, 1.05, (168, 86, 44, 225), (244, 204, 146, 175))
    draw_leaf(d, 196, 108, 92, 36, 0.72, (36, 112, 108, 225), (188, 230, 218, 170))
    draw_crescent_moon(d, 162, 162, 74, (238, 188, 122, 240))
    # Glowing fae spores
    for cx, cy, r, col in [
        (292, 196, 12, (248, 214, 132, 230)),
        (366, 136, 9, (152, 236, 224, 230)),
        (178, 364, 10, (248, 202, 124, 220)),
        (476, 72, 10, (198, 118, 62, 235)),
        (72, 476, 10, (52, 146, 136, 235)),
    ]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "changeling" / "sticker-tl.webp", "WEBP", quality=92)

    # --- CHANGELING BOTTOM-RIGHT: Stylized fae mask + copper/teal vines & spores ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (184, 102, 54, 230), 10)
    draw_bezier_vine(d, [(248, 514), (414, 488), (506, 326)], (44, 128, 120, 220), 7)
    draw_leaf(d, 492, 482, 104, 40, -2.35, (42, 132, 124, 225), (192, 236, 224, 175))
    draw_leaf(d, 316, 514, 92, 34, -0.35, (186, 102, 52, 225), (248, 212, 152, 175))
    draw_fae_mask(d, 396, 384, 1.9, (22, 68, 72, 235), (232, 172, 104, 240), (154, 236, 222, 235))
    for cx, cy, r, col in [
        (308, 290, 9, (248, 214, 132, 230)),
        (492, 274, 11, (152, 236, 224, 230)),
        (166, 562, 10, (198, 118, 62, 235)),
        (558, 166, 10, (52, 146, 136, 235)),
    ]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "changeling" / "sticker-br.webp", "WEBP", quality=92)

    # --- WRAITH TOP-LEFT: Silver chain arc + misty slate filigree + spirit star ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (66, 224), (194, 86), (474, 72)], (96, 122, 148, 225), 8)
    draw_chain_arc(d, 310, 310, 222, 158, 292, 11, (164, 192, 214, 235), (218, 236, 248, 240), link_r=18)
    d.ellipse((116, 116, 216, 216), fill=(32, 48, 66, 220), outline=(194, 218, 234, 235), width=5)
    draw_star(d, 166, 166, 36, 12, (206, 236, 246, 240), points=6)
    for cx, cy, r in [(476, 72, 9), (72, 476, 9), (262, 128, 6), (126, 266, 6)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(198, 226, 240, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "wraith" / "sticker-tl.webp", "WEBP", quality=92)

    # --- WRAITH BOTTOM-RIGHT: Pale Stygian spirit lantern + silver chain arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (102, 128, 154, 225), 8)
    draw_chain_arc(d, 318, 318, 226, -24, 108, 10, (164, 192, 214, 230), (218, 236, 248, 235), link_r=16)
    # Soft lantern aura
    d.ellipse((308, 294, 492, 478), fill=(122, 186, 204, 52))
    draw_lantern(d, 400, 392, 1.95, (152, 178, 200, 240), (168, 226, 236, 210), (236, 250, 255, 250))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(198, 226, 240, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "wraith" / "sticker-br.webp", "WEBP", quality=92)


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

    # === MAGE PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (247, 244, 252, 255))
    watercolor_blob(img, 45, 45, 215, 215, (74, 62, 152), 54, 401, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (192, 152, 68), 46, 402, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (82, 64, 158), 50, 403, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (62, 74, 146), 52, 404, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(66, 56, 134, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(196, 158, 76, 190), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 16 * sy), (cx + 150 * sx, cy - 40 * sy)], (78, 66, 152, 195), 3)
        draw_astrolabe(d, cx - 6 * sx, cy - 6 * sy, 34, (196, 156, 68, 225), (78, 68, 158, 210), width=2)
    # Tiny celestial stars strictly along top margin band
    draw_star(d, w // 2, 38, 13, 4.5, (186, 148, 64, 205), points=8)
    for dx in (168, w - 168):
        draw_star(d, dx, 46, 10, 3.5, (78, 68, 158, 190), points=4)
    out = add_paper_grain(img, 4, 411)
    out.save(OUT / "mage" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === MAGE PDF EXTRA (lighter continuation) ===
    img = Image.new("RGBA", (w, h), (250, 248, 253, 255))
    watercolor_blob(img, 30, 30, 140, 140, (78, 66, 152), 30, 405, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (192, 152, 68), 28, 406, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(98, 86, 162, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (196, 158, 76, 175), 2)
        draw_star(d, cx, cy, 10, 3.5, (86, 74, 162, 180), points=4)
    out = add_paper_grain(img, 3, 412)
    out.save(OUT / "mage" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === CHANGELING PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (249, 246, 239, 255))
    watercolor_blob(img, 45, 45, 215, 215, (38, 122, 118), 52, 501, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (186, 104, 52), 48, 502, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (172, 94, 48), 48, 503, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (42, 122, 114), 52, 504, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(42, 114, 108, 200), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(188, 112, 62, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 162 * sy), (cx - 42 * sx, cy + 18 * sy), (cx + 154 * sx, cy - 42 * sy)], (44, 118, 112, 195), 4)
        draw_leaf(d, cx + 6 * sx, cy + 52 * sy, 50, 18, math.atan2(0.8 * sy, 0.4 * sx), (186, 104, 52, 205))
        draw_leaf(d, cx + 52 * sx, cy + 6 * sy, 50, 18, math.atan2(0.4 * sy, 0.8 * sx), (42, 124, 116, 205))
        draw_crescent_moon(d, cx - 10 * sx, cy - 10 * sy, 20, (194, 124, 62, 200))
    # Subtle fae mask motifs strictly in top margin band
    draw_fae_mask(d, 178, 52, 0.36, (36, 104, 100, 185), (194, 128, 68, 190), (242, 224, 184, 210))
    draw_fae_mask(d, w - 178, 52, 0.36, (36, 104, 100, 185), (194, 128, 68, 190), (242, 224, 184, 210))
    out = add_paper_grain(img, 4, 511)
    out.save(OUT / "changeling" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === CHANGELING PDF EXTRA (lighter continuation) ===
    img = Image.new("RGBA", (w, h), (252, 250, 246, 255))
    watercolor_blob(img, 30, 30, 140, 140, (42, 124, 118), 30, 505, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (188, 108, 56), 28, 506, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(66, 128, 122, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (184, 108, 56, 175), 3)
        draw_leaf(d, cx - 6 * sx, cy + 6 * sy, 28, 11, math.atan2(0.7 * sy, 0.7 * sx), (44, 124, 116, 165))
    out = add_paper_grain(img, 3, 512)
    out.save(OUT / "changeling" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === WRAITH PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (242, 246, 250, 255))
    watercolor_blob(img, 45, 45, 220, 220, (72, 94, 122), 50, 601, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (98, 120, 142), 44, 602, 56)
    watercolor_blob(img, 45, h - 45, 225, 225, (64, 86, 112), 48, 603, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (88, 112, 134), 46, 604, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(66, 86, 112, 200), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(142, 162, 182, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (82, 104, 128, 195), 3)
        draw_chain_arc(d, cx + 18 * sx, cy + 18 * sy, 52, 180 if sx > 0 else 0, 270 if sx > 0 else 90, 5, (116, 138, 162, 185), (156, 178, 198, 190), link_r=8)
        draw_star(d, cx - 10 * sx, cy - 10 * sy, 16, 5.5, (92, 118, 144, 210), points=6)
    # Small spirit lantern tucked in top margin corners
    draw_lantern(d, 174, 48, 0.36, (82, 102, 126, 195), (154, 196, 214, 175), (236, 248, 255, 220))
    draw_lantern(d, w - 174, 48, 0.36, (82, 102, 126, 195), (154, 196, 214, 175), (236, 248, 255, 220))
    out = add_paper_grain(img, 4, 611)
    out.save(OUT / "wraith" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === WRAITH PDF EXTRA (lighter continuation) ===
    img = Image.new("RGBA", (w, h), (247, 249, 252, 255))
    watercolor_blob(img, 30, 30, 145, 145, (76, 98, 124), 30, 605, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (98, 120, 142), 28, 606, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(108, 128, 148, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (124, 144, 166, 170), 2)
        d.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), outline=(88, 110, 134, 175), width=2)
    out = add_paper_grain(img, 3, 612)
    out.save(OUT / "wraith" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)


def main() -> None:
    for theme in ("vampire", "werewolf", "mage", "changeling", "wraith"):
        (OUT / theme).mkdir(parents=True, exist_ok=True)
    generate_ui_backgrounds()
    generate_stickers()
    generate_pdf_pages()
    for p in sorted(OUT.rglob("*")):
        if p.is_file():
            print(f"{p.relative_to(ROOT)}  ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
