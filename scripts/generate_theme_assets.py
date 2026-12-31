#!/usr/bin/env python3
"""Generate painterly UI backgrounds, transparent corner stickers, and A4 PDF
backgrounds (zero text) for all 15 illustrated themes (vampire, werewolf, mage,
changeling, wraith, geist, demon, promethean, mummy, hunter, beast, deviant,
exalted, orient, streetfighter).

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


def draw_key(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    s: float,
    color: tuple[int, int, int, int],
    highlight: tuple[int, int, int, int],
) -> None:
    """Draw a stylized antique bone/jade cemetery key (Geist)."""
    # Ornate bow (top ring)
    draw.ellipse((cx - 24 * s, cy - 66 * s, cx + 24 * s, cy - 18 * s), outline=color, width=max(2, int(7 * s)))
    draw.ellipse((cx - 12 * s, cy - 54 * s, cx + 12 * s, cy - 30 * s), outline=highlight, width=max(1, int(3 * s)))
    # Shaft
    draw.line([(cx, cy - 18 * s), (cx, cy + 56 * s)], fill=color, width=max(2, int(7 * s)))
    # Collar
    draw.line([(cx - 14 * s, cy - 8 * s), (cx + 14 * s, cy - 8 * s)], fill=highlight, width=max(2, int(4 * s)))
    # Teeth
    draw.rectangle((cx, cy + 32 * s, cx + 22 * s, cy + 40 * s), fill=color)
    draw.rectangle((cx, cy + 46 * s, cx + 16 * s, cy + 54 * s), fill=color)


def draw_gear_seal(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    copper: tuple[int, int, int, int],
    dark: tuple[int, int, int, int],
    teeth: int = 8,
) -> None:
    """Draw a mechanical/cryptic broken gear seal (Demon)."""
    for i in range(teeth):
        a = i * (2 * math.pi / teeth)
        x0, y0 = cx + math.cos(a) * r * 0.72, cy + math.sin(a) * r * 0.72
        x1, y1 = cx + math.cos(a) * r * 1.06, cy + math.sin(a) * r * 1.06
        draw.line([(x0, y0), (x1, y1)], fill=copper, width=max(3, int(r * 0.20)))
    draw.ellipse((cx - r * 0.84, cy - r * 0.84, cx + r * 0.84, cy + r * 0.84), fill=dark, outline=copper, width=max(2, int(r * 0.11)))
    draw.ellipse((cx - r * 0.44, cy - r * 0.44, cx + r * 0.44, cy + r * 0.44), outline=copper, width=max(2, int(r * 0.06)))
    draw_star(draw, cx, cy, r * 0.34, r * 0.12, copper, points=4, angle_offset=math.pi / 4)


def draw_alchemical_diamond(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    bronze: tuple[int, int, int, int],
    silver: tuple[int, int, int, int],
) -> None:
    """Draw an alchemical crucible diamond + circle emblem (Promethean)."""
    pts = [(cx, cy - r), (cx + r * 0.78, cy), (cx, cy + r), (cx - r * 0.78, cy)]
    draw.polygon(pts, outline=bronze, width=max(2, int(r * 0.08)))
    draw.ellipse((cx - r * 0.48, cy - r * 0.48, cx + r * 0.48, cy + r * 0.48), outline=silver, width=max(2, int(r * 0.06)))
    # Horizontal alchemy line & stitch ticks
    draw.line([(cx - r * 0.96, cy), (cx + r * 0.96, cy)], fill=bronze, width=max(2, int(r * 0.05)))
    draw.line([(cx, cy - r * 0.46), (cx, cy + r * 0.46)], fill=silver, width=max(2, int(r * 0.05)))
    draw.ellipse((cx - r * 0.12, cy - r * 0.12, cx + r * 0.12, cy + r * 0.12), fill=bronze)


def draw_sun_disc(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    gold: tuple[int, int, int, int],
    lapis: tuple[int, int, int, int],
) -> None:
    """Draw a geometric solar disc with stylized wing chevrons (Mummy)."""
    # Stylized wings left & right
    for side in (-1, 1):
        wing_outer = [
            (cx + side * r * 0.72, cy - r * 0.22),
            (cx + side * r * 1.95, cy - r * 0.34),
            (cx + side * r * 1.65, cy + r * 0.08),
            (cx + side * r * 1.32, cy + r * 0.24),
            (cx + side * r * 0.72, cy + r * 0.26),
        ]
        draw.polygon(wing_outer, fill=lapis, outline=gold)
        draw.line(
            [(cx + side * r * 0.85, cy - r * 0.02), (cx + side * r * 1.62, cy - r * 0.10)],
            fill=gold,
            width=max(2, int(r * 0.08)),
        )
    # Solar disc
    draw.ellipse((cx - r * 0.72, cy - r * 0.72, cx + r * 0.72, cy + r * 0.72), fill=gold, outline=lapis, width=max(2, int(r * 0.09)))
    draw.ellipse((cx - r * 0.36, cy - r * 0.36, cx + r * 0.36, cy + r * 0.36), fill=lapis)
    draw_star(draw, cx, cy, r * 0.24, r * 0.09, gold, points=8)


def draw_vigil_crosshair(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    iron: tuple[int, int, int, int],
    amber: tuple[int, int, int, int],
) -> None:
    """Draw a hunter compass/vigil crosshair with central candle flame (Hunter)."""
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=iron, width=max(2, int(r * 0.09)))
    draw.ellipse((cx - r * 0.72, cy - r * 0.72, cx + r * 0.72, cy + r * 0.72), outline=amber, width=max(2, int(r * 0.05)))
    # Cardinal crosshair ticks
    for ang in (0, math.pi / 2, math.pi, 3 * math.pi / 2):
        x0, y0 = cx + math.cos(ang) * r * 0.36, cy + math.sin(ang) * r * 0.36
        x1, y1 = cx + math.cos(ang) * r * 1.18, cy + math.sin(ang) * r * 1.18
        draw.line([(x0, y0), (x1, y1)], fill=iron, width=max(2, int(r * 0.08)))
    # Amber flame/spark at center
    flame = [
        (cx, cy - r * 0.38),
        (cx + r * 0.18, cy - r * 0.04),
        (cx, cy + r * 0.24),
        (cx - r * 0.18, cy - r * 0.04),
    ]
    draw.polygon(flame, fill=amber)


def draw_beast_eye(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    amber: tuple[int, int, int, int],
    dark: tuple[int, int, int, int],
    highlight: tuple[int, int, int, int],
) -> None:
    """Draw a stylized primordial beast eye with claw ticks (Beast)."""
    pts = [
        (cx - r * 1.12, cy),
        (cx - r * 0.48, cy - r * 0.62),
        (cx, cy - r * 0.72),
        (cx + r * 0.48, cy - r * 0.62),
        (cx + r * 1.12, cy),
        (cx + r * 0.48, cy + r * 0.62),
        (cx, cy + r * 0.72),
        (cx - r * 0.48, cy + r * 0.62),
    ]
    draw.polygon(pts, fill=amber, outline=dark)
    draw.ellipse((cx - r * 0.46, cy - r * 0.46, cx + r * 0.46, cy + r * 0.46), fill=highlight)
    pupil = [
        (cx, cy - r * 0.44),
        (cx + r * 0.14, cy),
        (cx, cy + r * 0.44),
        (cx - r * 0.14, cy),
    ]
    draw.polygon(pupil, fill=dark)


def draw_fracture_prism(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    cyan: tuple[int, int, int, int],
    acid: tuple[int, int, int, int],
    dark: tuple[int, int, int, int],
) -> None:
    """Draw a fractured containment hexagon prism (Deviant)."""
    pts = []
    for i in range(6):
        a = i * math.pi / 3 - math.pi / 6
        pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
    draw.polygon(pts, fill=dark, outline=cyan)
    # Inner offset shards
    inner = [(cx + (px - cx) * 0.66, cy + (py - cy) * 0.66) for px, py in pts]
    draw.polygon(inner, outline=acid)
    # Crack line across center
    draw.line(
        [(cx - r * 0.85, cy - r * 0.35), (cx - r * 0.12, cy + r * 0.08), (cx + r * 0.22, cy - r * 0.22), (cx + r * 0.86, cy + r * 0.28)],
        fill=acid,
        width=max(2, int(r * 0.09)),
    )


def draw_solar_lotus(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    gold: tuple[int, int, int, int],
    ivory: tuple[int, int, int, int],
    jade: tuple[int, int, int, int],
) -> None:
    """Draw an ornate orichalcum solar lotus emblem (Exalted)."""
    for i in range(8):
        ang = i * (math.pi / 4)
        draw_leaf(draw, cx, cy, r * 0.98, r * 0.34, ang, gold if i % 2 == 0 else jade, ivory)
    draw.ellipse((cx - r * 0.34, cy - r * 0.34, cx + r * 0.34, cy + r * 0.34), fill=ivory, outline=gold, width=max(2, int(r * 0.08)))
    draw_star(draw, cx, cy, r * 0.26, r * 0.10, gold, points=8)


def draw_imperial_fan(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    crimson: tuple[int, int, int, int],
    gold: tuple[int, int, int, int],
    ink: tuple[int, int, int, int],
) -> None:
    """Draw a stylized folding fan with gold ribs (Orient)."""
    draw.pieslice((cx - r, cy - r, cx + r, cy + r), 205, 335, fill=crimson, outline=gold, width=max(2, int(r * 0.05)))
    draw.pieslice((cx - r * 0.36, cy - r * 0.36, cx + r * 0.36, cy + r * 0.36), 205, 335, fill=ink, outline=gold, width=max(1, int(r * 0.03)))
    for deg in (225, 250, 270, 290, 315):
        ang = math.radians(deg)
        draw.line([(cx, cy), (cx + math.cos(ang) * r * 0.96, cy + math.sin(ang) * r * 0.96)], fill=gold, width=max(1, int(r * 0.03)))


def draw_arena_emblem(
    draw: ImageDraw.ImageDraw,
    cx: float,
    cy: float,
    r: float,
    crimson: tuple[int, int, int, int],
    steel: tuple[int, int, int, int],
    gold: tuple[int, int, int, int],
) -> None:
    """Draw a dynamic martial arts ring chevron emblem (Street Fighter)."""
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=steel, width=max(2, int(r * 0.10)))
    draw.ellipse((cx - r * 0.78, cy - r * 0.78, cx + r * 0.78, cy + r * 0.78), outline=crimson, width=max(2, int(r * 0.07)))
    # Twin flame chevrons
    draw.polygon(
        [(cx - r * 0.56, cy + r * 0.18), (cx, cy - r * 0.46), (cx + r * 0.56, cy + r * 0.18), (cx, cy - r * 0.12)],
        fill=crimson,
    )
    draw.polygon(
        [(cx - r * 0.42, cy + r * 0.44), (cx, cy - r * 0.08), (cx + r * 0.42, cy + r * 0.44), (cx, cy + r * 0.18)],
        fill=gold,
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

    # --- GEIST LIGHT ---
    img = Image.new("RGBA", (w, h), (242, 246, 243, 255))
    watercolor_blob(img, 140, 120, 450, 310, (42, 132, 108), 46, 111, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (176, 142, 74), 38, 112, 86)
    watercolor_blob(img, 170, 800, 440, 290, (54, 108, 96), 44, 113, 86)
    watercolor_blob(img, 1450, 800, 430, 290, (36, 120, 98), 42, 114, 86)
    img.alpha_composite(make_vignette(w, h, (42, 78, 68), 30))
    out = add_paper_grain(img, 5, 115)
    out.save(OUT / "geist" / "bg-light.webp", "WEBP", quality=86)

    # --- GEIST DARK ---
    img = Image.new("RGBA", (w, h), (8, 17, 16, 255))
    watercolor_blob(img, 140, 120, 470, 320, (24, 114, 92), 88, 121, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (162, 124, 58), 52, 122, 92)
    watercolor_blob(img, 170, 800, 450, 300, (18, 86, 74), 84, 123, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (32, 104, 86), 80, 124, 90)
    img.alpha_composite(make_vignette(w, h, (2, 7, 7), 116))
    out = add_paper_grain(img, 4, 116)
    out.save(OUT / "geist" / "bg-dark.webp", "WEBP", quality=86)

    # --- DEMON LIGHT ---
    img = Image.new("RGBA", (w, h), (247, 241, 234, 255))
    watercolor_blob(img, 140, 120, 450, 310, (176, 92, 42), 48, 131, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (112, 88, 72), 40, 132, 86)
    watercolor_blob(img, 170, 800, 440, 290, (152, 74, 34), 44, 133, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (186, 128, 56), 40, 134, 86)
    img.alpha_composite(make_vignette(w, h, (92, 56, 36), 32))
    out = add_paper_grain(img, 5, 117)
    out.save(OUT / "demon" / "bg-light.webp", "WEBP", quality=86)

    # --- DEMON DARK ---
    img = Image.new("RGBA", (w, h), (15, 12, 11, 255))
    watercolor_blob(img, 140, 120, 470, 320, (156, 72, 30), 86, 141, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (176, 122, 48), 58, 142, 92)
    watercolor_blob(img, 170, 800, 450, 300, (112, 48, 22), 84, 143, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (78, 62, 54), 76, 144, 90)
    img.alpha_composite(make_vignette(w, h, (5, 4, 3), 118))
    out = add_paper_grain(img, 4, 118)
    out.save(OUT / "demon" / "bg-dark.webp", "WEBP", quality=86)

    # --- PROMETHEAN LIGHT ---
    img = Image.new("RGBA", (w, h), (244, 241, 236, 255))
    watercolor_blob(img, 140, 120, 450, 310, (142, 98, 56), 46, 151, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (98, 108, 118), 42, 152, 86)
    watercolor_blob(img, 170, 800, 440, 290, (124, 86, 48), 44, 153, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (88, 98, 108), 40, 154, 86)
    img.alpha_composite(make_vignette(w, h, (72, 64, 56), 32))
    out = add_paper_grain(img, 5, 119)
    out.save(OUT / "promethean" / "bg-light.webp", "WEBP", quality=86)

    # --- PROMETHEAN DARK ---
    img = Image.new("RGBA", (w, h), (15, 15, 17, 255))
    watercolor_blob(img, 140, 120, 470, 320, (132, 82, 42), 82, 161, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (86, 102, 118), 64, 162, 92)
    watercolor_blob(img, 170, 800, 450, 300, (98, 62, 34), 80, 163, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (66, 78, 92), 74, 164, 90)
    img.alpha_composite(make_vignette(w, h, (5, 5, 6), 118))
    out = add_paper_grain(img, 4, 120)
    out.save(OUT / "promethean" / "bg-dark.webp", "WEBP", quality=86)

    # --- MUMMY LIGHT ---
    img = Image.new("RGBA", (w, h), (249, 243, 229, 255))
    watercolor_blob(img, 140, 120, 450, 310, (192, 146, 54), 48, 171, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (42, 82, 148), 44, 172, 86)
    watercolor_blob(img, 170, 800, 440, 290, (38, 92, 142), 42, 173, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (186, 138, 52), 46, 174, 86)
    img.alpha_composite(make_vignette(w, h, (112, 88, 46), 30))
    out = add_paper_grain(img, 5, 121)
    out.save(OUT / "mummy" / "bg-light.webp", "WEBP", quality=86)

    # --- MUMMY DARK ---
    img = Image.new("RGBA", (w, h), (10, 14, 26, 255))
    watercolor_blob(img, 140, 120, 470, 320, (32, 68, 142), 92, 181, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (188, 142, 52), 58, 182, 92)
    watercolor_blob(img, 170, 800, 450, 300, (24, 96, 118), 78, 183, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (156, 114, 42), 56, 184, 90)
    img.alpha_composite(make_vignette(w, h, (3, 5, 11), 118))
    out = add_paper_grain(img, 4, 122)
    out.save(OUT / "mummy" / "bg-dark.webp", "WEBP", quality=86)

    # --- HUNTER LIGHT ---
    img = Image.new("RGBA", (w, h), (244, 241, 236, 255))
    watercolor_blob(img, 140, 120, 450, 310, (82, 88, 96), 44, 191, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (184, 122, 42), 44, 192, 86)
    watercolor_blob(img, 170, 800, 440, 290, (156, 86, 44), 38, 193, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (74, 82, 92), 42, 194, 86)
    img.alpha_composite(make_vignette(w, h, (68, 64, 58), 32))
    out = add_paper_grain(img, 5, 123)
    out.save(OUT / "hunter" / "bg-light.webp", "WEBP", quality=86)

    # --- HUNTER DARK ---
    img = Image.new("RGBA", (w, h), (13, 15, 18, 255))
    watercolor_blob(img, 140, 120, 470, 320, (54, 62, 74), 84, 201, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (176, 114, 38), 64, 202, 92)
    watercolor_blob(img, 170, 800, 450, 300, (124, 56, 36), 66, 203, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (44, 52, 64), 80, 204, 90)
    img.alpha_composite(make_vignette(w, h, (4, 5, 6), 118))
    out = add_paper_grain(img, 4, 124)
    out.save(OUT / "hunter" / "bg-dark.webp", "WEBP", quality=86)

    # --- BEAST LIGHT ---
    img = Image.new("RGBA", (w, h), (247, 240, 230, 255))
    watercolor_blob(img, 140, 120, 450, 310, (166, 98, 42), 48, 211, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (118, 62, 34), 44, 212, 86)
    watercolor_blob(img, 170, 800, 440, 290, (148, 86, 38), 44, 213, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (92, 68, 46), 42, 214, 86)
    img.alpha_composite(make_vignette(w, h, (88, 52, 28), 32))
    out = add_paper_grain(img, 5, 125)
    out.save(OUT / "beast" / "bg-light.webp", "WEBP", quality=86)

    # --- BEAST DARK ---
    img = Image.new("RGBA", (w, h), (16, 11, 8, 255))
    watercolor_blob(img, 140, 120, 470, 320, (148, 82, 32), 86, 221, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (186, 122, 46), 58, 222, 92)
    watercolor_blob(img, 170, 800, 450, 300, (108, 48, 26), 82, 223, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (78, 54, 34), 76, 224, 90)
    img.alpha_composite(make_vignette(w, h, (5, 3, 2), 118))
    out = add_paper_grain(img, 4, 126)
    out.save(OUT / "beast" / "bg-dark.webp", "WEBP", quality=86)

    # --- DEVIANT LIGHT ---
    img = Image.new("RGBA", (w, h), (238, 245, 246, 255))
    watercolor_blob(img, 140, 120, 450, 310, (28, 132, 148), 46, 231, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (118, 152, 46), 36, 232, 86)
    watercolor_blob(img, 170, 800, 440, 290, (44, 108, 132), 42, 233, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (82, 98, 108), 40, 234, 86)
    img.alpha_composite(make_vignette(w, h, (42, 68, 76), 30))
    out = add_paper_grain(img, 5, 127)
    out.save(OUT / "deviant" / "bg-light.webp", "WEBP", quality=86)

    # --- DEVIANT DARK ---
    img = Image.new("RGBA", (w, h), (8, 15, 18, 255))
    watercolor_blob(img, 140, 120, 470, 320, (20, 122, 142), 88, 241, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (124, 168, 52), 54, 242, 92)
    watercolor_blob(img, 170, 800, 450, 300, (16, 92, 112), 82, 243, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (54, 72, 84), 76, 244, 90)
    img.alpha_composite(make_vignette(w, h, (2, 5, 7), 118))
    out = add_paper_grain(img, 4, 128)
    out.save(OUT / "deviant" / "bg-dark.webp", "WEBP", quality=86)

    # --- EXALTED LIGHT ---
    img = Image.new("RGBA", (w, h), (250, 245, 232, 255))
    watercolor_blob(img, 140, 120, 450, 310, (202, 156, 48), 50, 251, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (46, 132, 108), 42, 252, 86)
    watercolor_blob(img, 170, 800, 440, 290, (186, 138, 44), 46, 253, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (52, 118, 98), 40, 254, 86)
    img.alpha_composite(make_vignette(w, h, (118, 92, 40), 28))
    out = add_paper_grain(img, 5, 129)
    out.save(OUT / "exalted" / "bg-light.webp", "WEBP", quality=86)

    # --- EXALTED DARK ---
    img = Image.new("RGBA", (w, h), (14, 12, 8, 255))
    watercolor_blob(img, 140, 120, 470, 320, (186, 140, 38), 78, 261, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (32, 118, 96), 68, 262, 92)
    watercolor_blob(img, 170, 800, 450, 300, (148, 108, 32), 72, 263, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (28, 92, 78), 72, 264, 90)
    img.alpha_composite(make_vignette(w, h, (5, 4, 2), 118))
    out = add_paper_grain(img, 4, 130)
    out.save(OUT / "exalted" / "bg-dark.webp", "WEBP", quality=86)

    # --- ORIENT LIGHT ---
    img = Image.new("RGBA", (w, h), (249, 242, 236, 255))
    watercolor_blob(img, 140, 120, 450, 310, (176, 38, 46), 48, 271, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (188, 142, 62), 38, 272, 86)
    watercolor_blob(img, 170, 800, 440, 290, (142, 34, 42), 44, 273, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (62, 58, 56), 40, 274, 86)
    img.alpha_composite(make_vignette(w, h, (92, 38, 40), 30))
    out = add_paper_grain(img, 5, 131)
    out.save(OUT / "orient" / "bg-light.webp", "WEBP", quality=86)

    # --- ORIENT DARK ---
    img = Image.new("RGBA", (w, h), (16, 11, 12, 255))
    watercolor_blob(img, 140, 120, 470, 320, (158, 30, 40), 86, 281, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (182, 138, 54), 52, 282, 92)
    watercolor_blob(img, 170, 800, 450, 300, (118, 24, 34), 82, 283, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (58, 52, 52), 74, 284, 90)
    img.alpha_composite(make_vignette(w, h, (5, 3, 4), 118))
    out = add_paper_grain(img, 4, 132)
    out.save(OUT / "orient" / "bg-dark.webp", "WEBP", quality=86)

    # --- STREET FIGHTER LIGHT ---
    img = Image.new("RGBA", (w, h), (242, 244, 248, 255))
    watercolor_blob(img, 140, 120, 450, 310, (192, 46, 46), 46, 291, 86)
    watercolor_blob(img, 1470, 130, 400, 280, (42, 88, 162), 44, 292, 86)
    watercolor_blob(img, 170, 800, 440, 290, (38, 76, 142), 42, 293, 86)
    watercolor_blob(img, 1450, 800, 440, 290, (206, 136, 38), 40, 294, 86)
    img.alpha_composite(make_vignette(w, h, (54, 62, 78), 30))
    out = add_paper_grain(img, 5, 133)
    out.save(OUT / "streetfighter" / "bg-light.webp", "WEBP", quality=86)

    # --- STREET FIGHTER DARK ---
    img = Image.new("RGBA", (w, h), (10, 14, 22, 255))
    watercolor_blob(img, 140, 120, 470, 320, (176, 38, 38), 84, 301, 90)
    watercolor_blob(img, 1460, 140, 400, 290, (34, 82, 162), 82, 302, 92)
    watercolor_blob(img, 170, 800, 450, 300, (28, 66, 132), 78, 303, 90)
    watercolor_blob(img, 1440, 790, 450, 300, (196, 122, 32), 58, 304, 90)
    img.alpha_composite(make_vignette(w, h, (3, 4, 8), 118))
    out = add_paper_grain(img, 4, 134)
    out.save(OUT / "streetfighter" / "bg-dark.webp", "WEBP", quality=86)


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

    # --- GEIST TOP-LEFT: Jade key + glowing spirit wisps + antique brass arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (44, 128, 104, 230), 9)
    draw_bezier_vine(d, [(118, 360), (168, 250), (268, 178)], (206, 168, 86, 220), 6)
    draw_key(d, 168, 176, 1.45, (198, 162, 82, 240), (112, 214, 184, 235))
    for cx, cy, r, col in [
        (286, 148, 10, (124, 232, 198, 225)),
        (366, 118, 8, (226, 192, 114, 220)),
        (134, 322, 9, (124, 232, 198, 215)),
        (476, 72, 9, (206, 168, 86, 235)),
        (72, 476, 9, (44, 148, 118, 235)),
    ]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "geist" / "sticker-tl.webp", "WEBP", quality=92)

    # --- GEIST BOTTOM-RIGHT: Jade spirit lantern + brass rim ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (206, 168, 86, 230), 9)
    draw_chain_arc(d, 318, 318, 226, -24, 108, 10, (56, 152, 124, 225), (154, 234, 206, 235), link_r=15)
    d.ellipse((310, 294, 490, 474), fill=(52, 186, 148, 52))
    draw_lantern(d, 400, 392, 1.95, (192, 156, 78, 240), (96, 218, 182, 215), (226, 255, 244, 250))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(206, 168, 86, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "geist" / "sticker-br.webp", "WEBP", quality=92)

    # --- DEMON TOP-LEFT: Broken copper gear seal + circuit sparks ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (188, 104, 46, 230), 9)
    draw_bezier_vine(d, [(124, 344), (186, 260), (266, 210)], (226, 168, 72, 215), 5)
    draw_gear_seal(d, 168, 168, 88, (218, 126, 56, 245), (38, 28, 24, 230), teeth=10)
    for sx, sy, sr in [(332, 124, 15), (124, 336, 14), (272, 236, 11)]:
        draw_star(d, sx, sy, sr, sr * 0.34, (242, 188, 86, 235), points=4)
    for cx, cy, r in [(476, 72, 9), (72, 476, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(218, 126, 56, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "demon" / "sticker-tl.webp", "WEBP", quality=92)

    # --- DEMON BOTTOM-RIGHT: Interlocking brass seals + ember nodes ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (218, 134, 58, 230), 9)
    draw_gear_seal(d, 408, 396, 86, (226, 168, 72, 240), (34, 26, 24, 230), teeth=8)
    draw_gear_seal(d, 318, 488, 48, (186, 94, 42, 235), (42, 28, 22, 225), teeth=6)
    for cx, cy, r in [(166, 562, 9), (558, 166, 9), (492, 276, 8)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(238, 182, 82, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "demon" / "sticker-br.webp", "WEBP", quality=92)

    # --- PROMETHEAN TOP-LEFT: Alchemical bronze diamond + silver stitches ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (146, 104, 62, 230), 9)
    draw_bezier_vine(d, [(118, 344), (192, 248), (272, 184)], (176, 188, 198, 215), 5)
    draw_alchemical_diamond(d, 172, 172, 92, (206, 146, 78, 240), (196, 208, 218, 235))
    for cx, cy, r in [(476, 72, 9), (72, 476, 9), (328, 118, 7), (122, 326, 7)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(206, 152, 84, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "promethean" / "sticker-tl.webp", "WEBP", quality=92)

    # --- PROMETHEAN BOTTOM-RIGHT: Forged crucible emblem + sparks ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (166, 178, 188, 225), 8)
    d.ellipse((288, 280, 512, 504), fill=(36, 36, 40, 220), outline=(206, 146, 78, 235), width=6)
    draw_alchemical_diamond(d, 400, 392, 82, (224, 162, 86, 245), (206, 218, 228, 235))
    for sx, sy, sr in [(284, 474, 13), (484, 256, 14)]:
        draw_star(d, sx, sy, sr, sr * 0.34, (242, 186, 96, 235), points=4)
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(206, 152, 84, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "promethean" / "sticker-br.webp", "WEBP", quality=92)

    # --- MUMMY TOP-LEFT: Winged solar disc + lapis lazuli arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (48, 88, 158, 230), 9)
    draw_bezier_vine(d, [(118, 360), (176, 254), (274, 178)], (226, 178, 68, 225), 6)
    draw_sun_disc(d, 194, 174, 58, (232, 184, 72, 245), (42, 78, 146, 235))
    for sx, sy, sr in [(378, 118, 14), (118, 342, 14)]:
        draw_star(d, sx, sy, sr, sr * 0.36, (238, 194, 82, 235), points=8)
    for cx, cy, r in [(476, 72, 9), (72, 476, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(232, 184, 72, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "mummy" / "sticker-tl.webp", "WEBP", quality=92)

    # --- MUMMY BOTTOM-RIGHT: Lapis solar medallion + golden border ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (226, 178, 68, 230), 9)
    d.ellipse((288, 280, 512, 504), fill=(24, 48, 98, 225), outline=(232, 184, 72, 240), width=6)
    draw_sun_disc(d, 400, 392, 52, (236, 192, 78, 245), (44, 96, 152, 235))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(232, 184, 72, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "mummy" / "sticker-br.webp", "WEBP", quality=92)

    # --- HUNTER TOP-LEFT: Vigil crosshair + amber candle spark ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (92, 102, 114, 230), 9)
    draw_bezier_vine(d, [(118, 352), (178, 250), (268, 184)], (218, 146, 54, 220), 5)
    draw_vigil_crosshair(d, 172, 172, 86, (164, 174, 186, 240), (238, 166, 56, 245))
    for cx, cy, r in [(476, 72, 9), (72, 476, 9), (332, 122, 6), (124, 336, 6)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(228, 158, 56, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "hunter" / "sticker-tl.webp", "WEBP", quality=92)

    # --- HUNTER BOTTOM-RIGHT: Iron shield crest & amber beacon ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (218, 146, 54, 225), 8)
    d.ellipse((292, 284, 508, 500), fill=(32, 36, 44, 225), outline=(168, 178, 190, 235), width=6)
    draw_vigil_crosshair(d, 400, 392, 76, (186, 196, 208, 240), (242, 172, 62, 245))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(228, 158, 56, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "hunter" / "sticker-br.webp", "WEBP", quality=92)

    # --- BEAST TOP-LEFT: Primordial beast eye + amber claw arc ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (146, 78, 34, 235), 11)
    draw_bezier_vine(d, [(124, 344), (186, 250), (268, 188)], (218, 146, 58, 220), 6)
    draw_beast_eye(d, 176, 176, 72, (206, 126, 44, 245), (38, 24, 16, 245), (248, 206, 108, 245))
    for cx, cy, r in [(476, 72, 10), (72, 476, 10), (318, 124, 7)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(218, 146, 58, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "beast" / "sticker-tl.webp", "WEBP", quality=92)

    # --- BEAST BOTTOM-RIGHT: Lair medallion with primordial eye ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (212, 138, 54, 235), 10)
    d.ellipse((288, 280, 512, 504), fill=(36, 22, 16, 230), outline=(218, 146, 58, 240), width=6)
    draw_beast_eye(d, 400, 392, 66, (218, 138, 48, 245), (32, 18, 12, 245), (248, 212, 118, 245))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(218, 146, 58, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "beast" / "sticker-br.webp", "WEBP", quality=92)

    # --- DEVIANT TOP-LEFT: Fractured cyan/acid containment prism ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (34, 142, 162, 230), 9)
    draw_bezier_vine(d, [(124, 344), (186, 250), (268, 188)], (162, 218, 68, 215), 5)
    draw_fracture_prism(d, 176, 176, 86, (88, 218, 232, 245), (178, 238, 86, 240), (16, 34, 42, 235))
    for cx, cy, r in [(476, 72, 9), (72, 476, 9), (326, 120, 7)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(112, 224, 236, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "deviant" / "sticker-tl.webp", "WEBP", quality=92)

    # --- DEVIANT BOTTOM-RIGHT: Shattered containment seal ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (168, 222, 74, 225), 8)
    draw_fracture_prism(d, 400, 392, 92, (98, 224, 238, 245), (186, 242, 94, 240), (14, 30, 38, 235))
    for sx, sy, sr in [(286, 476, 12), (484, 256, 13)]:
        draw_star(d, sx, sy, sr, sr * 0.34, (186, 242, 94, 235), points=4)
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(112, 224, 236, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "deviant" / "sticker-br.webp", "WEBP", quality=92)

    # --- EXALTED TOP-LEFT: Orichalcum solar lotus ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (214, 168, 52, 235), 9)
    draw_bezier_vine(d, [(124, 344), (186, 250), (268, 188)], (42, 148, 118, 220), 6)
    draw_solar_lotus(d, 176, 176, 88, (226, 178, 54, 245), (252, 246, 224, 245), (48, 152, 122, 235))
    for sx, sy, sr in [(336, 118, 15), (122, 336, 14)]:
        draw_star(d, sx, sy, sr, sr * 0.34, (242, 204, 88, 240), points=8)
    for cx, cy, r in [(476, 72, 9), (72, 476, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(226, 178, 54, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "exalted" / "sticker-tl.webp", "WEBP", quality=92)

    # --- EXALTED BOTTOM-RIGHT: Golden solar medallion ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (226, 178, 54, 235), 9)
    d.ellipse((288, 280, 512, 504), fill=(26, 24, 16, 225), outline=(232, 186, 62, 240), width=6)
    draw_solar_lotus(d, 400, 392, 82, (238, 194, 68, 245), (254, 248, 230, 245), (56, 162, 128, 235))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(226, 178, 54, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "exalted" / "sticker-br.webp", "WEBP", quality=92)

    # --- ORIENT TOP-LEFT: Imperial crimson folding fan + gold dots ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (168, 36, 46, 235), 9)
    draw_bezier_vine(d, [(124, 344), (186, 250), (268, 188)], (216, 172, 78, 225), 5)
    draw_imperial_fan(d, 184, 224, 114, (176, 36, 44, 245), (226, 182, 82, 240), (36, 28, 28, 235))
    for cx, cy, r in [(476, 72, 9), (72, 476, 9), (326, 122, 8)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(226, 182, 82, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "orient" / "sticker-tl.webp", "WEBP", quality=92)

    # --- ORIENT BOTTOM-RIGHT: Sumi lacquer medallion + lotus star ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (216, 172, 78, 235), 9)
    d.ellipse((288, 280, 512, 504), fill=(156, 30, 38, 230), outline=(226, 182, 82, 240), width=6)
    draw_solar_lotus(d, 400, 392, 72, (232, 188, 86, 245), (252, 242, 228, 240), (42, 34, 34, 230))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(226, 182, 82, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "orient" / "sticker-br.webp", "WEBP", quality=92)

    # --- STREET FIGHTER TOP-LEFT: Arena chevron emblem ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(72, 472), (62, 224), (192, 86), (474, 72)], (44, 92, 168, 235), 10)
    draw_bezier_vine(d, [(124, 344), (186, 250), (268, 188)], (206, 52, 48, 225), 6)
    draw_arena_emblem(d, 176, 176, 86, (212, 48, 48, 245), (176, 192, 214, 240), (242, 182, 56, 245))
    for cx, cy, r in [(476, 72, 9), (72, 476, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(242, 182, 56, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "streetfighter" / "sticker-tl.webp", "WEBP", quality=92)

    # --- STREET FIGHTER BOTTOM-RIGHT: Steel ring crest ---
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    draw_bezier_vine(d, [(172, 562), (434, 562), (558, 434), (558, 172)], (212, 48, 48, 235), 9)
    d.ellipse((288, 280, 512, 504), fill=(22, 32, 52, 230), outline=(186, 202, 224, 240), width=6)
    draw_arena_emblem(d, 400, 392, 78, (224, 56, 52, 245), (192, 208, 228, 240), (246, 188, 62, 245))
    for cx, cy, r in [(166, 562, 9), (558, 166, 9)]:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(242, 182, 56, 235))
    im.resize((320, 320), Image.Resampling.LANCZOS).save(OUT / "streetfighter" / "sticker-br.webp", "WEBP", quality=92)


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

    # === GEIST PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (245, 249, 246, 255))
    watercolor_blob(img, 45, 45, 215, 215, (42, 132, 108), 50, 701, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (176, 142, 74), 44, 702, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (54, 108, 96), 48, 703, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (36, 120, 98), 48, 704, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(38, 108, 88, 200), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(176, 142, 74, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (44, 118, 96, 195), 3)
        draw_key(d, cx - 8 * sx, cy - 6 * sy, 0.42, (168, 134, 68, 215), (48, 138, 112, 205))
    draw_lantern(d, 174, 48, 0.36, (168, 134, 68, 195), (96, 198, 168, 175), (232, 255, 246, 220))
    draw_lantern(d, w - 174, 48, 0.36, (168, 134, 68, 195), (96, 198, 168, 175), (232, 255, 246, 220))
    out = add_paper_grain(img, 4, 711)
    out.save(OUT / "geist" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === GEIST PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (249, 251, 249, 255))
    watercolor_blob(img, 30, 30, 140, 140, (42, 132, 108), 30, 705, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (176, 142, 74), 28, 706, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(64, 128, 108, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (176, 142, 74, 175), 2)
        d.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), fill=(48, 138, 112, 170))
    out = add_paper_grain(img, 3, 712)
    out.save(OUT / "geist" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === DEMON PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (249, 245, 238, 255))
    watercolor_blob(img, 45, 45, 215, 215, (172, 92, 42), 52, 801, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (112, 88, 72), 44, 802, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (148, 74, 34), 48, 803, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (186, 128, 56), 46, 804, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(146, 76, 36, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(186, 132, 62, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (146, 78, 38, 195), 3)
        draw_gear_seal(d, cx - 8 * sx, cy - 8 * sy, 26, (178, 102, 44, 215), (242, 232, 218, 200), teeth=8)
    for dx in (176, w - 176):
        draw_star(d, dx, 46, 10, 3.5, (186, 132, 62, 195), points=4)
    out = add_paper_grain(img, 4, 811)
    out.save(OUT / "demon" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === DEMON PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (252, 249, 244, 255))
    watercolor_blob(img, 30, 30, 140, 140, (172, 92, 42), 30, 805, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (186, 128, 56), 28, 806, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(156, 98, 58, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (182, 118, 54, 175), 2)
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), outline=(152, 82, 42, 175), width=2)
    out = add_paper_grain(img, 3, 812)
    out.save(OUT / "demon" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === PROMETHEAN PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (247, 244, 239, 255))
    watercolor_blob(img, 45, 45, 215, 215, (142, 98, 56), 48, 901, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (98, 108, 118), 44, 902, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (124, 86, 48), 46, 903, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (88, 98, 108), 44, 904, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(118, 86, 52, 200), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(124, 134, 144, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (118, 92, 62, 195), 3)
        draw_alchemical_diamond(d, cx - 8 * sx, cy - 8 * sy, 28, (166, 114, 58, 215), (108, 122, 136, 205))
    draw_alchemical_diamond(d, w // 2, 42, 14, (166, 114, 58, 195), (108, 122, 136, 185))
    out = add_paper_grain(img, 4, 911)
    out.save(OUT / "promethean" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === PROMETHEAN PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (251, 249, 246, 255))
    watercolor_blob(img, 30, 30, 140, 140, (142, 98, 56), 28, 905, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (98, 108, 118), 28, 906, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(126, 112, 96, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (134, 104, 72, 175), 2)
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=(118, 128, 138, 165))
    out = add_paper_grain(img, 3, 912)
    out.save(OUT / "promethean" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === MUMMY PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (250, 245, 232, 255))
    watercolor_blob(img, 45, 45, 215, 215, (192, 146, 54), 52, 1001, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (42, 82, 148), 46, 1002, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (38, 92, 142), 46, 1003, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (186, 138, 52), 50, 1004, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(42, 82, 148, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(196, 152, 58, 190), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (44, 86, 152, 195), 3)
        draw_star(d, cx - 8 * sx, cy - 8 * sy, 22, 8, (196, 152, 56, 220), points=8)
    draw_sun_disc(d, w // 2, 42, 18, (206, 158, 56, 225), (42, 82, 148, 215))
    out = add_paper_grain(img, 4, 1011)
    out.save(OUT / "mummy" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === MUMMY PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (252, 249, 241, 255))
    watercolor_blob(img, 30, 30, 140, 140, (192, 146, 54), 30, 1005, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (42, 82, 148), 28, 1006, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(142, 128, 86, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (192, 148, 56, 175), 2)
        draw_star(d, cx, cy, 10, 4, (42, 82, 148, 175), points=8)
    out = add_paper_grain(img, 3, 1012)
    out.save(OUT / "mummy" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === HUNTER PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (247, 244, 239, 255))
    watercolor_blob(img, 45, 45, 215, 215, (82, 88, 96), 46, 1101, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (184, 122, 42), 44, 1102, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (156, 86, 44), 42, 1103, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (74, 82, 92), 46, 1104, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(72, 78, 88, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(188, 128, 46, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (82, 88, 98, 195), 3)
        draw_vigil_crosshair(d, cx - 8 * sx, cy - 8 * sy, 26, (78, 86, 98, 210), (196, 128, 42, 220))
    draw_vigil_crosshair(d, w // 2, 42, 16, (78, 86, 98, 195), (196, 128, 42, 215))
    out = add_paper_grain(img, 4, 1111)
    out.save(OUT / "hunter" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === HUNTER PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (251, 249, 246, 255))
    watercolor_blob(img, 30, 30, 140, 140, (82, 88, 96), 28, 1105, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (184, 122, 42), 28, 1106, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(108, 112, 118, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (168, 116, 48, 175), 2)
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=(88, 96, 108, 170))
    out = add_paper_grain(img, 3, 1112)
    out.save(OUT / "hunter" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === BEAST PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (249, 243, 234, 255))
    watercolor_blob(img, 45, 45, 215, 215, (166, 98, 42), 50, 1201, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (118, 62, 34), 46, 1202, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (148, 86, 38), 48, 1203, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (92, 68, 46), 46, 1204, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(126, 68, 32, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(196, 134, 58, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (134, 72, 34, 195), 4)
        draw_beast_eye(d, cx - 6 * sx, cy - 6 * sy, 22, (196, 122, 42, 225), (38, 22, 14, 225), (242, 204, 114, 225))
    draw_beast_eye(d, w // 2, 42, 15, (196, 122, 42, 215), (38, 22, 14, 215), (242, 204, 114, 220))
    out = add_paper_grain(img, 4, 1211)
    out.save(OUT / "beast" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === BEAST PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (252, 248, 242, 255))
    watercolor_blob(img, 30, 30, 140, 140, (166, 98, 42), 30, 1205, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (118, 62, 34), 28, 1206, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(146, 96, 56, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (186, 122, 52, 175), 3)
        d.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), fill=(134, 72, 34, 170))
    out = add_paper_grain(img, 3, 1212)
    out.save(OUT / "beast" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === DEVIANT PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (242, 248, 249, 255))
    watercolor_blob(img, 45, 45, 215, 215, (28, 132, 148), 50, 1301, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (118, 152, 46), 40, 1302, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (44, 108, 132), 46, 1303, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (82, 98, 108), 44, 1304, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(28, 118, 134, 200), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(126, 166, 52, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (32, 124, 140, 195), 3)
        draw_fracture_prism(d, cx - 8 * sx, cy - 8 * sy, 26, (34, 136, 154, 220), (126, 174, 48, 210), (238, 246, 248, 210))
    draw_fracture_prism(d, w // 2, 42, 15, (34, 136, 154, 210), (126, 174, 48, 205), (238, 246, 248, 200))
    out = add_paper_grain(img, 4, 1311)
    out.save(OUT / "deviant" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === DEVIANT PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (247, 250, 251, 255))
    watercolor_blob(img, 30, 30, 140, 140, (28, 132, 148), 28, 1305, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (118, 152, 46), 24, 1306, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(62, 128, 140, 140), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (126, 166, 52, 170), 2)
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=(34, 132, 148, 165))
    out = add_paper_grain(img, 3, 1312)
    out.save(OUT / "deviant" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === EXALTED PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (251, 246, 234, 255))
    watercolor_blob(img, 45, 45, 215, 215, (202, 156, 48), 52, 1401, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (46, 132, 108), 44, 1402, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (186, 138, 44), 48, 1403, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (52, 118, 98), 44, 1404, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(186, 138, 42, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(46, 132, 108, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (188, 142, 46, 195), 3)
        draw_solar_lotus(d, cx - 8 * sx, cy - 8 * sy, 28, (204, 154, 48, 225), (252, 246, 226, 220), (46, 134, 108, 210))
    draw_solar_lotus(d, w // 2, 42, 17, (204, 154, 48, 225), (252, 246, 226, 220), (46, 134, 108, 210))
    out = add_paper_grain(img, 4, 1411)
    out.save(OUT / "exalted" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === EXALTED PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (253, 250, 242, 255))
    watercolor_blob(img, 30, 30, 140, 140, (202, 156, 48), 30, 1405, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (46, 132, 108), 26, 1406, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(176, 146, 72, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (196, 152, 52, 175), 2)
        draw_star(d, cx, cy, 10, 4, (46, 132, 108, 175), points=8)
    out = add_paper_grain(img, 3, 1412)
    out.save(OUT / "exalted" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === ORIENT PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (250, 244, 238, 255))
    watercolor_blob(img, 45, 45, 215, 215, (172, 38, 46), 50, 1501, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (188, 142, 62), 42, 1502, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (142, 34, 42), 46, 1503, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (62, 58, 56), 44, 1504, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(148, 34, 42, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(194, 148, 62, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (152, 36, 44, 195), 3)
        draw_solar_lotus(d, cx - 8 * sx, cy - 8 * sy, 26, (196, 148, 62, 220), (250, 240, 228, 220), (156, 36, 44, 215))
    draw_imperial_fan(d, w // 2, 58, 28, (162, 34, 42, 215), (206, 158, 62, 220), (42, 32, 32, 215))
    out = add_paper_grain(img, 4, 1511)
    out.save(OUT / "orient" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === ORIENT PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (252, 249, 244, 255))
    watercolor_blob(img, 30, 30, 140, 140, (172, 38, 46), 30, 1505, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (188, 142, 62), 26, 1506, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(148, 68, 72, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (188, 142, 62, 175), 2)
        d.ellipse((cx - 8, cy - 8, cx + 8, cy + 8), fill=(156, 36, 44, 170))
    out = add_paper_grain(img, 3, 1512)
    out.save(OUT / "orient" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)

    # === STREET FIGHTER PDF PAGE 1 ===
    img = Image.new("RGBA", (w, h), (244, 246, 250, 255))
    watercolor_blob(img, 45, 45, 215, 215, (186, 44, 44), 48, 1601, 56)
    watercolor_blob(img, w - 45, 45, 210, 210, (42, 88, 162), 46, 1602, 56)
    watercolor_blob(img, 45, h - 45, 220, 220, (38, 76, 142), 46, 1603, 56)
    watercolor_blob(img, w - 45, h - 45, 220, 220, (206, 136, 38), 44, 1604, 56)
    d = ImageDraw.Draw(img)
    d.rectangle((30, 30, w - 30, h - 30), outline=(42, 82, 152, 205), width=4)
    d.rectangle((46, 46, w - 46, h - 46), outline=(188, 46, 46, 185), width=2)
    for cx, cy, sx, sy in [(82, 82, 1, 1), (w - 82, 82, -1, 1), (82, h - 82, 1, -1), (w - 82, h - 82, -1, -1)]:
        draw_bezier_vine(d, [(cx - 40 * sx, cy + 160 * sy), (cx - 40 * sx, cy + 18 * sy), (cx + 150 * sx, cy - 40 * sy)], (44, 86, 156, 195), 3)
        draw_arena_emblem(d, cx - 8 * sx, cy - 8 * sy, 26, (192, 46, 46, 220), (52, 82, 132, 215), (218, 154, 42, 220))
    draw_arena_emblem(d, w // 2, 42, 16, (192, 46, 46, 220), (52, 82, 132, 215), (218, 154, 42, 220))
    out = add_paper_grain(img, 4, 1611)
    out.save(OUT / "streetfighter" / "pdf-p1.jpg", "JPEG", quality=86, optimize=True)

    # === STREET FIGHTER PDF EXTRA ===
    img = Image.new("RGBA", (w, h), (249, 250, 253, 255))
    watercolor_blob(img, 30, 30, 140, 140, (186, 44, 44), 28, 1605, 52)
    watercolor_blob(img, w - 30, h - 30, 150, 150, (42, 88, 162), 28, 1606, 54)
    d = ImageDraw.Draw(img)
    d.rectangle((32, 32, w - 32, h - 32), outline=(88, 108, 142, 145), width=2)
    for cx, cy, sx, sy in [(56, 56, 1, 1), (w - 56, 56, -1, 1), (56, h - 56, 1, -1), (w - 56, h - 56, -1, -1)]:
        draw_bezier_vine(d, [(cx - 22 * sx, cy + 72 * sy), (cx - 20 * sx, cy - 16 * sy), (cx + 72 * sx, cy - 22 * sy)], (188, 48, 48, 170), 2)
        d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=(44, 86, 156, 170))
    out = add_paper_grain(img, 3, 1612)
    out.save(OUT / "streetfighter" / "pdf-extra.jpg", "JPEG", quality=84, optimize=True)


def main() -> None:
    for theme in (
        "vampire",
        "werewolf",
        "mage",
        "changeling",
        "wraith",
        "geist",
        "demon",
        "promethean",
        "mummy",
        "hunter",
        "beast",
        "deviant",
        "exalted",
        "orient",
        "streetfighter",
    ):
        (OUT / theme).mkdir(parents=True, exist_ok=True)
    generate_ui_backgrounds()
    generate_stickers()
    generate_pdf_pages()
    for p in sorted(OUT.rglob("*")):
        if p.is_file():
            print(f"{p.relative_to(ROOT)}  ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
