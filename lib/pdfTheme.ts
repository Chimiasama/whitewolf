import type { jsPDF } from 'jspdf';
import { getThemePalette, type RgbColor, type ThemeId } from './themePalette';

export interface PdfThemeImages {
  page1?: string;
  extra?: string;
}

const imageCache = new Map<string, Promise<string | undefined>>();

async function fetchAsDataUrl(url: string): Promise<string | undefined> {
  try {
    const response = await fetch(url);
    if (!response.ok) return undefined;
    const blob = await response.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  } catch {
    return undefined;
  }
}

export async function loadPdfThemeImages(themeId: ThemeId): Promise<PdfThemeImages> {
  const { pdf } = getThemePalette(themeId);
  const load = (url?: string) => {
    if (!url) return Promise.resolve(undefined);
    const cached = imageCache.get(url);
    if (cached) return cached;
    const promise = fetchAsDataUrl(url);
    imageCache.set(url, promise);
    return promise;
  };
  const [page1, extra] = await Promise.all([load(pdf.page1Bg), load(pdf.extraBg)]);
  return { page1, extra };
}

/**
 * Paint an A4 page background strictly behind dynamic vector content.
 * Uses jsPDF image alias caching so each background is embedded only ONCE per PDF.
 * Falls back safely to a solid theme fill if the image cannot be loaded.
 */
export function paintPdfPage(
  doc: jsPDF,
  themeId: ThemeId,
  images: PdfThemeImages,
  isFirstPage: boolean,
): void {
  const { pdf } = getThemePalette(themeId);
  const dataUrl = isFirstPage ? images.page1 : (images.extra ?? images.page1);
  if (dataUrl) {
    try {
      const alias = `ww_theme_${themeId}_${isFirstPage ? 'p1' : 'extra'}`;
      const fmt = dataUrl.startsWith('data:image/png') ? 'PNG' : 'JPEG';
      doc.addImage(dataUrl, fmt, 0, 0, 210, 297, alias, 'FAST');
      return;
    } catch {
      // Fall through to solid background fallback.
    }
  }
  doc.setFillColor(...(pdf.fallbackBg as [number, number, number]));
  doc.rect(0, 0, 210, 297, 'F');
}

