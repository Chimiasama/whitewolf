/**
 * Camada centralizada e resiliente para acesso ao localStorage.
 * Preserva integralmente os prefixos legados e por edição para não quebrar saves existentes.
 */
export const STORAGE_KEYS = {
  fifthSavePrefix: 'whitewolf_save_',
  legacyFifthSavePrefix: 'vtm_save_',
  draft: 'whitewolf_draft_v2',
  draftSaveName: 'whitewolf_draft_save_v1',
  flowMeta: 'whitewolf_flow_v1',
  theme: 'whitewolf_theme',
} as const;

export const CLASSIC_PREFIX_REGISTRY = {
  vampire: 'whitewolf_<edition>_character_v1:',
  otherClassic: 'whitewolf_<edition>_character_v1:',
  garou: 'whitewolf_<edition>_character_v1:',
  orient: 'whitewolf_orient_character_v1:',
  mage: 'whitewolf_<edition>_character:',
  sf20: 'whitewolf_sf20_character:',
  expansion: 'whitewolf_<edition>_',
  wraith: 'whitewolf_<edition>_',
  darkMage: 'whitewolf_darkMage_v1:',
  exalted: 'ww:<edition>:',
} as const;

export function isQuotaExceededError(error: unknown): boolean {
  if (!(error instanceof DOMException)) return false;
  return (
    error.name === 'QuotaExceededError' ||
    error.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    error.code === 22 ||
    error.code === 1014
  );
}

export function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export interface StorageWriteResult {
  ok: boolean;
  quotaExceeded: boolean;
  error?: unknown;
}

export function writeStorage(key: string, value: string): StorageWriteResult {
  if (typeof window === 'undefined') return { ok: false, quotaExceeded: false, error: new Error('Storage indisponível.') };
  try {
    window.localStorage.setItem(key, value);
    return { ok: true, quotaExceeded: false };
  } catch (error) {
    return { ok: false, quotaExceeded: isQuotaExceededError(error), error };
  }
}

export function removeStorage(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function readJsonStorage<T = unknown>(key: string): T | null {
  const raw = readStorage(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function listFifthSaveNames(): string[] {
  if (typeof window === 'undefined') return [];
  const names = new Set<string>();
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      if (key.startsWith(STORAGE_KEYS.fifthSavePrefix)) {
        names.add(key.slice(STORAGE_KEYS.fifthSavePrefix.length));
      } else if (key.startsWith(STORAGE_KEYS.legacyFifthSavePrefix)) {
        names.add(key.slice(STORAGE_KEYS.legacyFifthSavePrefix.length));
      }
    }
  } catch {
    return [];
  }
  return Array.from(names).sort();
}

export function readFifthSaveRaw(name: string): string | null {
  return readStorage(`${STORAGE_KEYS.fifthSavePrefix}${name}`) ?? readStorage(`${STORAGE_KEYS.legacyFifthSavePrefix}${name}`);
}

export function fifthSaveExists(name: string): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.localStorage.getItem(`${STORAGE_KEYS.fifthSavePrefix}${name}`) ||
    window.localStorage.getItem(`${STORAGE_KEYS.legacyFifthSavePrefix}${name}`)
  );
}

export function deleteFifthSave(name: string): void {
  removeStorage(`${STORAGE_KEYS.fifthSavePrefix}${name}`);
  removeStorage(`${STORAGE_KEYS.legacyFifthSavePrefix}${name}`);
}

export function listFifthSaves(): { name: string; game: string; complete: boolean }[] {
  const result: { name: string; game: string; complete: boolean }[] = [];
  for (const name of listFifthSaveNames()) {
    const raw = readFifthSaveRaw(name);
    if (!raw) continue;
    try {
      const value = JSON.parse(raw);
      if (value) {
        result.push({
          name,
          game: value.gameType === 'Werewolf' ? 'Lobisomem: O Apocalipse' : 'Vampiro: A Máscara',
          complete: !!value.creationCompletedAt,
        });
      }
    } catch {
      /* Ignora registros ilegíveis sem interromper a biblioteca. */
    }
  }
  return result;
}

export function clearFifthDraft(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEYS.draft);
  window.localStorage.removeItem(STORAGE_KEYS.flowMeta);
  window.localStorage.removeItem(STORAGE_KEYS.draftSaveName);
}
