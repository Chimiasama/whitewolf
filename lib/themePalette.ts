export type ColorMode = 'light' | 'dark';
export type ThemeId = 'limpo' | 'vampire' | 'werewolf';
export type SheetThemeOverride = 'app' | ThemeId;

export type RgbColor = readonly [number, number, number];

export interface ThemeModePalette {
  bg: string;
  panel: string;
  panelDeep: string;
  panelRaised: string;
  ink: string;
  muted: string;
  line: string;
  lineStrong: string;
  accent: string;
  accentFill: string;
  accentInk: string;
  focus: string;
  shadow: string;
  glow: string;
  statBg: string;
  statBorder: string;
  badgeBg: string;
  badgeBorder: string;
  bgImage?: string;
  bgOverlay: string;
  stickerOpacity: number;
}

export interface ThemePdfConfig {
  page1Bg?: string;
  extraBg?: string;
  fallbackBg: RgbColor;
  primary: RgbColor;
  secondary: RgbColor;
  ink: RgbColor;
  muted: RgbColor;
  line: RgbColor;
  panelFill: RgbColor;
  ornament: 'none' | 'gothic' | 'woodland';
}

export interface ThemePalette {
  id: ThemeId;
  name: string;
  subtitle: string;
  description: string;
  illustrated: boolean;
  titleFont: string;
  light: ThemeModePalette;
  dark: ThemeModePalette;
  stickers?: {
    tl: string;
    br: string;
    altTl: string;
    altBr: string;
  };
  pdf: ThemePdfConfig;
}

const baseUrl = import.meta.env.BASE_URL ?? '/';
const asset = (relative: string) => `${baseUrl}${relative.replace(/^\/+/, '')}`;