export function mixRgb(a: RgbColor, b: RgbColor, t: number): [number, number, number] {
  const k = Math.max(0, Math.min(1, t));
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

export function pdfThemeColors(themeId: ThemeId): {
  primary: [number, number, number];
  secondary: [number, number, number];
  ink: [number, number, number];
  muted: [number, number, number];
  line: [number, number, number];
  panelFill: [number, number, number];
  fallbackBg: [number, number, number];
  ornament:
    | 'none'
    | 'gothic'
    | 'woodland'
    | 'arcane'
    | 'fae'
    | 'stygian'
    | 'sepulchral'
    | 'infernal'
    | 'alchemical'
    | 'solar'
    | 'vigil'
    | 'primal'
    | 'fracture'
    | 'lotus'
    | 'imperial'
    | 'arena'
    | 'neoclassical'
    | 'ashchain'
    | 'stencil'
    | 'dossier'
    | 'hermetic'
    | 'abyss'
    | 'artnouveau'
    | 'sewer'
    | 'fracturedmoon'
    | 'gaslight'
    | 'illuminated'
    | 'blinds';
} {
  const { pdf } = getThemePalette(themeId);
  const tuple = (c: RgbColor): [number, number, number] => [c[0], c[1], c[2]];
  return {
    primary: tuple(pdf.primary),
    secondary: tuple(pdf.secondary),
    ink: tuple(pdf.ink),
    muted: tuple(pdf.muted),
    line: tuple(pdf.line),
    panelFill: tuple(pdf.panelFill),
    fallbackBg: tuple(pdf.fallbackBg),
    ornament: pdf.ornament,
  };
}

/**
 * Draw crisp vector heading rule + lightweight theme ornament (never blurred at any DPI).
 */
export function drawThemedHeadingRule(
  doc: jsPDF,
  y: number,
  themeId: ThemeId,
  xLeft = 18,
  xRight = 192,
): void {
  const c = pdfThemeColors(themeId);
  if (c.ornament === 'gothic') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.35);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.2);
    doc.line(xLeft + 6, y + 3, xRight - 6, y + 3);
    // Tiny diamond finials at both ends
    doc.setFillColor(...c.secondary);
    for (const dx of [xLeft + 1.2, xRight - 1.2]) {
      doc.line(dx, y + 0.8, dx + 1.2, y + 2);
      doc.line(dx + 1.2, y + 2, dx, y + 3.2);
      doc.line(dx, y + 3.2, dx - 1.2, y + 2);
      doc.line(dx - 1.2, y + 2, dx, y + 0.8);
    }
    return;
  }
  if (c.ornament === 'woodland') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.35);
    doc.line(xLeft + 2, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.25);
    // Minimal leaf-tick flourishes at left & right edges
    doc.line(xLeft, y + 2, xLeft + 2.4, y + 0.7);
    doc.line(xLeft, y + 2, xLeft + 2.4, y + 3.3);
    doc.line(xRight, y + 2, xRight - 2.4, y + 0.7);
    doc.line(xRight, y + 2, xRight - 2.4, y + 3.3);
    return;
  }
  if (c.ornament === 'arcane') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.3);
    doc.line(xLeft + 2, y + 2, mid - 3, y + 2);
    doc.line(mid + 3, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.2);
    doc.line(xLeft + 6, y + 3, xRight - 6, y + 3);
    // Central tiny star/diamond node + end dots
    doc.setFillColor(...c.secondary);
    doc.circle(xLeft + 1, y + 2, 0.7, 'F');
    doc.circle(xRight - 1, y + 2, 0.7, 'F');
    doc.line(mid, y + 0.5, mid + 1.5, y + 2);
    doc.line(mid + 1.5, y + 2, mid, y + 3.5);
    doc.line(mid, y + 3.5, mid - 1.5, y + 2);
    doc.line(mid - 1.5, y + 2, mid, y + 0.5);
    return;
  }
  if (c.ornament === 'fae') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    // Delicate twin leaf/thorn curls and glowing spore dots at both ends
    doc.setFillColor(...c.secondary);
    doc.circle(xLeft + 1.1, y + 2, 0.8, 'F');
    doc.circle(xRight - 1.1, y + 2, 0.8, 'F');
    doc.line(xLeft + 2.2, y + 2, xLeft + 4.4, y + 0.7);
    doc.line(xRight - 2.2, y + 2, xRight - 4.4, y + 3.3);
    return;
  }
  if (c.ornament === 'stygian') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.3);
    doc.line(xLeft + 5, y + 2, xRight - 5, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    // Hollow chain-link rings flanking the heading rule
    doc.ellipse(xLeft + 2, y + 2, 1.5, 0.9, 'S');
    doc.ellipse(xRight - 2, y + 2, 1.5, 0.9, 'S');
    return;
  }
  if (c.ornament === 'sepulchral') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft + 4, y + 2, xRight - 4, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    doc.circle(xLeft + 1.6, y + 2, 1.0, 'S');
    doc.circle(xRight - 1.6, y + 2, 1.0, 'S');
    doc.setFillColor(...c.secondary);
    doc.circle(xLeft + 1.6, y + 2, 0.35, 'F');
    doc.circle(xRight - 1.6, y + 2, 0.35, 'F');
    return;
  }
  if (c.ornament === 'infernal') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.34);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    doc.line(xLeft + 6, y + 3.1, xRight - 6, y + 3.1);
    doc.rect(xLeft, y + 1.1, 1.8, 1.8, 'S');
    doc.rect(xRight - 1.8, y + 1.1, 1.8, 1.8, 'S');
    return;
  }
  if (c.ornament === 'alchemical') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft + 2, y + 2, mid - 2.6, y + 2);
    doc.line(mid + 2.6, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.24);
    doc.circle(mid, y + 2, 1.3, 'S');
    doc.line(xLeft + 0.6, y + 0.8, xLeft + 0.6, y + 3.2);
    doc.line(xRight - 0.6, y + 0.8, xRight - 0.6, y + 3.2);
    return;
  }
  if (c.ornament === 'solar') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft + 2, y + 2, mid - 3.2, y + 2);
    doc.line(mid + 3.2, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    doc.line(xLeft + 5, y + 3, xRight - 5, y + 3);
    doc.setFillColor(...c.secondary);
    doc.circle(mid, y + 2, 1.0, 'F');
    doc.line(mid - 2.6, y + 2, mid - 1.4, y + 1.1);
    doc.line(mid + 2.6, y + 2, mid + 1.4, y + 1.1);
    return;
  }
  if (c.ornament === 'vigil') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.34);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.28);
    // Minimal iron crosshair ticks at edges
    for (const dx of [xLeft + 1.2, xRight - 1.2]) {
      doc.line(dx - 1, y + 2, dx + 1, y + 2);
      doc.line(dx, y + 0.9, dx, y + 3.1);
    }
    return;
  }
  if (c.ornament === 'primal') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.38);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.26);
    for (const dx of [xLeft + 1.2, xRight - 1.2]) {
      doc.line(dx - 0.8, y + 0.9, dx + 0.8, y + 3.1);
      doc.line(dx + 0.2, y + 0.9, dx + 1.6, y + 2.6);
    }
    return;
  }
  if (c.ornament === 'fracture') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft, y + 2, mid - 3, y + 2);
    doc.line(mid + 3, y + 2, xRight, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.28);
    doc.line(mid - 3, y + 2, mid - 1, y + 1.1);
    doc.line(mid - 1, y + 1.1, mid + 1, y + 2.9);
    doc.line(mid + 1, y + 2.9, mid + 3, y + 2);
    return;
  }
  if (c.ornament === 'lotus') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.32);
    doc.line(xLeft + 2, y + 2, mid - 3, y + 2);
    doc.line(mid + 3, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    doc.line(xLeft + 6, y + 3, xRight - 6, y + 3);
    doc.setFillColor(...c.primary);
    doc.circle(mid, y + 2, 1.0, 'F');
    doc.circle(xLeft + 1, y + 2, 0.7, 'F');
    doc.circle(xRight - 1, y + 2, 0.7, 'F');
    return;
  }
  if (c.ornament === 'imperial') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.34);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.24);
    doc.line(xLeft + 4, y + 3.1, xRight - 4, y + 3.1);
    doc.setFillColor(...c.secondary);
    doc.rect(xLeft, y + 1.2, 1.6, 1.6, 'F');
    doc.rect(xRight - 1.6, y + 1.2, 1.6, 1.6, 'F');
    return;
  }
  if (c.ornament === 'arena') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.38);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.30);
    doc.line(xLeft, y + 1.2, xLeft + 2, y + 2);
    doc.line(xLeft, y + 2.8, xLeft + 2, y + 2);
    doc.line(xRight, y + 1.2, xRight - 2, y + 2);
    doc.line(xRight, y + 2.8, xRight - 2, y + 2);
    return;
  }
  if (c.ornament === 'neoclassical' || c.ornament === 'illuminated' || c.ornament === 'gaslight') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.34);
    doc.line(xLeft + 2, y + 1.8, xRight - 2, y + 1.8);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.22);
    doc.line(xLeft + 5, y + 2.9, xRight - 5, y + 2.9);
    doc.setFillColor(...c.secondary);
    doc.circle(mid, y + 1.8, 0.9, 'F');
    doc.circle(xLeft + 1, y + 1.8, 0.6, 'F');
    doc.circle(xRight - 1, y + 1.8, 0.6, 'F');
    return;
  }
  if (c.ornament === 'dossier' || c.ornament === 'blinds') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.3);
    doc.line(xLeft, y + 2, xRight, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.2);
    doc.line(xLeft, y + 2.9, xLeft + 18, y + 2.9);
    doc.line(xRight - 18, y + 2.9, xRight, y + 2.9);
    return;
  }
  if (c.ornament === 'ashchain' || c.ornament === 'sewer') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.34);
    doc.line(xLeft + 3, y + 2, xRight - 3, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.24);
    for (const dx of [xLeft + 1.5, xRight - 1.5]) {
      doc.rect(dx - 1, y + 1.1, 2, 1.8, 'S');
    }
    return;
  }
  if (c.ornament === 'stencil') {
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.36);
    doc.line(xLeft, y + 2, xRight, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.28);
    doc.line(xLeft + 4, y + 3, xLeft + 14, y + 3);
    doc.line(xLeft + 17, y + 3, xLeft + 24, y + 3);
    doc.line(xRight - 14, y + 3, xRight - 4, y + 3);
    return;
  }
  if (c.ornament === 'hermetic' || c.ornament === 'abyss' || c.ornament === 'artnouveau' || c.ornament === 'fracturedmoon') {
    const mid = (xLeft + xRight) / 2;
    doc.setDrawColor(...c.primary);
    doc.setLineWidth(0.3);
    doc.line(xLeft + 2, y + 2, mid - 2.8, y + 2);
    doc.line(mid + 2.8, y + 2, xRight - 2, y + 2);
    doc.setDrawColor(...c.secondary);
    doc.setLineWidth(0.24);
    doc.circle(mid, y + 2, 1.2, 'S');
    return;
  }
  doc.setDrawColor(...c.line);
  doc.setLineWidth(0.25);
  doc.line(xLeft, y + 2, xRight, y + 2);
}
