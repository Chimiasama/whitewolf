export type ColorMode = 'light' | 'dark';
export type ThemeId =
  | 'limpo'
  | 'vampire'
  | 'werewolf'
  | 'mage'
  | 'changeling'
  | 'wraith'
  | 'geist'
  | 'demon'
  | 'promethean'
  | 'mummy'
  | 'hunter';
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
    | 'vigil';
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

  geist: {
    id: 'geist',
    name: 'Geist',
    subtitle: 'Crepúsculo Funerário',
    description: 'Marfim-sálvia com verde-jade e latão no claro; obsidiana-petróleo com jade luminoso e lanternas no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#eef4f0',
      panel: 'rgba(249, 253, 250, 0.94)',
      panelDeep: 'rgba(226, 236, 230, 0.92)',
      panelRaised: 'rgba(236, 244, 239, 0.96)',
      ink: '#182b26',
      muted: '#48635c',
      line: '#8cad9f',
      lineStrong: '#24755d',
      accent: '#1d6b54',
      accentFill: '#1e6953',
      accentInk: '#f4fffb',
      focus: '#9c782a',
      shadow: '0 8px 26px rgba(24, 68, 56, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.78)',
      statBg: 'rgba(241, 248, 244, 0.94)',
      statBorder: '#6fa08e',
      badgeBg: 'rgba(30, 105, 83, 0.10)',
      badgeBorder: '#9c782a',
      bgImage: asset('themes/geist/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(242, 246, 243, 0.18), rgba(238, 244, 240, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#081211',
      panel: 'rgba(14, 31, 28, 0.90)',
      panelDeep: 'rgba(8, 18, 17, 0.92)',
      panelRaised: 'rgba(23, 49, 44, 0.92)',
      ink: '#eaf6f1',
      muted: '#a4c7bc',
      line: '#356b5d',
      lineStrong: '#c9a65a',
      accent: '#7ee6c4',
      accentFill: '#1d6854',
      accentInk: '#f2fff9',
      focus: '#e5c67a',
      shadow: '0 12px 32px rgba(1, 8, 7, 0.64)',
      glow: '0 0 24px rgba(42, 168, 132, 0.16), inset 0 1px 0 rgba(229, 198, 122, 0.16)',
      statBg: 'rgba(16, 36, 33, 0.92)',
      statBorder: '#468a77',
      badgeBg: 'rgba(29, 104, 84, 0.28)',
      badgeBorder: '#d8b468',
      bgImage: asset('themes/geist/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(8, 17, 16, 0.35), rgba(8, 17, 16, 0.47))',
      stickerOpacity: 0.74,
    },
    stickers: {
      tl: asset('themes/geist/sticker-tl.webp'),
      br: asset('themes/geist/sticker-br.webp'),
      altTl: 'Chave funerária de jade e latão',
      altBr: 'Lanterna espectral verde-jade',
    },
    pdf: {
      page1Bg: asset('themes/geist/pdf-p1.jpg'),
      extraBg: asset('themes/geist/pdf-extra.jpg'),
      fallbackBg: [245, 249, 246],
      primary: [34, 104, 84],
      secondary: [168, 134, 68],
      ink: [24, 42, 38],
      muted: [72, 98, 90],
      line: [152, 180, 170],
      panelFill: [250, 253, 251],
      ornament: 'sepulchral',
    },
  },

  demon: {
    id: 'demon',
    name: 'Demônio',
    subtitle: 'Código Infernal',
    description: 'Pergaminho âmbar com cobre queimado no claro; grafite-obsidiana com brasa dourada e engrenagens no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f5eee6',
      panel: 'rgba(253, 249, 244, 0.94)',
      panelDeep: 'rgba(235, 224, 212, 0.92)',
      panelRaised: 'rgba(244, 235, 225, 0.96)',
      ink: '#2a1c16',
      muted: '#6b4e40',
      line: '#bfa18c',
      lineStrong: '#9a4c22',
      accent: '#9a451c',
      accentFill: '#94431d',
      accentInk: '#fff7f0',
      focus: '#a87424',
      shadow: '0 8px 26px rgba(82, 40, 18, 0.12)',
      glow: 'inset 0 1px 0 rgba(255, 246, 234, 0.78)',
      statBg: 'rgba(248, 241, 233, 0.94)',
      statBorder: '#b0866a',
      badgeBg: 'rgba(148, 67, 29, 0.10)',
      badgeBorder: '#9a4c22',
      bgImage: asset('themes/demon/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(247, 241, 234, 0.18), rgba(243, 235, 226, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#100c0a',
      panel: 'rgba(26, 20, 17, 0.90)',
      panelDeep: 'rgba(15, 11, 10, 0.92)',
      panelRaised: 'rgba(42, 31, 25, 0.92)',
      ink: '#f6ede4',
      muted: '#cbb29f',
      line: '#6b4936',
      lineStrong: '#d4964c',
      accent: '#f5a962',
      accentFill: '#96461f',
      accentInk: '#fff7f0',
      focus: '#f2ca78',
      shadow: '0 12px 32px rgba(4, 2, 1, 0.66)',
      glow: '0 0 24px rgba(196, 102, 42, 0.17), inset 0 1px 0 rgba(242, 202, 120, 0.16)',
      statBg: 'rgba(30, 22, 19, 0.92)',
      statBorder: '#8c5d3e',
      badgeBg: 'rgba(150, 70, 31, 0.28)',
      badgeBorder: '#e2a85c',
      bgImage: asset('themes/demon/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(15, 12, 11, 0.36), rgba(15, 12, 11, 0.48))',
      stickerOpacity: 0.74,
    },
    stickers: {
      tl: asset('themes/demon/sticker-tl.webp'),
      br: asset('themes/demon/sticker-br.webp'),
      altTl: 'Selo mecânico quebrado de cobre',
      altBr: 'Engrenagens de latão e brasas',
    },
    pdf: {
      page1Bg: asset('themes/demon/pdf-p1.jpg'),
      extraBg: asset('themes/demon/pdf-extra.jpg'),
      fallbackBg: [249, 245, 238],
      primary: [142, 72, 34],
      secondary: [182, 128, 56],
      ink: [40, 26, 20],
      muted: [104, 76, 62],
      line: [192, 164, 142],
      panelFill: [253, 249, 244],
      ornament: 'infernal',
    },
  },

  promethean: {
    id: 'promethean',
    name: 'Promethean',
    subtitle: 'Forja Alquímica',
    description: 'Pergaminho-areia com bronze e carvão no claro; ferro forjado escuro com cobre incandescente e prata no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f2eee9',
      panel: 'rgba(252, 250, 247, 0.94)',
      panelDeep: 'rgba(232, 226, 219, 0.92)',
      panelRaised: 'rgba(241, 236, 230, 0.96)',
      ink: '#242220',
      muted: '#5e5852',
      line: '#b4a89a',
      lineStrong: '#7e5832',
      accent: '#7a522c',
      accentFill: '#7a522c',
      accentInk: '#fffaf4',
      focus: '#4f6478',
      shadow: '0 8px 26px rgba(56, 46, 38, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.78)',
      statBg: 'rgba(245, 241, 236, 0.94)',
      statBorder: '#9b8b7a',
      badgeBg: 'rgba(122, 82, 44, 0.10)',
      badgeBorder: '#7e5832',
      bgImage: asset('themes/promethean/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(244, 241, 236, 0.18), rgba(240, 236, 230, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#0f1012',
      panel: 'rgba(24, 25, 29, 0.90)',
      panelDeep: 'rgba(14, 15, 18, 0.92)',
      panelRaised: 'rgba(36, 38, 44, 0.92)',
      ink: '#f1ede8',
      muted: '#b5ada4',
      line: '#5c5854',
      lineStrong: '#c99358',
      accent: '#e8b67c',
      accentFill: '#7c522c',
      accentInk: '#fffaf4',
      focus: '#b8ccde',
      shadow: '0 12px 32px rgba(2, 2, 4, 0.66)',
      glow: '0 0 24px rgba(176, 118, 62, 0.15), inset 0 1px 0 rgba(196, 208, 218, 0.14)',
      statBg: 'rgba(27, 28, 33, 0.92)',
      statBorder: '#746c64',
      badgeBg: 'rgba(124, 82, 44, 0.26)',
      badgeBorder: '#cf9e64',
      bgImage: asset('themes/promethean/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(15, 15, 17, 0.36), rgba(15, 15, 17, 0.48))',
      stickerOpacity: 0.72,
    },
    stickers: {
      tl: asset('themes/promethean/sticker-tl.webp'),
      br: asset('themes/promethean/sticker-br.webp'),
      altTl: 'Losango alquímico de bronze e prata',
      altBr: 'Medalhão de cadinho forjado',
    },
    pdf: {
      page1Bg: asset('themes/promethean/pdf-p1.jpg'),
      extraBg: asset('themes/promethean/pdf-extra.jpg'),
      fallbackBg: [247, 244, 239],
      primary: [118, 82, 48],
      secondary: [110, 122, 134],
      ink: [36, 32, 28],
      muted: [92, 86, 80],
      line: [176, 166, 156],
      panelFill: [252, 250, 247],
      ornament: 'alchemical',
    },
  },

  mummy: {
    id: 'mummy',
    name: 'Múmia',
    subtitle: 'Areias Eternas',
    description: 'Arenito marfim com dourado e lápis-lazúli no claro; noite-lápis profunda com ouro solar e turquesa no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f7f1e1',
      panel: 'rgba(253, 250, 242, 0.94)',
      panelDeep: 'rgba(237, 227, 204, 0.92)',
      panelRaised: 'rgba(246, 238, 219, 0.96)',
      ink: '#24201a',
      muted: '#665b48',
      line: '#c4b184',
      lineStrong: '#2c5698',
      accent: '#285296',
      accentFill: '#285296',
      accentInk: '#fcfaf2',
      focus: '#a87c1e',
      shadow: '0 8px 26px rgba(62, 48, 20, 0.12)',
      glow: 'inset 0 1px 0 rgba(255, 250, 232, 0.78)',
      statBg: 'rgba(249, 243, 228, 0.94)',
      statBorder: '#b49c64',
      badgeBg: 'rgba(40, 82, 150, 0.10)',
      badgeBorder: '#a87c1e',
      bgImage: asset('themes/mummy/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(249, 243, 229, 0.18), rgba(245, 238, 220, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#090e1a',
      panel: 'rgba(16, 23, 44, 0.90)',
      panelDeep: 'rgba(10, 14, 28, 0.92)',
      panelRaised: 'rgba(26, 37, 68, 0.92)',
      ink: '#f6f0e1',
      muted: '#b9b8ce',
      line: '#3d5688',
      lineStrong: '#d9aa42',
      accent: '#f2ca68',
      accentFill: '#264d8e',
      accentInk: '#fffbf0',
      focus: '#7fd6e0',
      shadow: '0 12px 32px rgba(2, 4, 12, 0.66)',
      glow: '0 0 24px rgba(48, 96, 186, 0.18), inset 0 1px 0 rgba(242, 202, 104, 0.18)',
      statBg: 'rgba(18, 27, 50, 0.92)',
      statBorder: '#526fa4',
      badgeBg: 'rgba(38, 77, 142, 0.28)',
      badgeBorder: '#e2b64e',
      bgImage: asset('themes/mummy/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(10, 14, 26, 0.36), rgba(10, 14, 26, 0.48))',
      stickerOpacity: 0.74,
    },
    stickers: {
      tl: asset('themes/mummy/sticker-tl.webp'),
      br: asset('themes/mummy/sticker-br.webp'),
      altTl: 'Disco solar alado em ouro e lápis-lazúli',
      altBr: 'Medalhão solar egípcio',
    },
    pdf: {
      page1Bg: asset('themes/mummy/pdf-p1.jpg'),
      extraBg: asset('themes/mummy/pdf-extra.jpg'),
      fallbackBg: [250, 245, 232],
      primary: [40, 78, 146],
      secondary: [192, 148, 52],
      ink: [36, 32, 24],
      muted: [98, 86, 68],
      line: [190, 174, 136],
      panelFill: [253, 250, 242],
      ornament: 'solar',
    },
  },

  hunter: {
    id: 'hunter',
    name: 'Caçador',
    subtitle: 'Vigília Noturna',
    description: 'Papel-crônica quente com grafite e âmbar no claro; aço-noite com âmbar de lamparina e brasa discreta no escuro.',
    illustrated: true,
    titleFont: 'Cinzel, serif',
    light: {
      bg: '#f2efe9',
      panel: 'rgba(252, 250, 247, 0.94)',
      panelDeep: 'rgba(232, 228, 221, 0.92)',
      panelRaised: 'rgba(241, 237, 231, 0.96)',
      ink: '#1f242b',
      muted: '#555d68',
      line: '#aeb3ba',
      lineStrong: '#485260',
      accent: '#9c5a18',
      accentFill: '#3b4654',
      accentInk: '#f8fafc',
      focus: '#b56c1c',
      shadow: '0 8px 26px rgba(32, 38, 48, 0.11)',
      glow: 'inset 0 1px 0 rgba(255, 255, 255, 0.78)',
      statBg: 'rgba(245, 242, 238, 0.94)',
      statBorder: '#8d949e',
      badgeBg: 'rgba(156, 90, 24, 0.10)',
      badgeBorder: '#9c5a18',
      bgImage: asset('themes/hunter/bg-light.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(244, 241, 236, 0.18), rgba(240, 236, 230, 0.30))',
      stickerOpacity: 0.92,
    },
    dark: {
      bg: '#0c0f13',
      panel: 'rgba(21, 25, 31, 0.90)',
      panelDeep: 'rgba(12, 15, 19, 0.92)',
      panelRaised: 'rgba(32, 38, 47, 0.92)',
      ink: '#edf1f6',
      muted: '#a9b2be',
      line: '#485363',
      lineStrong: '#d4943e',
      accent: '#f0b65e',
      accentFill: '#455162',
      accentInk: '#f8fafc',
      focus: '#f2be6b',
      shadow: '0 12px 32px rgba(2, 4, 7, 0.66)',
      glow: '0 0 24px rgba(196, 128, 42, 0.14), inset 0 1px 0 rgba(240, 182, 94, 0.14)',
      statBg: 'rgba(24, 28, 35, 0.92)',
      statBorder: '#5d6878',
      badgeBg: 'rgba(176, 114, 38, 0.22)',
      badgeBorder: '#e2a24c',
      bgImage: asset('themes/hunter/bg-dark.webp'),
      bgOverlay: 'linear-gradient(180deg, rgba(13, 15, 18, 0.36), rgba(13, 15, 18, 0.48))',
      stickerOpacity: 0.72,
    },
    stickers: {
      tl: asset('themes/hunter/sticker-tl.webp'),
      br: asset('themes/hunter/sticker-br.webp'),
      altTl: 'Mira e chama âmbar da vigília',
      altBr: 'Brasão de ferro e farol âmbar',
    },
    pdf: {
      page1Bg: asset('themes/hunter/pdf-p1.jpg'),
      extraBg: asset('themes/hunter/pdf-extra.jpg'),
      fallbackBg: [247, 244, 239],
      primary: [68, 76, 86],
      secondary: [188, 124, 42],
      ink: [30, 34, 40],
      muted: [86, 92, 100],
      line: [174, 178, 184],
      panelFill: [252, 250, 247],
      ornament: 'vigil',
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
  THEME_REGISTRY.geist,
  THEME_REGISTRY.demon,
  THEME_REGISTRY.promethean,
  THEME_REGISTRY.mummy,
  THEME_REGISTRY.hunter,
];

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return (
    value === 'limpo' ||
    value === 'vampire' ||
    value === 'werewolf' ||
    value === 'mage' ||
    value === 'changeling' ||
    value === 'wraith' ||
    value === 'geist' ||
    value === 'demon' ||
    value === 'promethean' ||
    value === 'mummy' ||
    value === 'hunter'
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
