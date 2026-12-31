import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { GameType } from '../types';
import { InfoModal } from '../components/InfoModal';
import {
  THEME_LIST,
  applyThemeToDocument,
  getThemePalette,
  isColorMode,
  isThemeId,
  migrateLegacyTheme,
  type ColorMode,
  type SheetThemeOverride,
  type ThemeId,
  type ThemeModePalette,
  type ThemePalette,
} from './themePalette';

export type { ColorMode, SheetThemeOverride, ThemeId, ThemePalette, ThemeModePalette };
export { THEME_LIST, THEME_REGISTRY, getThemePalette } from './themePalette';

const STORAGE_THEME_KEY = 'whitewolf_theme';
const STORAGE_MODE_KEY = 'whitewolf_color_mode';
const STORAGE_SHEET_OVERRIDES_KEY = 'whitewolf_sheet_themes_v1';

function readSheetOverrides(): Record<string, ThemeId> {
  try {
    const raw = localStorage.getItem(STORAGE_SHEET_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Record<string, ThemeId> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string' && isThemeId(v)) clean[k] = v;
    }
    return clean;
  } catch {
    return {};
  }
}

function writeSheetOverrides(map: Record<string, ThemeId>): void {
  try {
    localStorage.setItem(STORAGE_SHEET_OVERRIDES_KEY, JSON.stringify(map));
  } catch {}
}

function loadInitialTheme(): { themeId: ThemeId; colorMode: ColorMode } {
  try {
    const rawTheme = localStorage.getItem(STORAGE_THEME_KEY);
    const rawMode = localStorage.getItem(STORAGE_MODE_KEY);
    if (isThemeId(rawTheme) && isColorMode(rawMode)) {
      return { themeId: rawTheme, colorMode: rawMode };
    }
    if (isThemeId(rawTheme)) {
      return { themeId: rawTheme, colorMode: isColorMode(rawMode) ? rawMode : 'dark' };
    }
    const migrated = migrateLegacyTheme(rawTheme);
    if (isColorMode(rawMode)) migrated.colorMode = rawMode;
    return migrated;
  } catch {
    return { themeId: 'limpo', colorMode: 'dark' };
  }
}