export const THEME_REGISTRY: Record<ThemeId, ThemePalette> = {
  limpo: {
    id: 'limpo',
    name: 'Padrão Limpo',
    subtitle: 'Minimalista e focado na leitura',
    description: 'Superfícies neutras, bordas simples e zero ornamentos pesados. Ideal para leitura rápida em qualquer tela.',
    illustrated: false,
    titleFont: 'Inter, sans-serif',
    light: {
      bg: '#f4f2ee',
      panel: '#ffffff',
      panelDeep: '#eae7e1',
      panelRaised: '#f7f5f2',
      ink: '#1f2328',
      muted: '#59636e',
      line: '#d0cdc7',
      lineStrong: '#a7a299',
      accent: '#7c2438',
      accentFill: '#7c2438',
      accentInk: '#ffffff',
      focus: '#17528c',
      shadow: '0 2px 10px rgba(31, 35, 40, 0.06)',
      glow: 'none',
      statBg: '#f9f8f6',
      statBorder: '#c9c4bc',
      badgeBg: '#f2ecee',
      badgeBorder: '#7c2438',
      bgOverlay: 'none',
      stickerOpacity: 0,
    },
    dark: {
      bg: '#11151b',
      panel: '#1a2029',
      panelDeep: '#0d1117',
      panelRaised: '#252e3a',
      ink: '#edf2f7',
      muted: '#aeb9c7',
      line: '#3a4656',
      lineStrong: '#5b6b80',
      accent: '#b8cde4',
      accentFill: '#2f4e70',
      accentInk: '#ffffff',
      focus: '#8ed0ff',
      shadow: '0 6px 22px rgba(0, 0, 0, 0.35)',
      glow: 'none',
      statBg: '#151b23',
      statBorder: '#435163',
      badgeBg: '#202b38',
      badgeBorder: '#7f9ebf',
      bgOverlay: 'none',
      stickerOpacity: 0,
    },
    pdf: {
      fallbackBg: [255, 255, 255],
      primary: [115, 42, 62],
      secondary: [130, 120, 118],
      ink: [25, 25, 25],
      muted: [92, 88, 86],
      line: [206, 200, 198],
      panelFill: [250, 249, 248],
      ornament: 'none',
    },
  },

  vampire: {
    id: 'vampire',
    name: 'Vampiro',
    subtitle: 'Noite Carmesim',
    description: 'Pergaminho e vinho no claro; obsidiana ametista com carmesim e latão envelhecido no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f7efe8',
      panel: 'rgba(255, 250, 245, 0.94)',
      panelDeep: 'rgba(241, 229, 219, 0.92)',
      panelRaised: 'rgba(248, 238, 230, 0.96)',
      ink: '#2d1a20',
      muted: '#6e4c56',
      line: '#b99386',
      lineStrong: '#8b2440',
      accent: '#8b1e3f',
      accentFill: '#7b1935',
      accentInk: '#fff7f2',
      focus: '#9b6b28',
      shadow: '0 8px 26px rgba(84, 24, 42, 0.12)',
      glow: 'inset 0 1px 0 rgba(255, 244, 224, 0.72)',
      statBg: 'rgba(250, 242, 234, 0.94)',
      statBorder: '#a97969',
      badgeBg: 'rgba(139, 30, 63, 0.10)',
      badgeBorder: '#8b1e3f',
      bgImage: asset('themes/vampire/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(249, 243, 237, 0.18), rgba(247, 239, 232, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#120a10',
      panel: 'rgba(28, 17, 26, 0.90)',
      panelDeep: 'rgba(16, 10, 15, 0.92)',
      panelRaised: 'rgba(46, 28, 41, 0.92)',
      ink: '#f6eae6',
      muted: '#cbb1b8',
      line: '#6f4252',
      lineStrong: '#c28b4d',
      accent: '#f08b9d',
      accentFill: '#8d1c3c',
      accentInk: '#fff6f6',
      focus: '#e7bd7c',
      shadow: '0 12px 32px rgba(4, 1, 4, 0.62)',
      glow: '0 0 24px rgba(168, 38, 72, 0.18), inset 0 1px 0 rgba(231, 189, 124, 0.18)',
      statBg: 'rgba(34, 19, 30, 0.92)',
      statBorder: '#9e6858',
      badgeBg: 'rgba(141, 28, 60, 0.28)',
      badgeBorder: '#d7a168',
      bgImage: asset('themes/vampire/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(16, 9, 14, 0.36), rgba(16, 9, 14, 0.48))',
      stickerOpacity: 0.72,
    },
    stickers: {
      tl: asset('themes/vampire/sticker-tl.webp'),
      br: asset('themes/vampire/sticker-br.webp'),
      altTl: 'Ornamento gótico de rosa carmesim',
      altBr: 'Ornamento gótico de morcego dourado',
    },
    pdf: {
      page1Bg: asset('themes/vampire/pdf-p1.jpg'),
      extraBg: asset('themes/vampire/pdf-extra.jpg'),
      fallbackBg: [250, 245, 239],
      primary: [118, 28, 52],
      secondary: [168, 124, 68],
      ink: [40, 24, 30],
      muted: [108, 78, 86],
      line: [194, 162, 148],
      panelFill: [255, 251, 247],
      ornament: 'gothic',
    },
  },

  werewolf: {
    id: 'werewolf',
    name: 'Lobisomem',
    subtitle: 'Lua e Raízes',
    description: 'Sálvia clara e musgo natural no claro; floresta noturna matizada com prata lunar no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#eff4ec',
      panel: 'rgba(249, 252, 247, 0.94)',
      panelDeep: 'rgba(227, 236, 224, 0.92)',
      panelRaised: 'rgba(237, 244, 234, 0.96)',
      ink: '#192b23',
      muted: '#486356',
      line: '#89a794',
      lineStrong: '#2c6b4f',
      accent: '#1f5e43',
      accentFill: '#215d44',
      accentInk: '#f4fff8',
      focus: '#2d6882',
      shadow: '0 8px 26px rgba(24, 62, 46, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.72)',
      statBg: 'rgba(240, 247, 238, 0.94)',
      statBorder: '#6e967e',
      badgeBg: 'rgba(33, 93, 68, 0.10)',
      badgeBorder: '#215d44',
      bgImage: asset('themes/werewolf/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(242, 245, 238, 0.18), rgba(238, 244, 235, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#081310',
      panel: 'rgba(16, 33, 27, 0.90)',
      panelDeep: 'rgba(9, 20, 16, 0.92)',
      panelRaised: 'rgba(27, 52, 42, 0.92)',
      ink: '#ebf4ec',
      muted: '#aec7b8',
      line: '#3f6e59',
      lineStrong: '#8fc7ac',
      accent: '#98dfb8',
      accentFill: '#236149',
      accentInk: '#f2fff8',
      focus: '#c7e3d4',
      shadow: '0 12px 32px rgba(1, 8, 6, 0.62)',
      glow: '0 0 24px rgba(56, 148, 108, 0.16), inset 0 1px 0 rgba(168, 224, 198, 0.16)',
      statBg: 'rgba(18, 38, 31, 0.92)',
      statBorder: '#4e846c',
      badgeBg: 'rgba(35, 97, 73, 0.28)',
      badgeBorder: '#98dfb8',
      bgImage: asset('themes/werewolf/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(8, 19, 15, 0.36), rgba(8, 19, 15, 0.48))',
      stickerOpacity: 0.72,
    },
    stickers: {
      tl: asset('themes/werewolf/sticker-tl.webp'),
      br: asset('themes/werewolf/sticker-br.webp'),
      altTl: 'Ornamento de lua crescente e pinho',
      altBr: 'Medalhão de lobo uivando e samambaias',
    },
    pdf: {
      page1Bg: asset('themes/werewolf/pdf-p1.jpg'),
      extraBg: asset('themes/werewolf/pdf-extra.jpg'),
      fallbackBg: [245, 248, 242],
      primary: [34, 92, 68],
      secondary: [98, 134, 114],
      ink: [24, 42, 34],
      muted: [72, 98, 86],
      line: [152, 180, 162],
      panelFill: [250, 253, 248],
      ornament: 'woodland',
    },
  },
};

export const THEME_LIST: ThemePalette[] = [
  THEME_REGISTRY.limpo,
  THEME_REGISTRY.vampire,
  THEME_REGISTRY.werewolf,
];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === 'limpo' || value === 'vampire' || value === 'werewolf';
}

export function isColorMode(value: string | null | undefined): value is ColorMode {
  return value === 'light' || value === 'dark';
}

export function migrateLegacyTheme(raw: string | null): { themeId: ThemeId; colorMode: ColorMode } {
  if (raw === 'vampire') return { themeId: 'vampire', colorMode: 'dark' };
  if (raw === 'werewolf') return { themeId: 'werewolf', colorMode: 'dark' };
  if (raw === 'paper' || raw === 'medieval') return { themeId: 'limpo', colorMode: 'light' };
  return { themeId: 'limpo', colorMode: 'dark' };
}

export function getThemePalette(id: ThemeId): ThemePalette {
  return THEME_REGISTRY[id] ?? THEME_REGISTRY.limpo;
}

export function applyThemeToDocument(themeId: ThemeId, colorMode: ColorMode): void {
  const palette = getThemePalette(themeId);
  const mode = palette[colorMode];
  const root = document.documentElement;
  root.dataset.theme = themeId;
  root.dataset.mode = colorMode;
  root.style.colorScheme = colorMode;

  const vars: Record<string, string> = {
    '--app-bg': mode.bg,
    '--panel': mode.panel,
    '--panel-deep': mode.panelDeep,
    '--panel-raised': mode.panelRaised,
    '--ink': mode.ink,
    '--muted': mode.muted,
    '--line': mode.line,
    '--line-strong': mode.lineStrong,
    '--accent': mode.accent,
    '--accent-fill': mode.accentFill,
    '--accent-ink': mode.accentInk,
    '--focus': mode.focus,
    '--theme-shadow': mode.shadow,
    '--theme-glow': mode.glow,
    '--stat-bg': mode.statBg,
    '--stat-border': mode.statBorder,
    '--badge-bg': mode.badgeBg,
    '--badge-border': mode.badgeBorder,
    '--title-font': palette.titleFont,
    '--bg-image': mode.bgImage ? `url("${mode.bgImage}")` : 'none',
    '--bg-overlay': mode.bgOverlay,
    '--sticker-opacity': String(mode.stickerOpacity),
  };
  for (const [k, v] of Object.entries(vars)) {
    root.style.setProperty(k, v);
  }
}
