export type ColorMode = 'light' | 'dark';
export type ThemeId = 'limpo' | 'vampire' | 'werewolf' | 'mage' | 'changeling' | 'wraith';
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
  ornament: 'none' | 'gothic' | 'woodland' | 'arcane' | 'fae' | 'stygian';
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

  mage: {
    id: 'mage',
    name: 'Mago',
    subtitle: 'Arcano Celeste',
    description: 'Lavanda e pergaminho astral no claro; safira cósmica com ouro envelhecido e anéis rúnicos no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f2eef9',
      panel: 'rgba(252, 250, 255, 0.94)',
      panelDeep: 'rgba(233, 227, 246, 0.92)',
      panelRaised: 'rgba(242, 237, 252, 0.96)',
      ink: '#201a38',
      muted: '#574e78',
      line: '#a79ac9',
      lineStrong: '#4b3f96',
      accent: '#4a3a96',
      accentFill: '#45358e',
      accentInk: '#fcfaff',
      focus: '#9b7424',
      shadow: '0 8px 26px rgba(48, 36, 102, 0.12)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.78)',
      statBg: 'rgba(246, 242, 253, 0.94)',
      statBorder: '#8d7fba',
      badgeBg: 'rgba(74, 58, 150, 0.10)',
      badgeBorder: '#8e6b22',
      bgImage: asset('themes/mage/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(244, 241, 250, 0.18), rgba(240, 236, 248, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#0b0c1a',
      panel: 'rgba(20, 20, 44, 0.90)',
      panelDeep: 'rgba(11, 11, 26, 0.92)',
      panelRaised: 'rgba(32, 30, 64, 0.92)',
      ink: '#f1eefc',
      muted: '#b8b2d6',
      line: '#4d4882',
      lineStrong: '#c9a456',
      accent: '#c4b5fd',
      accentFill: '#46388f',
      accentInk: '#faf8ff',
      focus: '#f0cf82',
      shadow: '0 12px 32px rgba(2, 2, 10, 0.65)',
      glow: '0 0 26px rgba(98, 78, 198, 0.18), inset 0 1px 0 rgba(240, 207, 130, 0.18)',
      statBg: 'rgba(22, 21, 48, 0.92)',
      statBorder: '#6a609e',
      badgeBg: 'rgba(70, 56, 143, 0.28)',
      badgeBorder: '#e2bd6d',
      bgImage: asset('themes/mage/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(10, 11, 24, 0.36), rgba(10, 11, 24, 0.48))',
      stickerOpacity: 0.74,
    },
    stickers: {
      tl: asset('themes/mage/sticker-tl.webp'),
      br: asset('themes/mage/sticker-br.webp'),
      altTl: 'Astrolábio celeste e estrelas douradas',
      altBr: 'Medalhão rúnico arcano com bússola',
    },
    pdf: {
      page1Bg: asset('themes/mage/pdf-p1.jpg'),
      extraBg: asset('themes/mage/pdf-extra.jpg'),
      fallbackBg: [247, 244, 252],
      primary: [68, 56, 138],
      secondary: [182, 144, 62],
      ink: [30, 24, 52],
      muted: [84, 76, 118],
      line: [174, 162, 202],
      panelFill: [252, 250, 255],
      ornament: 'arcane',
    },
  },

  changeling: {
    id: 'changeling',
    name: 'Changeling',
    subtitle: 'Bosque Feérico',
    description: 'Opala quente com turquesa e outono no claro; crepúsculo petróleo com cobre e esporos luminosos no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f5f1e9',
      panel: 'rgba(253, 251, 247, 0.94)',
      panelDeep: 'rgba(235, 229, 218, 0.92)',
      panelRaised: 'rgba(244, 239, 230, 0.96)',
      ink: '#1d2d2c',
      muted: '#546866',
      line: '#9ab5af',
      lineStrong: '#24736e',
      accent: '#1f6c68',
      accentFill: '#216964',
      accentInk: '#f6fffd',
      focus: '#b06130',
      shadow: '0 8px 26px rgba(32, 74, 72, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 250, 242, 0.78)',
      statBg: 'rgba(242, 247, 244, 0.94)',
      statBorder: '#7ca39c',
      badgeBg: 'rgba(176, 97, 48, 0.10)',
      badgeBorder: '#a85a2c',
      bgImage: asset('themes/changeling/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(247, 243, 236, 0.18), rgba(243, 238, 229, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#091517',
      panel: 'rgba(15, 34, 36, 0.90)',
      panelDeep: 'rgba(9, 20, 22, 0.92)',
      panelRaised: 'rgba(24, 52, 54, 0.92)',
      ink: '#edf6f4',
      muted: '#a9c7c3',
      line: '#3b6d6c',
      lineStrong: '#cf8b56',
      accent: '#8ee3d7',
      accentFill: '#1e6865',
      accentInk: '#f3fffd',
      focus: '#f0b27c',
      shadow: '0 12px 32px rgba(2, 10, 11, 0.64)',
      glow: '0 0 24px rgba(42, 148, 142, 0.17), inset 0 1px 0 rgba(240, 178, 124, 0.16)',
      statBg: 'rgba(17, 38, 40, 0.92)',
      statBorder: '#508a86',
      badgeBg: 'rgba(184, 102, 54, 0.24)',
      badgeBorder: '#e2a168',
      bgImage: asset('themes/changeling/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(9, 20, 22, 0.35), rgba(9, 20, 22, 0.47))',
      stickerOpacity: 0.74,
    },
    stickers: {
      tl: asset('themes/changeling/sticker-tl.webp'),
      br: asset('themes/changeling/sticker-br.webp'),
      altTl: 'Hera outonal com esporos feéricos e lua crescente',
      altBr: 'Máscara feérica estilizada com vinhas de cobre',
    },
    pdf: {
      page1Bg: asset('themes/changeling/pdf-p1.jpg'),
      extraBg: asset('themes/changeling/pdf-extra.jpg'),
      fallbackBg: [249, 246, 239],
      primary: [36, 110, 106],
      secondary: [182, 104, 52],
      ink: [28, 42, 42],
      muted: [80, 98, 96],
      line: [160, 184, 178],
      panelFill: [252, 250, 246],
      ornament: 'fae',
    },
  },

  wraith: {
    id: 'wraith',
    name: 'Aparição',
    subtitle: 'Névoa Estígia',
    description: 'Prata enevoada e azul-ardósia no claro; abismo estígio com correntes de prata e lanterna espectral no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#edf1f6',
      panel: 'rgba(249, 251, 254, 0.94)',
      panelDeep: 'rgba(226, 233, 240, 0.92)',
      panelRaised: 'rgba(236, 241, 247, 0.96)',
      ink: '#1d2733',
      muted: '#4d5e72',
      line: '#9ab0c4',
      lineStrong: '#445f7c',
      accent: '#355270',
      accentFill: '#355270',
      accentInk: '#f5f9ff',
      focus: '#2d6c88',
      shadow: '0 8px 26px rgba(32, 50, 72, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.80)',
      statBg: 'rgba(240, 245, 250, 0.94)',
      statBorder: '#829bb2',
      badgeBg: 'rgba(53, 82, 112, 0.10)',
      badgeBorder: '#445f7c',
      bgImage: asset('themes/wraith/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(239, 243, 247, 0.18), rgba(235, 240, 246, 0.30))',
      stickerOpacity: 0.90,
    },
    dark: {
      bg: '#0a0f16',
      panel: 'rgba(18, 25, 36, 0.90)',
      panelDeep: 'rgba(10, 14, 21, 0.92)',
      panelRaised: 'rgba(28, 39, 54, 0.92)',
      ink: '#e9f0f7',
      muted: '#a4b6c9',
      line: '#455c74',
      lineStrong: '#9bb6cf',
      accent: '#b6d8eb',
      accentFill: '#304a66',
      accentInk: '#f4faff',
      focus: '#cfe9f7',
      shadow: '0 12px 32px rgba(2, 5, 9, 0.66)',
      glow: '0 0 24px rgba(102, 152, 186, 0.15), inset 0 1px 0 rgba(196, 224, 242, 0.14)',
      statBg: 'rgba(20, 29, 41, 0.92)',
      statBorder: '#587490',
      badgeBg: 'rgba(48, 74, 102, 0.28)',
      badgeBorder: '#a8cbe0',
      bgImage: asset('themes/wraith/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(10, 14, 20, 0.36), rgba(10, 14, 20, 0.48))',
      stickerOpacity: 0.72,
    },
    stickers: {
      tl: asset('themes/wraith/sticker-tl.webp'),
      br: asset('themes/wraith/sticker-br.webp'),
      altTl: 'Arco de correntes de prata e estrela espectral',
      altBr: 'Lanterna estígia pálida com correntes de prata',
    },
    pdf: {
      page1Bg: asset('themes/wraith/pdf-p1.jpg'),
      extraBg: asset('themes/wraith/pdf-extra.jpg'),
      fallbackBg: [242, 246, 250],
      primary: [58, 78, 104],
      secondary: [122, 146, 170],
      ink: [28, 38, 50],
      muted: [76, 92, 110],
      line: [164, 180, 198],
      panelFill: [248, 250, 253],
      ornament: 'stygian',
    },
  },
};

export const THEME_LIST: ThemePalette[] = [
  THEME_REGISTRY.limpo,
  THEME_REGISTRY.vampire,
  THEME_REGISTRY.werewolf,
  THEME_REGISTRY.mage,
  THEME_REGISTRY.changeling,
  THEME_REGISTRY.wraith,
];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return (
    value === 'limpo' ||
    value === 'vampire' ||
    value === 'werewolf' ||
    value === 'mage' ||
    value === 'changeling' ||
    value === 'wraith'
  );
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