export interface ThemeContextValue {
  themeId: ThemeId;
  colorMode: ColorMode;
  resolved: ThemeId;
  palette: ThemePalette;
  modePalette: ThemeModePalette;
  game: GameType | null;
  sheetScopeKey: string | null;
  sheetOverride: SheetThemeOverride;
  setThemeId: (id: ThemeId) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  setGame: (game: GameType | null) => void;
  setSheetThemeScope: (scopeKey: string | null) => void;
  setSheetOverride: (override: SheetThemeOverride) => void;
  getSheetOverrideFor: (scopeKey: string | null | undefined) => SheetThemeOverride;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => loadInitialTheme(), []);
  const [themeId, setThemeIdState] = useState<ThemeId>(initial.themeId);
  const [colorMode, setColorModeState] = useState<ColorMode>(initial.colorMode);
  const [game, setGame] = useState<GameType | null>(null);
  const [sheetScopeKey, setSheetScopeKey] = useState<string | null>(null);
  const [sheetOverrides, setSheetOverrides] = useState<Record<string, ThemeId>>(() =>
    readSheetOverrides(),
  );

  const sheetOverride: SheetThemeOverride =
    sheetScopeKey && Object.hasOwn(sheetOverrides, sheetScopeKey)
      ? sheetOverrides[sheetScopeKey]
      : 'app';

  const resolved: ThemeId = sheetOverride === 'app' ? themeId : sheetOverride;
  const palette = getThemePalette(resolved);
  const modePalette = palette[colorMode];

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(id);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, id);
    } catch {}
  }, []);

  const setColorMode = useCallback((mode: ColorMode) => {
    setColorModeState(mode);
    try {
      localStorage.setItem(STORAGE_MODE_KEY, mode);
    } catch {}
  }, []);

  const toggleColorMode = useCallback(() => {
    setColorModeState((prev) => {
      const next: ColorMode = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_MODE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  const setSheetOverride = useCallback(
    (override: SheetThemeOverride) => {
      if (!sheetScopeKey) return;
      setSheetOverrides((prev) => {
        const next = { ...prev };
        if (override === 'app') {
          delete next[sheetScopeKey];
        } else {
          next[sheetScopeKey] = override;
        }
        writeSheetOverrides(next);
        return next;
      });
    },
    [sheetScopeKey],
  );

  const getSheetOverrideFor = useCallback(
    (scopeKey: string | null | undefined): SheetThemeOverride => {
      if (!scopeKey) return 'app';
      return Object.hasOwn(sheetOverrides, scopeKey) ? sheetOverrides[scopeKey] : 'app';
    },
    [sheetOverrides],
  );

  useEffect(() => {
    applyThemeToDocument(resolved, colorMode);
    document.documentElement.dataset.game = game || 'neutral';
  }, [resolved, colorMode, game]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeId,
      colorMode,
      resolved,
      palette,
      modePalette,
      game,
      sheetScopeKey,
      sheetOverride,
      setThemeId,
      setColorMode,
      toggleColorMode,
      setGame,
      setSheetThemeScope: setSheetScopeKey,
      setSheetOverride,
      getSheetOverrideFor,
    }),
    [
      themeId,
      colorMode,
      resolved,
      palette,
      modePalette,
      game,
      sheetScopeKey,
      sheetOverride,
      setThemeId,
      setColorMode,
      toggleColorMode,
      setSheetOverride,
      getSheetOverrideFor,
    ],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('ThemeProvider ausente');
  return value;
}

export function ThemeControl() {
  const { themeId, colorMode, setThemeId, setColorMode } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Modo de exibição">
        <span className="text-xs font-semibold uppercase tracking-wider opacity-80">Modo</span>
        <div className="inline-flex rounded-lg border p-0.5" style={{ borderColor: 'var(--line)', background: 'var(--panel-deep)' }}>
          {(['light', 'dark'] as const).map((m) => {
            const active = colorMode === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setColorMode(m)}
                className="min-h-8 rounded-md px-3 text-xs font-semibold transition-colors"
                style={{
                  background: active ? 'var(--accent-fill)' : 'transparent',
                  color: active ? 'var(--accent-ink)' : 'var(--ink)',
                }}
              >
                {m === 'light' ? 'Claro' : 'Escuro'}
              </button>
            );
          })}
        </div>
      </div>

      <label className="block text-sm">
        <span className="block text-xs font-semibold uppercase tracking-wider opacity-80">Tema visual</span>
        <select
          className="mt-1.5 block w-full rounded border p-2 text-sm"
          style={{ borderColor: 'var(--line)', background: 'var(--panel-deep)', color: 'var(--ink)' }}
          value={themeId}
          onChange={(e) => setThemeId(e.target.value as ThemeId)}
        >
          {THEME_LIST.map((theme) => (
            <option key={theme.id} value={theme.id}>
              {theme.name} — {theme.subtitle}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        className="text-xs font-medium underline underline-offset-2"
        style={{ color: 'var(--accent)' }}
        onClick={() => setOpen(true)}
      >
        Explorar temas ilustrados
      </button>

      {open && (
        <InfoModal title="Temas visuais e modo de exibição" onClose={() => setOpen(false)}>
          <p className="mb-4 text-sm">
            O <strong>modo claro/escuro</strong> e o <strong>tema visual</strong> são independentes.
            Cada tema tem paleta, texturas e ilustrações próprias para os dois modos.
          </p>
          <fieldset className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <legend className="sr-only">Tema visual</legend>
            {THEME_LIST.map((theme) => {
              const light = theme.light;
              const dark = theme.dark;
              const selected = themeId === theme.id;
              return (
                <label
                  key={theme.id}
                  className="theme-swatch block cursor-pointer rounded-xl border p-3 transition-shadow"
                  style={{
                    borderColor: selected ? 'var(--accent)' : 'var(--line)',
                    background: 'var(--panel)',
                    boxShadow: selected ? '0 0 0 1px var(--accent)' : undefined,
                  }}
                >
                  <span aria-hidden="true" className="mb-3 grid grid-cols-2 gap-1.5">
                    <span
                      className="block rounded-md border p-2 text-[10px]"
                      style={{ background: light.bg, color: light.ink, borderColor: light.lineStrong }}
                    >
                      <span className="block font-semibold" style={{ color: light.accent, fontFamily: theme.titleFont }}>
                        Claro
                      </span>
                      <span
                        className="mt-1 block rounded border px-1.5 py-0.5"
                        style={{ background: light.panel, borderColor: light.line }}
                      >
                        Amostra
                      </span>
                    </span>
                    <span
                      className="block rounded-md border p-2 text-[10px]"
                      style={{ background: dark.bg, color: dark.ink, borderColor: dark.lineStrong }}
                    >
                      <span className="block font-semibold" style={{ color: dark.accent, fontFamily: theme.titleFont }}>
                        Escuro
                      </span>
                      <span
                        className="mt-1 block rounded border px-1.5 py-0.5"
                        style={{ background: dark.panel, borderColor: dark.line }}
                      >
                        Amostra
                      </span>
                    </span>
                  </span>
                  <input
                    type="radio"
                    name="visual-theme"
                    checked={selected}
                    onChange={() => setThemeId(theme.id)}
                  />
                  <strong className="ml-2 text-sm">{theme.name}</strong>
                  <span className="block text-xs opacity-75">{theme.subtitle}</span>
                  <span className="mt-2 block text-xs">{theme.description}</span>
                </label>
              );
            })}
          </fieldset>
        </InfoModal>
      )}
    </div>
  );
}

export function SheetThemeControl({ label = 'Tema desta ficha' }: { label?: string }) {
  const { sheetScopeKey, sheetOverride, setSheetOverride } = useTheme();
  if (!sheetScopeKey) return null;
  return (
    <label className="block text-xs">
      <span className="block font-semibold uppercase tracking-wider opacity-80">{label}</span>
      <select
        className="mt-1 block w-full rounded border px-2.5 py-2 text-xs"
        style={{ borderColor: 'var(--line)', background: 'var(--panel-deep)', color: 'var(--ink)' }}
        value={sheetOverride}
        onChange={(e) => setSheetOverride(e.target.value as SheetThemeOverride)}
      >
        <option value="app">Seguir tema do app</option>
        {THEME_LIST.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.name} — {theme.subtitle}
          </option>
        ))}
      </select>
    </label>
  );
}

export function MoonGlyph({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M23 5a12 12 0 1 0 4 19A11 11 0 0 1 23 5Z" />
      <path d="m10 22 5-13m1 15 4-12m-1 13 5-9" strokeLinecap="round" />
    </svg>
  );
}
